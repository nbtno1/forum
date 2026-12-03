import './style.css';

const STORAGE_KEY = 'ktnn_forum_static_demo_v1';

const PRESETS = {
  horizon: {
    name: 'Horizon KTNN',
    primary: '#1e1b4b',
    secondary: '#f8fafc',
    tertiary: '#2563eb',
    quaternary: '#e45735',
    header_background: '#ffffff',
    header_primary: '#1e293b',
    card_bg: '#ffffff',
    radius: '10px',
  },
  classic: {
    name: 'Discourse Classic',
    primary: '#222222',
    secondary: '#ffffff',
    tertiary: '#0088cc',
    quaternary: '#e45735',
    header_background: '#ffffff',
    header_primary: '#333333',
    card_bg: '#ffffff',
    radius: '8px',
  },
  emerald: {
    name: 'Emerald Forest',
    primary: '#132a13',
    secondary: '#f7fdf9',
    tertiary: '#059669',
    quaternary: '#f59e0b',
    header_background: '#ffffff',
    header_primary: '#132a13',
    card_bg: '#ffffff',
    radius: '10px',
  },
  midnight: {
    name: 'Midnight Slate',
    primary: '#f1f5f9',
    secondary: '#0f172a',
    tertiary: '#38bdf8',
    quaternary: '#fb7185',
    header_background: '#1e293b',
    header_primary: '#f8fafc',
    card_bg: '#1e293b',
    radius: '8px',
  },
};

const USERS = [
  {
    id: 'admin',
    username: 'admin',
    name: 'Quản trị viên KTNN',
    role: 'Quản trị viên',
    unit: 'Cục Công nghệ thông tin',
    isAdmin: true,
    color: '#2563eb',
    initials: 'QT',
  },
  {
    id: 'minh',
    username: 'minh.nguyen',
    name: 'Nguyễn Văn Minh',
    role: 'Chuyên viên Dữ liệu',
    unit: 'KTNN Chuyên ngành II',
    isAdmin: false,
    color: '#7c3aed',
    initials: 'NM',
  },
  {
    id: 'lan',
    username: 'lan.tran',
    name: 'Trần Thị Lan',
    role: 'Kiểm toán viên',
    unit: 'KTNN Khu vực I',
    isAdmin: false,
    color: '#059669',
    initials: 'TL',
  },
  {
    id: 'hung',
    username: 'hung.pham',
    name: 'Phạm Quốc Hùng',
    role: 'Kỹ sư An toàn thông tin',
    unit: 'Phòng Bảo mật & Hạ tầng',
    isAdmin: false,
    color: '#dc2626',
    initials: 'PH',
  },
  {
    id: 'thao',
    username: 'thao.le',
    name: 'Lê Thu Thảo',
    role: 'Kỹ sư Phần mềm',
    unit: 'Trung tâm Chuyển đổi số',
    isAdmin: false,
    color: '#d97706',
    initials: 'TT',
  },
];

const CATEGORIES = [
  {
    id: 'thong-bao',
    name: 'Thông báo & Hướng dẫn',
    color: '#0088cc',
    description: 'Thông báo chính thức, quy chế sử dụng và tài liệu hướng dẫn tham gia Diễn đàn Công nghệ KTNN.',
  },
  {
    id: 'ha-tang',
    name: 'Chuyển đổi số & Hạ tầng CNTT',
    color: '#2563eb',
    description: 'Trao đổi về kiến trúc hệ thống, hạ tầng máy chủ, mạng nội bộ, ảo hóa và dịch vụ dùng chung.',
  },
  {
    id: 'bao-mat',
    name: 'An toàn thông tin & Bảo mật',
    color: '#dc2626',
    description: 'Cảnh báo lỗ hổng, hướng dẫn bảo mật tài khoản, VPN, phân quyền truy cập và ứng cứu sự cố.',
  },
  {
    id: 'ai-du-lieu',
    name: 'AI & Phân tích dữ liệu kiểm toán',
    color: '#7c3aed',
    description: 'Ứng dụng trí tuệ nhân tạo, BI, tự động hóa phân tích số liệu và trích xuất chứng từ kiểm toán.',
  },
  {
    id: 'hoi-dap',
    name: 'Hỏi đáp Kỹ thuật & Hỗ trợ',
    color: '#059669',
    description: 'Nơi đặt câu hỏi kỹ thuật, báo lỗi phần mềm nghiệp vụ và nhận hỗ trợ từ đội ngũ CNTT.',
  },
];

