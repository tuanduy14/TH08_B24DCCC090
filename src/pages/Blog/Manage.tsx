import { Button, Card, Form, Input, Modal, Popconfirm, Select, Space, Table, Tag } from 'antd';
import { useEffect, useMemo, useState } from 'react';
import { useModel } from 'umi';
import { BlogPost, BlogTag } from '@/mock/blogData';
import './style.less';

const { TextArea } = Input;

const slugify = (value: string) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');

const BlogManage = () => {
  const { posts, tags, initializeBlog, addPost, updatePost, deletePost, addTag } = useModel('blog');
  const [form] = Form.useForm();
  const [visible, setVisible] = useState(false);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string | undefined>(undefined);

  useEffect(() => {
    initializeBlog();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filteredPosts = useMemo(() => {
    const query = search.toLowerCase();
    return posts.filter((post) => {
      if (statusFilter && post.status !== statusFilter) {
        return false;
      }
      if (!query) return true;
      return post.title.toLowerCase().includes(query) || post.summary.toLowerCase().includes(query);
    });
  }, [posts, search, statusFilter]);

  const onAdd = () => {
    setEditingPost(null);
    form.resetFields();
    setVisible(true);
  };

  const onEdit = (post: BlogPost) => {
    setEditingPost(post);
    form.setFieldsValue({
      ...post,
      tags: post.tags,
    });
    setVisible(true);
  };

  const handleSave = async () => {
    const values = await form.validateFields();
    const normalizedTags = Array.from(new Set(values.tags || [])).map((item: string) => item.trim()).filter(Boolean);

    normalizedTags.forEach((tagName) => {
      if (!tags.some((tag) => tag.name.toLowerCase() === tagName.toLowerCase())) {
        addTag({ id: `tag-${Date.now()}-${tagName}`, name: tagName, color: 'default' });
      }
    });

    const postData: BlogPost = {
      id: editingPost?.id || `post-${Date.now()}`,
      title: values.title,
      slug: values.slug ? slugify(values.slug) : slugify(values.title),
      summary: values.summary || values.content.slice(0, 120),
      coverUrl: values.coverUrl || 'https://via.placeholder.com/900x400?text=Blog+Cover',
      content: values.content,
      tags: normalizedTags,
      author: values.author || 'Nguyễn Văn A',
      status: values.status,
      views: editingPost?.views ?? 0,
      createdAt: editingPost?.createdAt || new Date().toISOString().split('T')[0],
      publishedAt: values.status === 'published' ? new Date().toISOString().split('T')[0] : editingPost?.publishedAt,
    };

    if (editingPost) {
      updatePost(postData);
    } else {
      addPost(postData);
    }
    setVisible(false);
  };

  const columns = [
    {
      title: 'Tiêu đề',
      dataIndex: 'title',
      key: 'title',
      render: (value: string) => <span>{value}</span>,
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Tag color={status === 'published' ? 'green' : 'orange'}>{status === 'published' ? 'Đã đăng' : 'Nháp'}</Tag>
      ),
    },
    {
      title: 'Thẻ',
      dataIndex: 'tags',
      key: 'tags',
      render: (tagList: string[]) => (
        <Space wrap>
          {tagList.map((tagName) => (
            <Tag key={tagName} color='default'>
              {tagName}
            </Tag>
          ))}
        </Space>
      ),
    },
    {
      title: 'Lượt xem',
      dataIndex: 'views',
      key: 'views',
      width: 100,
    },
    {
      title: 'Ngày tạo',
      dataIndex: 'createdAt',
      key: 'createdAt',
      width: 140,
    },
    {
      title: 'Hành động',
      key: 'actions',
      width: 180,
      render: (_: any, record: BlogPost) => (
        <Space>
          <Button type='link' onClick={() => onEdit(record)}>
            Sửa
          </Button>
          <Popconfirm
            title='Bạn có chắc muốn xóa bài viết này?'
            onConfirm={() => deletePost(record.id)}
          >
            <Button type='link' danger>
              Xóa
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div className='blog-page'>
      <Card title='Quản lý bài viết' bordered={false}>
        <div className='blog-manage__toolbar'>
          <Space wrap>
            <Input.Search
              placeholder='Tìm theo tiêu đề'
              allowClear
              onSearch={(value) => setSearch(value)}
              onChange={(event) => setSearch(event.target.value)}
              style={{ minWidth: 280 }}
            />
            <Select
              placeholder='Lọc trạng thái'
              allowClear
              value={statusFilter}
              onChange={(value) => setStatusFilter(value)}
              style={{ width: 180 }}
            >
              <Select.Option value='published'>Đã đăng</Select.Option>
              <Select.Option value='draft'>Nháp</Select.Option>
            </Select>
          </Space>
          <Button type='primary' onClick={onAdd}>
            Thêm bài viết mới
          </Button>
        </div>

        <Table
          className='blog-manage__table'
          dataSource={filteredPosts}
          columns={columns}
          rowKey='id'
          pagination={{ pageSize: 8 }}
        />
      </Card>

      <Modal
        title={editingPost ? 'Chỉnh sửa bài viết' : 'Thêm bài viết mới'}
        visible={visible}
        onOk={handleSave}
        onCancel={() => setVisible(false)}
        width={760}
      >
        <Form form={form} layout='vertical'>
          <Form.Item name='title' label='Tiêu đề' rules={[{ required: true, message: 'Nhập tiêu đề' }]}> 
            <Input />
          </Form.Item>
          <Form.Item name='slug' label='Slug'> 
            <Input placeholder='Nếu không nhập sẽ tự tạo từ tiêu đề' />
          </Form.Item>
          <Form.Item name='coverUrl' label='Ảnh đại diện'>
            <Input />
          </Form.Item>
          <Form.Item name='summary' label='Tóm tắt'>
            <TextArea rows={2} />
          </Form.Item>
          <Form.Item name='content' label='Nội dung' rules={[{ required: true, message: 'Nhập nội dung bài viết' }]}> 
            <TextArea rows={8} />
          </Form.Item>
          <Form.Item name='tags' label='Thẻ'>
            <Select mode='tags' style={{ width: '100%' }} placeholder='Nhập thẻ và nhấn Enter'>
              {tags.map((tag: BlogTag) => (
                <Select.Option key={tag.name} value={tag.name}>
                  {tag.name}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item name='status' label='Trạng thái' initialValue='draft' rules={[{ required: true, message: 'Chọn trạng thái' }]}> 
            <Select>
              <Select.Option value='draft'>Nháp</Select.Option>
              <Select.Option value='published'>Đã đăng</Select.Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default BlogManage;
