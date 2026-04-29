import { Avatar, Card, Col, Divider, Row, Space, Typography } from 'antd';
import '../../TrangChu/components/style.less';
import { unitName } from '@/services/base/constant';

const { Title, Paragraph, Text } = Typography;

const AboutPage = () => {
	return (
		<Card bodyStyle={{ minHeight: '100%' }}>
			<div className='home-welcome'>
				<h1 className='title'>GIỚI THIỆU TÁC GIẢ</h1>
				<h2 className='sub-title'>{unitName.toUpperCase()}</h2>
			</div>
			<Row gutter={[24, 24]} style={{ marginTop: 20 }}>
				<Col xs={24} md={8}>
					<Card bordered>
						<Space direction='vertical' align='center' size='large' style={{ width: '100%' }}>
							<Avatar size={124} src='https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=400&q=80' />
							<Title level={4}>Nguyễn Văn A</Title>
							<Text>Developer & Content Creator</Text>
						</Space>
					</Card>
				</Col>
				<Col xs={24} md={16}>
					<Card bordered>
						<Title level={4}>Tiểu sử</Title>
						<Paragraph>
							Là một lập trình viên frontend với đam mê xây dựng các ứng dụng web hiện đại bằng React, Umi và Ant Design.
							Thoạt nhìn, tôi thích tạo ra giao diện thân thiện, hiệu suất tốt và trải nghiệm người dùng mượt mà.
						</Paragraph>
						<Divider />
						<Title level={4}>Kỹ năng</Title>
						<Space wrap>
							<Text type='secondary'>React</Text>
							<Text type='secondary'>TypeScript</Text>
							<Text type='secondary'>Ant Design</Text>
							<Text type='secondary'>UmiJS</Text>
							<Text type='secondary'>Markdown</Text>
							<Text type='secondary'>Thiết kế UI</Text>
						</Space>
						<Divider />
						<Title level={4}>Mạng xã hội</Title>
						<Space direction='vertical'>
							<Text>
								LinkedIn: <a href='https://www.linkedin.com' target='_blank' rel='noreferrer'>linkedin.com/in/nguyenvana</a>
							</Text>
							<Text>
								GitHub: <a href='https://github.com' target='_blank' rel='noreferrer'>github.com/nguyenvana</a>
							</Text>
							<Text>
								Email: <a href='mailto:nguyenvana@example.com'>nguyenvana@example.com</a>
							</Text>
						</Space>
					</Card>
				</Col>
			</Row>
		</Card>
	);
};

export default AboutPage;