function createDefaultTopics() {
  const now = Date.now();
  const h = 3600 * 1000;
  return [
    {
      id: 1,
      title: 'Chào mừng đến với Diễn đàn Công nghệ Kiểm toán Nhà nước',
      categoryId: 'thong-bao',
      tags: ['thong-bao', 'quy-che', 'huong-dan'],
      pinned: true,
      closed: false,
      solvedPostId: null,
      authorId: 'admin',
      createdAt: now - 2 * h,
      views: 248,
      unread: false,
      bookmarkedBy: ['admin'],
      posts: [
        {
          id: 101,
          authorId: 'admin',
          createdAt: now - 2 * h,
          likedBy: ['minh', 'lan', 'hung'],
          content: `Chào mừng các anh/chị cán bộ, công chức và kỹ sư CNTT tham gia **Diễn đàn Công nghệ KTNN**!

Đây là không gian trao đổi tập trung nhằm:
- Chia sẻ kinh nghiệm triển khai phần mềm nghiệp vụ và chuyển đổi số.
- Giải đáp nhanh các vướng mắc kỹ thuật trong quá trình công tác kiểm toán.
- Cập nhật kịp thời các khuyến nghị về **An toàn thông tin** và ứng dụng **AI / Dữ liệu lớn**.

### Một số lưu ý khi đăng bài
1. Chọn đúng chuyên mục để câu hỏi được tiếp nhận nhanh nhất.
2. Không đăng tải tài liệu mật, dữ liệu hồ sơ kiểm toán thực tế hoặc thông tin cá nhân nhạy cảm lên diễn đàn.
3. Sử dụng thanh **Tìm kiếm** (phím tắt \`/\`) trước khi tạo chủ đề mới.`,
        },
        {
          id: 102,
          authorId: 'minh',
          createdAt: now - 1.5 * h,
          likedBy: ['admin', 'thao'],
          content: 'Rất mong diễn đàn sẽ trở thành kênh tra cứu kỹ thuật chính thức và nhanh chóng cho các đoàn kiểm toán khi đi công tác tại địa phương.',
        },
        {
          id: 103,
          authorId: 'lan',
          createdAt: now - 1 * h,
          likedBy: ['admin'],
          content: 'Giao diện tiếng Việt và bố cục dạng thẻ rất dễ theo dõi. Mọi người nhớ che thông tin nhạy cảm trước khi đính kèm ảnh chụp màn hình nhé!',
        },
      ],
    },
    {
      id: 2,
      title: 'Hướng dẫn thiết lập xác thực 2 lớp (MFA) và tích hợp đăng nhập SSO Azure Entra ID',
      categoryId: 'bao-mat',
      tags: ['azure-ad', 'mfa', 'sso'],
      pinned: false,
      closed: false,
      solvedPostId: 203,
      authorId: 'hung',
      createdAt: now - 5 * h,
      views: 184,
      unread: true,
      bookmarkedBy: ['minh'],
      posts: [
        {
          id: 201,
          authorId: 'hung',
          createdAt: now - 5 * h,
          likedBy: ['admin', 'lan'],
          content: `Hiện tại hệ thống đang từng bước chuẩn hóa đăng nhập tập trung qua **Microsoft Entra ID (Azure AD)** nhằm tăng cường bảo mật tài khoản nội bộ.

### Các bước khuyến nghị cho người dùng
- Cài đặt ứng dụng **Microsoft Authenticator** trên điện thoại công vụ/cá nhân.
- Kiểm tra lại thông tin email công vụ \`@ktnn.gov.vn\` và đơn vị công tác.
- Không chia sẻ mã OTP hoặc phê duyệt thông báo đăng nhập lạ trên Authenticator.

Anh/chị nào gặp lỗi khi cấu hình MFA có thể phản hồi ngay dưới chủ đề này để bộ phận quản trị hỗ trợ.`,
        },
        {
          id: 202,
          authorId: 'thao',
          createdAt: now - 4 * h,
          likedBy: ['hung'],
          content: 'Nếu đổi điện thoại mới thì quy trình reset lại Microsoft Authenticator thực hiện qua đầu mối nào ạ?',
        },
        {
          id: 203,
          authorId: 'admin',
          createdAt: now - 3.5 * h,
          likedBy: ['thao', 'hung', 'minh'],
          content: 'Trường hợp đổi thiết bị, anh/chị gửi yêu cầu qua đầu mối CNTT đơn vị hoặc tạo yêu cầu hỗ trợ để quản trị viên thực hiện **Require re-register MFA** trên Entra ID, sau đó quét lại mã QR trên máy mới.',
        },
      ],
    },
    {
      id: 3,
      title: 'Kinh nghiệm dùng Python và SQL kiểm tra bất thường trong bảng cân đối số phát sinh',
      categoryId: 'ai-du-lieu',
      tags: ['python', 'sql', 'du-lieu-lon'],
      pinned: false,
      closed: false,
      solvedPostId: null,
      authorId: 'minh',
      createdAt: now - 9 * h,
      views: 312,
      unread: true,
      bookmarkedBy: ['admin', 'lan'],
      posts: [
        {
          id: 301,
          authorId: 'minh',
          createdAt: now - 9 * h,
          likedBy: ['admin', 'lan', 'hung', 'thao'],
          content: `Khi tiếp nhận file dữ liệu kế toán dung lượng lớn (trên 1 triệu dòng), việc mở trực tiếp bằng Excel thường bị treo máy. Nhóm mình đã chuyển sang kết hợp **PostgreSQL / DuckDB** và **Python** để tiền xử lý:

\`\`\`sql
SELECT tai_khoan, SUM(ps_no) AS tong_no, SUM(ps_co) AS tong_co
FROM so_chi_tiet
GROUP BY tai_khoan
HAVING SUM(ps_no) <> SUM(ps_co);
\`\`\`

### Lợi ích ghi nhận
- Thời gian tổng hợp giảm từ ~15 phút xuống dưới **5 giây**.
- Dễ dàng lưu lại script để tái sử dụng cho các cuộc kiểm toán tương tự.`,
        },
        {
          id: 302,
          authorId: 'lan',
          createdAt: now - 8 * h,
          likedBy: ['minh'],
          content: 'Bên mình cũng đang thử DuckDB đọc trực tiếp file Parquet và CSV lớn, tốc độ rất ấn tượng mà không cần cài server database riêng trên laptop.',
        },
        {
          id: 303,
          authorId: 'hung',
          createdAt: now - 7 * h,
          likedBy: ['minh', 'lan'],
          content: 'Rất hữu ích! Nếu được anh Minh chia sẻ thêm mẫu truy vấn kiểm tra hóa đơn trùng số/trùng ngày để mọi người tham khảo luôn nhé.',
        },
      ],
    },
    {
      id: 4,
      title: 'Tổng hợp kinh nghiệm triển khai Docker và Reverse Proxy trên máy chủ nội bộ',
      categoryId: 'ha-tang',
      tags: ['docker', 'iis', 'reverse-proxy'],
      pinned: false,
      closed: false,
      solvedPostId: null,
      authorId: 'thao',
      createdAt: now - 20 * h,
      views: 159,
      unread: false,
      bookmarkedBy: [],
      posts: [
        {
          id: 401,
          authorId: 'thao',
          createdAt: now - 20 * h,
          likedBy: ['admin', 'hung'],
          content: `Khi triển khai các ứng dụng web nội bộ trong mạng cơ quan, việc cấu hình **Reverse Proxy** đứng trước container rất quan trọng:

1. Truyền đầy đủ các header \`Host\`, \`X-Real-IP\`, \`X-Forwarded-For\`, \`X-Forwarded-Proto\`.
2. Bật hỗ trợ **WebSocket** (\`Upgrade\` và \`Connection\`) để các tính năng thông báo thời gian thực hoạt động ổn định.
3. Thiết lập chứng chỉ SSL nội bộ và theo dõi lịch gia hạn.

> Với Windows Server có sẵn IIS, cần cài thêm **URL Rewrite** và **Application Request Routing (ARR)** nếu muốn proxy sang VM Linux chạy Docker.`,
        },
        {
          id: 402,
          authorId: 'hung',
          createdAt: now - 18 * h,
          likedBy: ['thao'],
          content: 'Ổn định nhất trên Windows Server là tách riêng một VM Ubuntu trên Hyper-V chạy Docker Production, rồi đặt Nginx hoặc IIS ARR ở tầng ngoài.',
        },
      ],
    },
    {
      id: 5,
      title: 'Không kết nối được VPN khi làm việc từ xa tại đơn vị kiểm toán',
      categoryId: 'hoi-dap',
      tags: ['vpn', 'mang', 'da-giai-quyet'],
      pinned: false,
      closed: false,
      solvedPostId: 502,
      authorId: 'lan',
      createdAt: now - 30 * h,
      views: 96,
      unread: false,
      bookmarkedBy: [],
      posts: [
        {
          id: 501,
          authorId: 'lan',
          createdAt: now - 30 * h,
          likedBy: ['hung'],
          content: `Sáng nay mình dùng mạng Wi-Fi khách sạn khi đi công tác thì phần mềm VPN báo lỗi timeout ở bước xác thực kết nối (dù truy cập web bình thường).

Mình đã thử đổi sang 4G phát từ điện thoại thì kết nối được ngay. Có cách nào xử lý khi sóng 4G ở địa phương yếu không?`,
        },
        {
          id: 502,
          authorId: 'hung',
          createdAt: now - 29 * h,
          likedBy: ['lan', 'admin'],
          content: 'Nhiều Wi-Fi công cộng/khách sạn chặn giao thức UDP hoặc port đặc thù của VPN. Chị thử mở phần Cài đặt VPN và chuyển giao thức kết nối sang **TCP 443 (SSL VPN)** để đi qua cổng HTTPS chuẩn nhé.',
        },
        {
          id: 503,
          authorId: 'lan',
          createdAt: now - 28 * h,
          likedBy: ['hung'],
          content: 'Mình vừa chuyển sang TCP 443 và kết nối lại được ngay rồi, cảm ơn anh Hùng nhiều!',
        },
      ],
    },
    {
      id: 6,
      title: 'Đề xuất bộ tiêu chí đánh giá công cụ AI hỗ trợ đọc và tóm tắt văn bản quy phạm',
      categoryId: 'ai-du-lieu',
      tags: ['ai', 'rag', 'van-ban'],
      pinned: false,
      closed: false,
      solvedPostId: null,
      authorId: 'hung',
      createdAt: now - 48 * h,
      views: 215,
      unread: true,
      bookmarkedBy: [],
      posts: [
        {
          id: 601,
          authorId: 'hung',
          createdAt: now - 48 * h,
          likedBy: ['minh', 'thao', 'admin'],
          content: `Khi áp dụng mô hình AI tóm tắt nghị định, thông tư và đối chiếu điều khoản trong công tác chuyên môn, cần đặt ra bộ tiêu chí chặt chẽ:

- **Trích dẫn chính xác nguồn:** Bắt buộc chỉ rõ số hiệu văn bản, điều, khoản.
- **Kiểm soát ảo giác (Hallucination):** Có bước kiểm tra chéo với kho văn bản gốc (RAG).
- **An toàn dữ liệu:** Dữ liệu nội bộ chỉ xử lý trên hạ tầng on-premise hoặc tenant được cấp phép.`,
        },
        {
          id: 602,
          authorId: 'minh',
          createdAt: now - 44 * h,
          likedBy: ['hung'],
          content: 'Nên bổ sung thêm tiêu chí về **hiệu lực văn bản theo thời điểm kiểm toán**, vì kiểm toán niên độ trước phải đối chiếu đúng thông tư còn hiệu lực tại thời điểm phát sinh nghiệp vụ.',
        },
      ],
    },
  ];
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.topics)) {
        return {
          topics: parsed.topics,
          currentUserId: parsed.currentUserId || 'admin',
          theme: { ...PRESETS.horizon, ...(parsed.theme || {}) },
          darkMode: Boolean(parsed.darkMode),
        };
      }
    }
  } catch {
    // Ignore corrupted storage and restore defaults
  }
  return {
    topics: createDefaultTopics(),
    currentUserId: 'admin',
    theme: { ...PRESETS.horizon },
    darkMode: false,
  };
}

