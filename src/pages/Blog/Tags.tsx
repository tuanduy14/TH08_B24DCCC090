import { Button, Card, Form, Input, Modal, Popconfirm, Space, Table, Tag, Typography } from 'antd';
import { useEffect, useMemo, useState } from 'react';
import { useModel } from 'umi';
import { BlogTag } from '@/mock/blogData';
import './style.less';

const { Title } = Typography;

const BlogTags = () => {
  const { posts, tags, initializeBlog, addTag, updateTag, deleteTag } = useModel('blog');
  const [visible, setVisible] = useState(false);
  const [editingTag, setEditingTag] = useState<BlogTag | null>(null);
  const [form] = Form.useForm();

  useEffect(() => {
    initializeBlog();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const tagCounts = useMemo(
    () =>
      tags.map((tag) => ({
        ...tag,
        count: posts.filter((post) => post.tags.includes(tag.name)).length,
      })),
    [posts, tags],
  );

  const openAdd = () => {
    setEditingTag(null);
    form.resetFields();
    setVisible(true);
  };

  const openEdit = (tag: BlogTag) => {
    setEditingTag(tag);
    form.setFieldsValue(tag);
    setVisible(true);
  };

  const saveTag = async () => {
    const values = await form.validateFields();
    const nextTag: BlogTag = {
      id: editingTag?.id || `tag-${Date.now()}`,
      name: values.name.trim(),
      color: values.color || 'default',
    };

    if (editingTag) {
      updateTag(nextTag);
    } else {
      addTag(nextTag);
    }
    setVisible(false);
  };

  const columns = [
    {
      title: 'Tên thẻ',
      dataIndex: 'name',
      key: 'name',
      render: (value: string, record: any) => (
        <Tag color={record.color || 'default'}>{value}</Tag>
      ),
    },
    {
      title: 'Số bài viết',
      dataIndex: 'count',
      key: 'count',
      width: 140,
    },
    {
      title: 'Hành động',
      key: 'actions',
      width: 180,
      render: (_: any, record: BlogTag) => (
        <Space>
          <Button type='link' onClick={() => openEdit(record)}>
            Sửa
          </Button>
          <Popconfirm
            title='Bạn có chắc muốn xóa thẻ này?'
            onConfirm={() => deleteTag(record.id)}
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
      <Card title='Quản lý thẻ' bordered={false}>
        <div className='blog-tags__actions'>
          <Title level={5} style={{ margin: 0 }}>
            Danh sách thẻ hiện có
          </Title>
          <Button type='primary' onClick={openAdd}>
            Thêm thẻ mới
          </Button>
        </div>
        <Table dataSource={tagCounts} columns={columns} rowKey='id' pagination={{ pageSize: 8 }} />
      </Card>

      <Modal
        title={editingTag ? 'Chỉnh sửa thẻ' : 'Thêm thẻ mới'}
        visible={visible}
        onOk={saveTag}
        onCancel={() => setVisible(false)}
      >
        <Form form={form} layout='vertical'>
          <Form.Item
            name='name'
            label='Tên thẻ'
            rules={[{ required: true, message: 'Nhập tên thẻ' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item name='color' label='Màu hiển thị'>
            <Input placeholder='Ví dụ: blue, green, red, orange' />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default BlogTags;
