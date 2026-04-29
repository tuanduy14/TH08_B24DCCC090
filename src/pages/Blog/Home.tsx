import { Card, Col, Input, Pagination, Row, Space, Tag, Typography } from 'antd';
import debounce from 'lodash/debounce';
import { useEffect, useMemo, useState } from 'react';
import { Link, useModel } from 'umi';
import { BlogPost } from '@/mock/blogData';
import './style.less';

const { Paragraph } = Typography;

const BlogHome = () => {
  const { posts, tags, initializeBlog } = useModel('blog');
  const [selectedTag, setSelectedTag] = useState<string | undefined>(undefined);
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(1);

  useEffect(() => {
    initializeBlog();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onSearch = useMemo(
    () =>
      debounce((value: string) => {
        setSearchTerm(value.trim());
        setPage(1);
      }, 300),
    [],
  );

  useEffect(() => {
    return () => {
      onSearch.cancel();
    };
  }, [onSearch]);

  const clearFilter = () => {
    setSelectedTag(undefined);
    setSearchTerm('');
    setPage(1);
  };

  const filteredPosts = useMemo(() => {
    const normalizedSearch = searchTerm.toLowerCase();
    return posts.filter((post) => {
      if (post.status !== 'published') {
        return false;
      }
      if (selectedTag && !post.tags.includes(selectedTag)) {
        return false;
      }
      if (!normalizedSearch) {
        return true;
      }

      return [post.title, post.summary, post.content]
        .join(' ')
        .toLowerCase()
        .includes(normalizedSearch);
    });
  }, [posts, selectedTag, searchTerm]);

  const pagedPosts = useMemo(() => {
    const start = (page - 1) * 9;
    return filteredPosts.slice(start, start + 9);
  }, [filteredPosts, page]);

  return (
    <div className='blog-page'>
      <Card title='Blog cá nhân' bordered={false}>
        <div className='blog-home__actions'>
          <Space wrap>
            <Input.Search
              placeholder='Tìm bài viết...'
              allowClear
              onSearch={(value) => onSearch(value)}
              onChange={(event) => onSearch(event.target.value)}
              style={{ minWidth: 320 }}
            />
            <Tag
              className='blog-home__tag'
              color={!selectedTag ? 'geekblue' : undefined}
              onClick={clearFilter}
            >
              Tất cả
            </Tag>
            {tags.map((tag) => (
              <Tag
                key={tag.id}
                className='blog-home__tag'
                color={selectedTag === tag.name ? tag.color : undefined}
                onClick={() => {
                  setSelectedTag(tag.name);
                  setPage(1);
                }}
              >
                {tag.name}
              </Tag>
            ))}
          </Space>
        </div>

        <Row gutter={[16, 16]}>
          {pagedPosts.map((post: BlogPost) => (
            <Col key={post.id} xs={24} sm={12} lg={8}>
              <Card
                hoverable
                cover={<img alt={post.title} src={post.coverUrl} className='blog-card-cover' />}
                bodyStyle={{ padding: '16px' }}
              >
                <Card.Meta
                  title={<Link to={`/blog/${post.slug}`}>{post.title}</Link>}
                  description={<Paragraph ellipsis={{ rows: 3 }}>{post.summary}</Paragraph>}
                />
                <div style={{ marginTop: 12 }}>
                  <Space direction='vertical' size={4}>
                    <span>{post.author} · {post.publishedAt || post.createdAt}</span>
                    <Space wrap>
                      {post.tags.map((tagName) => (
                        <Tag key={`${post.id}-${tagName}`} color='default'>
                          {tagName}
                        </Tag>
                      ))}
                    </Space>
                  </Space>
                </div>
              </Card>
            </Col>
          ))}
        </Row>

        {!pagedPosts.length && <Paragraph style={{ marginTop: 24 }}>Không tìm thấy bài viết phù hợp.</Paragraph>}

        {filteredPosts.length > 9 && (
          <Pagination
            total={filteredPosts.length}
            pageSize={9}
            current={page}
            onChange={(current) => setPage(current)}
            style={{ marginTop: 20, textAlign: 'right' }}
          />
        )}
      </Card>
    </div>
  );
};

export default BlogHome;