let state = loadState();
let activeTab = 'latest';
let activeCategory = 'all';
let activeTag = null;
let searchQuery = '';
let selectedTopicId = parseTopicIdFromHash();
let toastTimer = null;

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota errors
  }
}

function parseTopicIdFromHash() {
  const m = window.location.hash.match(/^#topic-(\d+)$/);
  return m ? Number(m[1]) : null;
}

function getCurrentUser() {
  return USERS.find((u) => u.id === state.currentUserId) || USERS[0];
}

function getUser(userId) {
  return USERS.find((u) => u.id === userId) || USERS[0];
}

function getCategory(categoryId) {
  return CATEGORIES.find((c) => c.id === categoryId) || CATEGORIES[0];
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatRelativeTime(ts) {
  const diffSec = Math.max(1, Math.floor((Date.now() - ts) / 1000));
  if (diffSec < 60) return 'Vừa xong';
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin} phút trước`;
  const diffHour = Math.floor(diffMin / 60);
  if (diffHour < 24) return `${diffHour} giờ trước`;
  const diffDay = Math.floor(diffHour / 24);
  return `${diffDay} ngày trước`;
}

function renderMarkdown(rawText) {
  const escaped = escapeHtml(rawText);
  const blocks = [];
  let text = escaped.replace(/```(\w*)\n([\s\S]*?)```/g, (_m, lang, code) => {
    const idx = blocks.length;
    blocks.push(
      `<pre class="md-code-block"><code data-lang="${lang || ''}">${code.replace(/\n$/, '')}</code></pre>`,
    );
    return `\n@@CODEBLOCK_${idx}@@\n`;
  });

  const lines = text.split('\n');
  const htmlParts = [];
  let inUl = false;
  let inOl = false;

  const closeLists = () => {
    if (inUl) {
      htmlParts.push('</ul>');
      inUl = false;
    }
    if (inOl) {
      htmlParts.push('</ol>');
      inOl = false;
    }
  };

  const inlineFmt = (line) =>
    line
      .replace(/`([^`]+)`/g, '<code class="md-inline-code">$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/\*([^*]+)\*/g, '<em>$1</em>');

  for (const rawLine of lines) {
    const line = rawLine.trimEnd();
    const blockMatch = line.match(/^@@CODEBLOCK_(\d+)@@$/);
    if (blockMatch) {
      closeLists();
      htmlParts.push(blocks[Number(blockMatch[1])]);
      continue;
    }
    if (!line.trim()) {
      closeLists();
      continue;
    }
    if (line.startsWith('### ')) {
      closeLists();
      htmlParts.push(`<h4>${inlineFmt(line.slice(4))}</h4>`);
    } else if (line.startsWith('## ')) {
      closeLists();
      htmlParts.push(`<h3>${inlineFmt(line.slice(3))}</h3>`);
    } else if (line.startsWith('&gt; ')) {
      closeLists();
      htmlParts.push(`<blockquote class="md-quote">${inlineFmt(line.slice(5))}</blockquote>`);
    } else if (line.startsWith('- ')) {
      if (inOl) {
        htmlParts.push('</ol>');
        inOl = false;
      }
      if (!inUl) {
        htmlParts.push('<ul class="md-list">');
        inUl = true;
      }
      htmlParts.push(`<li>${inlineFmt(line.slice(2))}</li>`);
    } else if (/^\d+\.\s+/.test(line)) {
      if (inUl) {
        htmlParts.push('</ul>');
        inUl = false;
      }
      if (!inOl) {
        htmlParts.push('<ol class="md-list">');
        inOl = true;
      }
      htmlParts.push(`<li>${inlineFmt(line.replace(/^\d+\.\s+/, ''))}</li>`);
    } else {
      closeLists();
      htmlParts.push(`<p>${inlineFmt(line)}</p>`);
    }
  }
  closeLists();
  return htmlParts.join('');
}

function renderAvatar(user, sizeClass = '') {
  return `<span class="letter-avatar ${sizeClass}" style="background:${user.color}" title="${escapeHtml(user.name)} (${escapeHtml(user.unit)})">${escapeHtml(user.initials)}</span>`;
}

function showToast(message) {
  let el = document.getElementById('demo-toast');
  if (!el) {
    el = document.createElement('div');
    el.id = 'demo-toast';
    el.className = 'demo-toast';
    document.body.appendChild(el);
  }
  el.textContent = message;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

function applyTheme() {
  const root = document.documentElement;
  if (state.darkMode) {
    root.setAttribute('data-theme', 'dark');
    root.style.removeProperty('--primary');
    root.style.removeProperty('--secondary');
    root.style.removeProperty('--tertiary');
    root.style.removeProperty('--quaternary');
    root.style.removeProperty('--header_background');
    root.style.removeProperty('--header_primary');
    root.style.removeProperty('--card-bg');
  } else {
    root.setAttribute('data-theme', 'light');
    root.style.setProperty('--primary', state.theme.primary);
    root.style.setProperty('--secondary', state.theme.secondary);
    root.style.setProperty('--tertiary', state.theme.tertiary);
    root.style.setProperty('--quaternary', state.theme.quaternary);
    root.style.setProperty('--header_background', state.theme.header_background);
    root.style.setProperty('--header_primary', state.theme.header_primary);
    root.style.setProperty('--card-bg', state.theme.card_bg);
  }
  root.style.setProperty('--border-radius', state.theme.radius || '10px');
}

function getTopicLikesCount(topic) {
  return topic.posts.reduce((sum, p) => sum + (p.likedBy?.length || 0), 0);
}

function getTopicActivityTime(topic) {
  return topic.posts[topic.posts.length - 1]?.createdAt || topic.createdAt;
}

function getFilteredTopics() {
  const currentUser = getCurrentUser();
  const q = searchQuery.trim().toLowerCase();

  let list = state.topics.filter((t) => {
    if (activeCategory !== 'all' && t.categoryId !== activeCategory) return false;
    if (activeTag && !t.tags.includes(activeTag)) return false;
    if (activeTab === 'unread' && !t.unread) return false;
    if (activeTab === 'bookmarks' && !(t.bookmarkedBy || []).includes(currentUser.id)) return false;
    if (q) {
      const catName = getCategory(t.categoryId).name.toLowerCase();
      const authorName = getUser(t.authorId).name.toLowerCase();
      const inPosts = t.posts.some((p) => p.content.toLowerCase().includes(q));
      const match =
        t.title.toLowerCase().includes(q) ||
        catName.includes(q) ||
        authorName.includes(q) ||
        t.tags.some((tag) => tag.toLowerCase().includes(q)) ||
        inPosts;
      if (!match) return false;
    }
    return true;
  });

  if (activeTab === 'top') {
    list = [...list].sort(
      (a, b) =>
        getTopicLikesCount(b) * 3 + b.posts.length * 2 + b.views * 0.05 -
        (getTopicLikesCount(a) * 3 + a.posts.length * 2 + a.views * 0.05),
    );
  } else {
    list = [...list].sort((a, b) => {
      if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
      return getTopicActivityTime(b) - getTopicActivityTime(a);
    });
  }
  return list;
}

function openTopic(topicId) {
  const topic = state.topics.find((t) => t.id === topicId);
  if (!topic) return;
  selectedTopicId = topicId;
  topic.views += 1;
  topic.unread = false;
  saveState();
  window.location.hash = `topic-${topicId}`;
  renderApp();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function closeTopicDetail() {
  selectedTopicId = null;
  if (window.location.hash) {
    history.replaceState(null, '', window.location.pathname + window.location.search);
  }
  renderApp();
}

function renderCategoriesGrid() {
  return `
    <div class="categories-grid">
      ${CATEGORIES.map((cat) => {
        const count = state.topics.filter((t) => t.categoryId === cat.id).length;
        const latestTopic = state.topics
          .filter((t) => t.categoryId === cat.id)
          .sort((a, b) => getTopicActivityTime(b) - getTopicActivityTime(a))[0];
        return `
          <div class="category-card" data-open-category="${cat.id}" style="border-left: 4px solid ${cat.color}">
            <div class="category-card-header">
              <h4>
                <span class="category-dot" style="background:${cat.color}"></span>
                ${escapeHtml(cat.name)}
              </h4>
              <span class="category-count">${count} chủ đề</span>
            </div>
            <p class="category-desc">${escapeHtml(cat.description)}</p>
            ${
              latestTopic
                ? `<div class="category-latest">Mới nhất: <strong>${escapeHtml(latestTopic.title)}</strong></div>`
                : ''
            }
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function renderTopicList() {
  if (activeTab === 'categories' && activeCategory === 'all' && !searchQuery && !activeTag) {
    return renderCategoriesGrid();
  }

  const filtered = getFilteredTopics();
  const currentUser = getCurrentUser();

  if (filtered.length === 0) {
    return `
      <div class="empty-state">
        <p>Không có chủ đề nào phù hợp với bộ lọc hiện tại.</p>
        <button class="btn-secondary" id="btn-clear-filters">Xóa bộ lọc</button>
      </div>
    `;
  }

  return filtered
    .map((t) => {
      const cat = getCategory(t.categoryId);
      const participantIds = [...new Set(t.posts.map((p) => p.authorId))].slice(0, 4);
      const repliesCount = Math.max(0, t.posts.length - 1);
      const likesCount = getTopicLikesCount(t);
      const isBookmarked = (t.bookmarkedBy || []).includes(currentUser.id);

      return `
        <article class="topic-card ${t.unread ? 'is-unread' : ''}" data-topic-id="${t.id}">
          <div class="topic-main">
            <div class="topic-title-row">
              ${t.pinned ? '<span class="topic-badge badge-pin" title="Chủ đề được ghim">📌 Ghim</span>' : ''}
              ${t.solvedPostId ? '<span class="topic-badge badge-solved" title="Đã có giải pháp">✓ Đã giải quyết</span>' : ''}
              ${t.closed ? '<span class="topic-badge badge-closed" title="Chủ đề đã đóng">🔒 Đã đóng</span>' : ''}
              <a class="topic-title" href="#topic-${t.id}">${escapeHtml(t.title)}</a>
              ${t.unread ? '<span class="unread-dot" title="Chưa đọc"></span>' : ''}
            </div>
            <div class="topic-meta">
              <span class="badge-category" data-filter-cat="${cat.id}">
                <span class="category-dot" style="background:${cat.color}"></span>
                ${escapeHtml(cat.name)}
              </span>
              ${t.tags
                .map(
                  (tag) =>
                    `<button type="button" class="discourse-tag ${activeTag === tag ? 'active' : ''}" data-tag="${escapeHtml(tag)}">#${escapeHtml(tag)}</button>`,
                )
                .join('')}
              <span class="meta-time">• ${escapeHtml(getUser(t.authorId).name)} • ${formatRelativeTime(getTopicActivityTime(t))}</span>
              ${isBookmarked ? '<span class="meta-bookmark">🔖 Đã lưu</span>' : ''}
            </div>
          </div>
          <div class="topic-stats">
            <div class="avatar-group">
              ${participantIds.map((uid) => renderAvatar(getUser(uid), 'avatar-sm')).join('')}
            </div>
            <div class="stat-item">
              <span class="stat-num">${repliesCount}</span>
              <span class="stat-label">Trả lời</span>
            </div>
            <div class="stat-item">
              <span class="stat-num">${likesCount}</span>
              <span class="stat-label">Thích</span>
            </div>
            <div class="stat-item">
              <span class="stat-num">${t.views}</span>
              <span class="stat-label">Lượt xem</span>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

function renderTopicDetail(topic) {
  const cat = getCategory(topic.categoryId);
  const currentUser = getCurrentUser();
  const isBookmarked = (topic.bookmarkedBy || []).includes(currentUser.id);
  const canModerate = currentUser.isAdmin || topic.authorId === currentUser.id;

  return `
    <div class="topic-detail-view">
      <div class="detail-topbar">
        <button class="btn-secondary" id="btn-back-list">← Quay lại danh sách</button>
        <div class="detail-actions">
          <button class="btn-action ${isBookmarked ? 'active' : ''}" id="btn-toggle-bookmark">
            🔖 ${isBookmarked ? 'Đã lưu' : 'Lưu bài'}
          </button>
          ${
            currentUser.isAdmin
              ? `
            <button class="btn-action ${topic.pinned ? 'active' : ''}" id="btn-toggle-pin">
              📌 ${topic.pinned ? 'Bỏ ghim' : 'Ghim'}
            </button>
            <button class="btn-action ${topic.closed ? 'active' : ''}" id="btn-toggle-close">
              🔒 ${topic.closed ? 'Mở khóa' : 'Đóng chủ đề'}
            </button>
          `
              : ''
          }
          ${
            canModerate
              ? `<button class="btn-action btn-danger-outline" id="btn-delete-topic">🗑️ Xóa chủ đề</button>`
              : ''
          }
        </div>
      </div>

      <div class="detail-header-card">
        <div class="detail-badges">
          <span class="badge-category">
            <span class="category-dot" style="background:${cat.color}"></span>
            ${escapeHtml(cat.name)}
          </span>
          ${topic.pinned ? '<span class="topic-badge badge-pin">📌 Đã ghim</span>' : ''}
          ${topic.solvedPostId ? '<span class="topic-badge badge-solved">✓ Đã giải quyết</span>' : ''}
          ${topic.closed ? '<span class="topic-badge badge-closed">🔒 Đã đóng</span>' : ''}
          ${topic.tags.map((tag) => `<span class="discourse-tag">#${escapeHtml(tag)}</span>`).join('')}
        </div>
        <h1 class="detail-title">${escapeHtml(topic.title)}</h1>
        <div class="detail-summary">
          <span>${topic.posts.length} bài viết</span> •
          <span>${topic.views} lượt xem</span> •
          <span>${getTopicLikesCount(topic)} lượt thích</span>
        </div>
      </div>

      <div class="post-stream">
        ${topic.posts
          .map((post, idx) => {
            const author = getUser(post.authorId);
            const liked = (post.likedBy || []).includes(currentUser.id);
            const isSolution = topic.solvedPostId === post.id;
            const canDeletePost = idx > 0 && (currentUser.isAdmin || post.authorId === currentUser.id);

            return `
              <div class="post-card ${isSolution ? 'is-solution' : ''}" id="post-${post.id}">
                <div class="post-header">
                  <div class="post-author">
                    ${renderAvatar(author, 'avatar-md')}
                    <div>
                      <div class="author-name">
                        <strong>${escapeHtml(author.name)}</strong>
                        <span class="author-username">@${escapeHtml(author.username)}</span>
                        <span class="author-role ${author.isAdmin ? 'role-admin' : ''}">${escapeHtml(author.role)}</span>
                      </div>
                      <div class="author-unit">${escapeHtml(author.unit)}</div>
                    </div>
                  </div>
                  <div class="post-time">
                    #${idx + 1} • ${formatRelativeTime(post.createdAt)}
                  </div>
                </div>

                ${
                  isSolution
                    ? '<div class="solution-banner">✓ Câu trả lời này được đánh dấu là <strong>Giải pháp</strong></div>'
                    : ''
                }

                <div class="post-body">${renderMarkdown(post.content)}</div>

                <div class="post-footer">
                  <button class="btn-post-action ${liked ? 'liked' : ''}" data-like-post="${post.id}">
                    ${liked ? '❤️' : '🤍'} Thích (${post.likedBy?.length || 0})
                  </button>
                  ${
                    idx > 0 && canModerate
                      ? `<button class="btn-post-action ${isSolution ? 'solved' : ''}" data-solve-post="${post.id}">
                          ✓ ${isSolution ? 'Bỏ giải pháp' : 'Đánh dấu Giải pháp'}
                        </button>`
                      : ''
                  }
                  ${
                    canDeletePost
                      ? `<button class="btn-post-action btn-delete-post" data-delete-post="${post.id}">Xóa</button>`
                      : ''
                  }
                </div>
              </div>
            `;
          })
          .join('')}
      </div>

      <div class="reply-box">
        ${
          topic.closed
            ? `<div class="closed-notice">🔒 Chủ đề này đã được đóng, không thể gửi thêm bình luận mới.</div>`
            : `
          <div class="reply-box-header">
            ${renderAvatar(currentUser, 'avatar-sm')}
            <span>Trả lời với tư cách <strong>${escapeHtml(currentUser.name)}</strong></span>
          </div>
          <textarea id="reply-textarea" class="input-topic-body" placeholder="Nhập nội dung bình luận (hỗ trợ Markdown: **in đậm**, \`code\`, danh sách...)"></textarea>
          <div class="reply-box-footer">
            <span class="demo-hint">Lưu cục bộ trên trình duyệt (localStorage)</span>
            <button class="btn-new-topic btn-inline" id="btn-submit-reply">Gửi trả lời</button>
          </div>
        `
        }
      </div>
    </div>
  `;
}

function renderApp() {
  const app = document.getElementById('app');
  const currentUser = getCurrentUser();
  const selectedTopic = selectedTopicId
    ? state.topics.find((t) => t.id === selectedTopicId)
    : null;
  if (selectedTopicId && !selectedTopic) {
    selectedTopicId = null;
  }

  const unreadCount = state.topics.filter((t) => t.unread).length;
  const bookmarkCount = state.topics.filter((t) =>
    (t.bookmarkedBy || []).includes(currentUser.id),
  ).length;

  app.innerHTML = `
    <div class="d-app">
      <header class="d-header">
        <div class="d-header-left">
          <a href="#" class="d-logo" id="btn-home-logo">
            <img src="./logoNew.png" alt="Logo KTNN" class="site-logo-img" />
            <span class="d-logo-title">Diễn đàn Công nghệ KTNN</span>
          </a>
          <span class="demo-pill" title="Dữ liệu lưu cục bộ trên trình duyệt">Demo Tĩnh (IIS)</span>
          <div class="d-header-search">
            <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input type="text" id="global-search" placeholder="Tìm kiếm bài viết, thẻ, tác giả..." value="${escapeHtml(searchQuery)}"/>
            <span class="kbd-hint">/</span>
          </div>
        </div>
        <div class="d-header-right">
          <button class="btn-icon" id="btn-toggle-dark" title="${state.darkMode ? 'Chế độ Sáng' : 'Chế độ Tối'}">
            ${state.darkMode ? '☀️' : '🌙'}
          </button>
          <button class="btn-theme-customizer" id="btn-open-customizer">
            🎨 Giao diện
          </button>
          <div class="user-switcher">
            <select id="user-select" class="user-select" title="Đổi tài khoản demo">
              ${USERS.map(
                (u) =>
                  `<option value="${u.id}" ${u.id === currentUser.id ? 'selected' : ''}>${escapeHtml(u.name)} (${escapeHtml(u.role)})</option>`,
              ).join('')}
            </select>
            ${renderAvatar(currentUser, 'avatar-md')}
          </div>
        </div>
      </header>

      <div class="d-body-wrapper">
        <aside class="d-sidebar">
          <button class="btn-new-topic" id="btn-open-composer">
            + Tạo chủ đề mới
          </button>

          <div class="sidebar-section">
            <div class="sidebar-title">Menu chính</div>
            <button class="sidebar-link ${!selectedTopic && activeTab === 'latest' && activeCategory === 'all' && !activeTag ? 'active' : ''}" data-nav-tab="latest">
              🕒 Mới nhất
            </button>
            <button class="sidebar-link ${!selectedTopic && activeTab === 'top' ? 'active' : ''}" data-nav-tab="top">
              ⭐ Nổi bật (Top)
            </button>
            <button class="sidebar-link ${!selectedTopic && activeTab === 'unread' ? 'active' : ''}" data-nav-tab="unread">
              🔔 Chưa đọc <span class="sidebar-count">${unreadCount}</span>
            </button>
            <button class="sidebar-link ${!selectedTopic && activeTab === 'bookmarks' ? 'active' : ''}" data-nav-tab="bookmarks">
              🔖 Đã lưu <span class="sidebar-count">${bookmarkCount}</span>
            </button>
          </div>

          <div class="sidebar-section">
            <div class="sidebar-title">Chuyên mục</div>
            <button class="sidebar-link ${!selectedTopic && activeCategory === 'all' && activeTab !== 'categories' ? '' : ''}" data-category="all">
              <span class="category-dot" style="background: var(--text-muted)"></span>
              Tất cả chuyên mục
            </button>
            ${CATEGORIES.map(
              (c) => `
              <button class="sidebar-link ${!selectedTopic && activeCategory === c.id ? 'active' : ''}" data-category="${c.id}">
                <span class="category-dot" style="background:${c.color}"></span>
                <span class="sidebar-cat-name">${escapeHtml(c.name)}</span>
              </button>
            `,
            ).join('')}
          </div>

          <div class="sidebar-footer-note">
            <div>Bản trình diễn giao diện tĩnh. Mọi thay đổi được lưu trong trình duyệt.</div>
            <button class="btn-reset-demo" id="btn-reset-demo">↺ Khôi phục dữ liệu mẫu</button>
          </div>
        </aside>

        <main class="d-main-content">
          ${
            selectedTopic
              ? renderTopicDetail(selectedTopic)
              : `
            <div class="d-nav-pills">
              <ul class="nav-pills-list">
                <li><button class="nav-pill-btn ${activeTab === 'latest' ? 'active' : ''}" data-tab="latest">Mới nhất</button></li>
                <li><button class="nav-pill-btn ${activeTab === 'top' ? 'active' : ''}" data-tab="top">Nổi bật</button></li>
                <li><button class="nav-pill-btn ${activeTab === 'unread' ? 'active' : ''}" data-tab="unread">Chưa đọc (${unreadCount})</button></li>
                <li><button class="nav-pill-btn ${activeTab === 'bookmarks' ? 'active' : ''}" data-tab="bookmarks">Đã lưu (${bookmarkCount})</button></li>
                <li><button class="nav-pill-btn ${activeTab === 'categories' ? 'active' : ''}" data-tab="categories">Danh mục</button></li>
              </ul>
              ${
                activeCategory !== 'all' || activeTag || searchQuery
                  ? `<div class="active-filters">
                      ${activeCategory !== 'all' ? `<span class="filter-chip">Danh mục: ${escapeHtml(getCategory(activeCategory).name)}</span>` : ''}
                      ${activeTag ? `<span class="filter-chip">Thẻ: #${escapeHtml(activeTag)}</span>` : ''}
                      ${searchQuery ? `<span class="filter-chip">Tìm: "${escapeHtml(searchQuery)}"</span>` : ''}
                      <button class="btn-link-clear" id="btn-clear-top-filters">Xóa lọc</button>
                    </div>`
                  : ''
              }
            </div>
            <div class="topic-list" id="topic-container">
              ${renderTopicList()}
            </div>
          `
          }
        </main>
      </div>

      <!-- Composer Modal -->
      <div class="d-modal-backdrop" id="composer-modal">
        <div class="d-modal">
          <div class="modal-header">
            <h4>Tạo chủ đề mới trên diễn đàn</h4>
            <button class="btn-icon" id="btn-close-composer">&times;</button>
          </div>
          <div class="modal-body">
            <input type="text" class="input-topic-title" id="new-topic-title" placeholder="Tiêu đề chủ đề của bạn..." />
            <div class="modal-row">
              <select class="input-topic-title" id="new-topic-cat">
                ${CATEGORIES.map((c) => `<option value="${c.id}">${escapeHtml(c.name)}</option>`).join('')}
              </select>
              <input type="text" class="input-topic-title" id="new-topic-tags" placeholder="Thẻ (vd: python, bao-mat, ai)" />
            </div>
            <textarea class="input-topic-body" id="new-topic-content" placeholder="Nội dung bài viết (hỗ trợ Markdown: **in đậm**, \`code\`, danh sách...)"></textarea>
            <button class="btn-new-topic" id="btn-submit-topic">Đăng bài viết</button>
          </div>
        </div>
      </div>

      <!-- Theme Customizer Drawer -->
      <aside class="customizer-drawer" id="customizer-drawer">
        <div class="drawer-header">
          <h3>🎨 Tùy chỉnh giao diện</h3>
          <button class="btn-icon" id="btn-close-customizer">&times;</button>
        </div>
        <div class="drawer-body">
          <div class="control-group">
            <label class="control-label">Bộ màu mẫu</label>
            <div class="preset-grid">
              ${Object.entries(PRESETS)
                .map(
                  ([key, preset]) => `
                <button class="preset-btn" data-preset="${key}">
                  <span class="preset-swatch" style="background:${preset.tertiary}"></span>
                  ${escapeHtml(preset.name)}
                </button>
              `,
                )
                .join('')}
            </div>
          </div>
          <div class="control-group">
            <label class="control-label">Màu chủ đạo (Accent) <span>${escapeHtml(state.theme.tertiary)}</span></label>
            <div class="color-picker-row">
              <input type="color" class="color-input" id="pick-tertiary" value="${escapeHtml(state.theme.tertiary)}" />
              <input type="text" class="color-hex" id="hex-tertiary" value="${escapeHtml(state.theme.tertiary)}" readonly />
            </div>
          </div>
          <div class="control-group">
            <label class="control-label">Bo góc thẻ <span>${escapeHtml(state.theme.radius)}</span></label>
            <input type="range" id="pick-radius" min="2" max="16" value="${parseInt(state.theme.radius, 10) || 10}" />
          </div>
        </div>
      </aside>
    </div>
  `;

  attachEvents();
  applyTheme();
}

function attachEvents() {
  const composer = document.getElementById('composer-modal');
  const drawer = document.getElementById('customizer-drawer');
  const searchInput = document.getElementById('global-search');

  document.getElementById('btn-home-logo')?.addEventListener('click', (e) => {
    e.preventDefault();
    activeCategory = 'all';
    activeTag = null;
    searchQuery = '';
    activeTab = 'latest';
    closeTopicDetail();
  });

  document.getElementById('btn-toggle-dark')?.addEventListener('click', () => {
    state.darkMode = !state.darkMode;
    saveState();
    renderApp();
  });

  document.getElementById('btn-open-customizer')?.addEventListener('click', () => {
    drawer?.classList.add('open');
  });
  document.getElementById('btn-close-customizer')?.addEventListener('click', () => {
    drawer?.classList.remove('open');
  });

  document.getElementById('user-select')?.addEventListener('change', (e) => {
    state.currentUserId = e.target.value;
    saveState();
    showToast(`Đã chuyển sang tài khoản: ${getCurrentUser().name}`);
    renderApp();
  });

  document.getElementById('btn-reset-demo')?.addEventListener('click', () => {
    state = {
      topics: createDefaultTopics(),
      currentUserId: 'admin',
      theme: { ...PRESETS.horizon },
      darkMode: false,
    };
    activeCategory = 'all';
    activeTag = null;
    searchQuery = '';
    activeTab = 'latest';
    selectedTopicId = null;
    saveState();
    if (window.location.hash) {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    showToast('Đã khôi phục toàn bộ dữ liệu mẫu KTNN');
    renderApp();
  });

  // Composer modal
  document.getElementById('btn-open-composer')?.addEventListener('click', () => {
    composer?.classList.add('open');
    document.getElementById('new-topic-title')?.focus();
  });
  document.getElementById('btn-close-composer')?.addEventListener('click', () => {
    composer?.classList.remove('open');
  });
  composer?.addEventListener('click', (e) => {
    if (e.target === composer) composer.classList.remove('open');
  });

  document.getElementById('btn-submit-topic')?.addEventListener('click', () => {
    const titleEl = document.getElementById('new-topic-title');
    const catEl = document.getElementById('new-topic-cat');
    const tagsEl = document.getElementById('new-topic-tags');
    const bodyEl = document.getElementById('new-topic-content');

    const title = titleEl.value.trim();
    const content = bodyEl.value.trim();
    if (!title || !content) {
      showToast('Vui lòng nhập đầy đủ tiêu đề và nội dung bài viết.');
      return;
    }

    const tags = tagsEl.value
      .split(',')
      .map((s) => s.trim().toLowerCase().replace(/^#/, ''))
      .filter(Boolean)
      .slice(0, 5);

    const now = Date.now();
    const newId = Math.max(0, ...state.topics.map((t) => t.id)) + 1;
    const currentUser = getCurrentUser();
    state.topics.unshift({
      id: newId,
      title,
      categoryId: catEl.value,
      tags: tags.length ? tags : ['thao-luan'],
      pinned: false,
      closed: false,
      solvedPostId: null,
      authorId: currentUser.id,
      createdAt: now,
      views: 1,
      unread: false,
      bookmarkedBy: [],
      posts: [
        {
          id: newId * 100 + 1,
          authorId: currentUser.id,
          createdAt: now,
          likedBy: [],
          content,
        },
      ],
    });
    saveState();
    composer?.classList.remove('open');
    showToast('Đã đăng chủ đề mới');
    openTopic(newId);
  });

  // Search
  searchInput?.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    if (selectedTopicId) {
      selectedTopicId = null;
      history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    renderApp();
    const nextInput = document.getElementById('global-search');
    if (nextInput) {
      nextInput.focus();
      nextInput.setSelectionRange(searchQuery.length, searchQuery.length);
    }
  });

  // Tabs & Sidebar navigation
  document.querySelectorAll('[data-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTab = btn.dataset.tab;
      if (activeTab === 'categories') activeCategory = 'all';
      selectedTopicId = null;
      renderApp();
    });
  });

  document.querySelectorAll('[data-nav-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTab = btn.dataset.navTab;
      activeCategory = 'all';
      activeTag = null;
      closeTopicDetail();
    });
  });

  document.querySelectorAll('[data-category]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.category;
      if (activeTab === 'categories') activeTab = 'latest';
      closeTopicDetail();
    });
  });

  document.querySelectorAll('[data-open-category]').forEach((card) => {
    card.addEventListener('click', () => {
      activeCategory = card.dataset.openCategory;
      activeTab = 'latest';
      renderApp();
    });
  });

  document.getElementById('btn-clear-filters')?.addEventListener('click', clearFilters);
  document.getElementById('btn-clear-top-filters')?.addEventListener('click', clearFilters);

  // Topic list interactions
  document.querySelectorAll('.topic-card[data-topic-id]').forEach((card) => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('[data-tag]') || e.target.closest('[data-filter-cat]')) return;
      e.preventDefault();
      openTopic(Number(card.dataset.topicId));
    });
  });

  document.querySelectorAll('[data-tag]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      const tag = el.dataset.tag;
      activeTag = activeTag === tag ? null : tag;
      renderApp();
    });
  });

  document.querySelectorAll('[data-filter-cat]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      activeCategory = el.dataset.filterCat;
      renderApp();
    });
  });

  // Topic detail interactions
  document.getElementById('btn-back-list')?.addEventListener('click', closeTopicDetail);

  const topic = selectedTopicId
    ? state.topics.find((t) => t.id === selectedTopicId)
    : null;
  if (topic) {
    const currentUser = getCurrentUser();

    document.getElementById('btn-toggle-bookmark')?.addEventListener('click', () => {
      topic.bookmarkedBy ||= [];
      const idx = topic.bookmarkedBy.indexOf(currentUser.id);
      if (idx >= 0) {
        topic.bookmarkedBy.splice(idx, 1);
        showToast('Đã bỏ khỏi danh sách lưu');
      } else {
        topic.bookmarkedBy.push(currentUser.id);
        showToast('Đã lưu chủ đề');
      }
      saveState();
      renderApp();
    });

    document.getElementById('btn-toggle-pin')?.addEventListener('click', () => {
      topic.pinned = !topic.pinned;
      saveState();
      showToast(topic.pinned ? 'Đã ghim chủ đề' : 'Đã bỏ ghim chủ đề');
      renderApp();
    });

    document.getElementById('btn-toggle-close')?.addEventListener('click', () => {
      topic.closed = !topic.closed;
      saveState();
      showToast(topic.closed ? 'Đã đóng chủ đề' : 'Đã mở lại chủ đề');
      renderApp();
    });

    document.getElementById('btn-delete-topic')?.addEventListener('click', () => {
      state.topics = state.topics.filter((t) => t.id !== topic.id);
      saveState();
      showToast('Đã xóa chủ đề');
      closeTopicDetail();
    });

    document.querySelectorAll('[data-like-post]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const post = topic.posts.find((p) => p.id === Number(btn.dataset.likePost));
        if (!post) return;
        post.likedBy ||= [];
        const idx = post.likedBy.indexOf(currentUser.id);
        if (idx >= 0) post.likedBy.splice(idx, 1);
        else post.likedBy.push(currentUser.id);
        saveState();
        renderApp();
      });
    });

    document.querySelectorAll('[data-solve-post]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pid = Number(btn.dataset.solvePost);
        topic.solvedPostId = topic.solvedPostId === pid ? null : pid;
        saveState();
        showToast(topic.solvedPostId ? 'Đã đánh dấu giải pháp' : 'Đã bỏ đánh dấu giải pháp');
        renderApp();
      });
    });

    document.querySelectorAll('[data-delete-post]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pid = Number(btn.dataset.deletePost);
        topic.posts = topic.posts.filter((p) => p.id !== pid);
        if (topic.solvedPostId === pid) topic.solvedPostId = null;
        saveState();
        showToast('Đã xóa bình luận');
        renderApp();
      });
    });

    document.getElementById('btn-submit-reply')?.addEventListener('click', () => {
      const textarea = document.getElementById('reply-textarea');
      const content = textarea?.value.trim();
      if (!content) {
        showToast('Vui lòng nhập nội dung bình luận.');
        return;
      }
      const nextPostId = Math.max(0, ...topic.posts.map((p) => p.id)) + 1;
      topic.posts.push({
        id: nextPostId,
        authorId: currentUser.id,
        createdAt: Date.now(),
        likedBy: [],
        content,
      });
      saveState();
      showToast('Đã gửi bình luận');
      renderApp();
    });
  }

  // Theme customizer controls
  document.querySelectorAll('[data-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const preset = PRESETS[btn.dataset.preset];
      if (!preset) return;
      state.darkMode = btn.dataset.preset === 'midnight';
      state.theme = { ...preset };
      saveState();
      renderApp();
    });
  });

  document.getElementById('pick-tertiary')?.addEventListener('input', (e) => {
    state.darkMode = false;
    state.theme.tertiary = e.target.value;
    saveState();
    applyTheme();
    const hex = document.getElementById('hex-tertiary');
    if (hex) hex.value = e.target.value;
  });

  document.getElementById('pick-radius')?.addEventListener('input', (e) => {
    state.theme.radius = `${e.target.value}px`;
    saveState();
    applyTheme();
  });
}

function clearFilters() {
  activeCategory = 'all';
  activeTag = null;
  searchQuery = '';
  activeTab = 'latest';
  renderApp();
}

window.addEventListener('keydown', (e) => {
  if (e.key === '/' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) {
    e.preventDefault();
    document.getElementById('global-search')?.focus();
  }
});

window.addEventListener('hashchange', () => {
  selectedTopicId = parseTopicIdFromHash();
  renderApp();
});

renderApp();
