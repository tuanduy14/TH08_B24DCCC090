import { Button, Card, Col, Divider, Row, Space, Tag, Typography } from 'antd';
import { useEffect, useMemo, useState } from 'react';
import { history, useModel, useParams } from 'umi';
import { renderMarkdown } from '@/utils/markdown';
import './style.less';

const { Title, Paragraph } = Typography;

const BlogDetail = () => {
  const { posts, incrementPostView } = useModel('blog');
  const params = useParams<{ slug?: string }>();
  const [viewCount, setViewCount] = useState<number>(0);

  const post = useMemo(
    () => posts.find((item) => item.slug === params.slug),
    [posts, params.slug],
  );

  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (post && !loaded) {
      incrementPostView(post.id);
      setViewCount(post.views + 1);
      setLoaded(true);
    }
  }, [incrementPostView, loaded, post]);

  const relatedPosts = useMemo(() => {
    if (!post) return [];
    const related = posts.filter(
      (item) =>
        item.id !== post.id &&
        item.status === 'published' &&
        item.tags.some((tag) => post.tags.includes(tag)),
    );
    return related.slice(0, 4);
  }, [post, posts]);

  if (!post) {
    return (
      <Card>
        <Title level={3}>Bài viết không tồn tại</Title>
        <Button type='primary' onClick={() => history.push('/blog')}>
          Quay lại danh sách
        </Button>
      </Card>
    );
  }

  return (
    <div className='blog-page blog-detail'>
      <Card bordered={false}>
        <Button type='link' onClick={() => history.goBack()} style={{ paddingLeft: 0 }}>
          ← Quay lại danh sách
        </Button>
        <div className='blog-detail__meta'>
          <Title level={2}>{post.title}</Title>
          <Space size='large'>
            <span>Tác giả: {post.author}</span>
            <span>Ngày đăng: {post.publishedAt || post.createdAt}</span>
            <span>Lượt xem: {viewCount}</span>
          </Space>
          <div style={{ marginTop: 12 }}>
            {post.tags.map((tag) => (
              <Tag key={tag} color='default'>
                {tag}
              </Tag>
            ))}
          </div>
        </div>

        <div
          className='blog-detail__content'
          dangerouslySetInnerHTML={{ __html: renderMarkdown(post.content) }}
        />

        {relatedPosts.length > 0 && (
          <div style={{ marginTop: 30 }}>
            <Divider />
            <Title level={4}>Bài viết liên quan</Title>
            <Row gutter={[16, 16]}>
              {relatedPosts.map((item) => (
                <Col key={item.id} xs={24} sm={12} lg={6}>
                  <Card hoverable size='small' onClick={() => history.push(`/blog/${item.slug}`)}>
                    <Card.Meta title={item.title} description={item.summary} />
                  </Card>
                </Col>
              ))}
            </Row>
          </div>
        )}
      </Card>
    </div>
  );
};

export default BlogDetail;
