export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  summary: string;
  coverUrl: string;
  content: string;
  tags: string[];
  author: string;
  status: 'draft' | 'published';
  views: number;
  createdAt: string;
  publishedAt?: string;
}

export interface BlogTag {
  id: string;
  name: string;
  color: string;
}

export const initialTags: BlogTag[] = [
  { id: 'tag-react', name: 'React', color: 'blue' },
  { id: 'tag-js', name: 'JavaScript', color: 'gold' },
  { id: 'tag-ui', name: 'UI', color: 'geekblue' },
  { id: 'tag-frontend', name: 'Frontend', color: 'green' },
  { id: 'tag-productivity', name: 'Productivity', color: 'purple' },
  { id: 'tag-web', name: 'Web', color: 'cyan' },
];

export const initialPosts: BlogPost[] = [
  {
    id: 'post-1',
    title: 'Bí quyết tổ chức dự án React hiệu quả',
    slug: 'bi-quyet-to-chuc-du-an-react-hieu-qua',
    summary: 'Hướng dẫn tổ chức cấu trúc dự án React, quản lý state và chia component để phát triển nhanh hơn.',
    coverUrl: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80',
    content: '# Bí quyết tổ chức dự án React hiệu quả\n\nReact là một thư viện UI mạnh mẽ, nhưng nếu không tổ chức tốt, dự án sẽ nhanh chóng trở nên khó quản lý.\n\n## Các điểm cần chú ý\n\n- Tách component theo trách nhiệm\n- Quản lý state tập trung với model hoặc context\n- Dùng đặt tên rõ ràng cho file và folder\n\n## Kết luận\n\nMột cấu trúc dự án sạch sẽ giúp bạn tăng tốc độ phát triển và giảm thiểu sai sót.',
    tags: ['React', 'Frontend', 'UI'],
    author: 'Nguyễn Văn A',
    status: 'published',
    views: 112,
    createdAt: '2026-04-18',
    publishedAt: '2026-04-18',
  },
  {
    id: 'post-2',
    title: 'Tối ưu trải nghiệm người dùng với Ant Design',
    slug: 'toi-uu-trai-nghiem-nguoi-dung-voi-ant-design',
    summary: 'Lời khuyên giúp bạn dùng Ant Design để xây dựng giao diện thân thiện và dễ sử dụng.',
    coverUrl: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80',
    content: '# Tối ưu trải nghiệm người dùng với Ant Design\n\nAnt Design mang đến nhiều component sẵn có, nhưng bạn cần tinh chỉnh nhỏ để đạt được sự chuyên nghiệp.\n\n## Những mẹo hay\n\n1. Sử dụng `Card` và `Grid` khi trình bày nội dung\n2. Chỉ dùng icon khi cần thiết\n3. Phân tách layout rõ ràng bằng `Row` / `Col`\n\n## Hãy thử\n\nKết hợp `Tag`, `Button`, và `Typography` để tạo ra giao diện dễ đọc và dễ quét.',
    tags: ['UI', 'Web', 'Productivity'],
    author: 'Nguyễn Văn A',
    status: 'published',
    views: 74,
    createdAt: '2026-04-14',
    publishedAt: '2026-04-15',
  },
  {
    id: 'post-3',
    title: 'Viết nội dung Markdown đẹp cho blog',
    slug: 'viet-noi-dung-markdown-dep-cho-blog',
    summary: 'Các kỹ thuật để soạn nội dung Markdown rõ ràng, dễ đọc và thân thiện với người dùng.',
    coverUrl: 'https://images.unsplash.com/photo-1517433456452-f9633a875f6f?auto=format&fit=crop&w=900&q=80',
    content: '# Viết nội dung Markdown đẹp cho blog\n\nMarkdown là một cách viết nội dung nhanh chóng và dễ duyệt trên web.\n\n## Cấu trúc chuẩn\n\n- Dùng tiêu đề rõ ràng\n- Chia đoạn bằng dòng trống\n- Tạo danh sách khi trình bày các điểm chính\n\n## Ví dụ\n\n**Markdown** giúp bạn viết nhanh mà vẫn giữ được định dạng.',
    tags: ['Web', 'Productivity'],
    author: 'Nguyễn Văn A',
    status: 'published',
    views: 35,
    createdAt: '2026-04-20',
    publishedAt: '2026-04-21',
  },
  {
    id: 'post-4',
    title: 'Học JavaScript hiện đại trong 30 ngày',
    slug: 'hoc-javascript-hien-dai-trong-30-ngay',
    summary: 'Lộ trình học JavaScript hiện đại với ES6+, async/await và xây dựng ứng dụng thực tế.',
    coverUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80',
    content: '# Học JavaScript hiện đại trong 30 ngày\n\nJavaScript đã thay đổi rất nhiều; bạn cần nắm vững ES6+ và các API mới.\n\n## Nội dung chính\n\n- Biến `let` / `const`\n- Arrow function\n- Promise và `async/await`\n\n## Lời khuyên\n\nLuyện tập qua dự án nhỏ, đọc code, và viết lại những ví dụ đã học.',
    tags: ['JavaScript', 'Frontend'],
    author: 'Nguyễn Văn A',
    status: 'draft',
    views: 4,
    createdAt: '2026-04-22',
  },
  {
    id: 'post-5',
    title: 'Thiết kế blog cá nhân bằng React và Umi',
    slug: 'thiet-ke-blog-ca-nhan-bang-react-va-umi',
    summary: 'Hướng dẫn xây dựng blog cá nhân với Umi, quản lý bài viết và giao diện mobile-first.',
    coverUrl: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=900&q=80',
    content: '# Thiết kế blog cá nhân bằng React và Umi\n\nUmi giúp bạn xây dựng ứng dụng React nhanh chóng với routing và model có sẵn.\n\n## Điểm mạnh\n\n- Router sẵn có\n- Model để chia sẻ dữ liệu\n- Cấu hình đơn giản\n\n## Xu hướng\n\nXây dựng blog cá nhân là cách tốt nhất để trình diễn kỹ năng frontend.',
    tags: ['React', 'Web'],
    author: 'Nguyễn Văn A',
    status: 'published',
    views: 58,
    createdAt: '2026-04-10',
    publishedAt: '2026-04-12',
  },
  {
    id: 'post-6',
    title: 'Quản lý thẻ tag và nội dung trong blog',
    slug: 'quan-ly-the-tag-va-noi-dung-trong-blog',
    summary: 'Cách tổ chức thẻ tag, lọc bài viết và tạo trang quản lý nội dung blog.',
    coverUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80',
    content: '# Quản lý thẻ tag và nội dung trong blog\n\nThẻ tag giúp độc giả tìm bài viết liên quan nhanh hơn.\n\n## Làm thế nào\n\n- Gắn thẻ phù hợp cho mỗi bài viết\n- Tạo danh sách thẻ dễ chọn\n- Hiển thị bộ lọc trên trang danh sách\n\n## Kết quả\n\nTrang blog của bạn sẽ trực quan và dễ điều hướng hơn.',
    tags: ['UI', 'Web', 'React'],
    author: 'Nguyễn Văn A',
    status: 'published',
    views: 19,
    createdAt: '2026-04-16',
    publishedAt: '2026-04-17',
  },
  {
    id: 'post-7',
    title: 'Cải thiện hiệu suất với kỹ thuật memoization',
    slug: 'cai-thien-hieu-suat-voi-ky-thuat-memoization',
    summary: 'Giải thích memoization và cách áp dụng trong React để giảm render không cần thiết.',
    coverUrl: 'https://images.unsplash.com/photo-1537432376769-00a7c1d69fc2?auto=format&fit=crop&w=900&q=80',
    content: '# Cải thiện hiệu suất với kỹ thuật memoization\n\nMemoization là kỹ thuật lưu lại kết quả để tái sử dụng sau này.\n\n## Ứng dụng trong React\n\n- `useMemo`\n- `useCallback`\n- Tránh render lại component khi props không đổi\n\n## Lưu ý\n\nChỉ dùng memo khi thực sự cần, tránh làm code khó đọc.',
    tags: ['React', 'Productivity'],
    author: 'Nguyễn Văn A',
    status: 'draft',
    views: 9,
    createdAt: '2026-04-23',
  },
  {
    id: 'post-8',
    title: 'Dựng trang giới thiệu tác giả chuyên nghiệp',
    slug: 'dung-trang-gioi-thieu-tac-gia-chuyen-nghiep',
    summary: 'Thiết kế trang giới thiệu tác giả với thông tin cá nhân, kỹ năng và mạng xã hội.',
    coverUrl: 'https://images.unsplash.com/photo-1496317899792-9d7dbcd928a1?auto=format&fit=crop&w=900&q=80',
    content: '# Dựng trang giới thiệu tác giả chuyên nghiệp\n\nTrang giới thiệu là nơi độc giả gặp bạn lần đầu. Hãy làm cho trang đó thân thiện, rõ ràng và gợi tin cậy.\n\n## Những phần cần có\n\n- Ảnh đại diện\n- Tiểu sử ngắn\n- Kỹ năng chính\n- Liên kết mạng xã hội\n\n## Mẹo\n\nChia thông tin thành từng mục nhỏ để người đọc dễ quét.',
    tags: ['UI', 'Web'],
    author: 'Nguyễn Văn A',
    status: 'published',
    views: 87,
    createdAt: '2026-04-09',
    publishedAt: '2026-04-11',
  },
  {
    id: 'post-9',
    title: 'Xây dựng tính năng tìm kiếm và lọc tag',
    slug: 'xay-dung-tinh-nang-tim-kiem-va-loc-tag',
    summary: 'Hướng dẫn thêm search debounce và lọc tag cho blog cá nhân.',
    coverUrl: 'https://images.unsplash.com/photo-1519452575417-564c1403b59f?auto=format&fit=crop&w=900&q=80',
    content: '# Xây dựng tính năng tìm kiếm và lọc tag\n\nTìm kiếm với debounce giúp người dùng gõ tự nhiên mà không làm chậm trang.\n\n## Thực hiện\n\n- Lắng nghe input\n- Đợi 300ms trước khi lọc\n- Kết hợp với tag chọn lọc\n\n## Kết quả\n\nTrang blog trở nên mượt mà và thân thiện hơn.',
    tags: ['Frontend', 'JavaScript'],
    author: 'Nguyễn Văn A',
    status: 'published',
    views: 42,
    createdAt: '2026-04-11',
    publishedAt: '2026-04-12',
  },
];
