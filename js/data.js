/* ============================================================
   DATA LAYER
   Toàn bộ nội dung web (dự án, kỹ năng, nhật ký học tập, chứng
   chỉ, blog, tin nhắn liên hệ...) được lưu trong localStorage
   của trình duyệt. File này chỉ chứa DỮ LIỆU MẶC ĐỊNH — hiển
   thị lần đầu, hoặc khi bạn bấm "Khôi phục mặc định" trong
   trang Quản trị (admin.html).
   ============================================================ */

const STORAGE_KEY = "kt_portfolio_data_v2";

const DEFAULT_DATA = {
  profile: {
    fullName: "Đặng Khánh Toàn",
    displayName: "Khanh Toan",
    role: "Data Engineer · Data Analyst · Data Science",
    tagline:
      "Sinh viên ngành Công nghệ Thông tin tại Đại Nam University. Mình xây dựng các sản phẩm web thực tế — từ hệ thống quản lý xem phim, giám sát camera bằng AI, đến các nền tảng đặt lịch và ứng dụng bảo mật end-to-end.",
    dob: "12/06/2006",
    location: "Hà Nội, Việt Nam",
    school: "Đại Nam University",
    major: "Công nghệ thông tin",
    email: "dangkhanhtoan899@gmail.com",
    phone: "0358 115 606",
    avatar: "assets/avatar.jpg",
    cvUrl: "#",
    cvFile: "",
    cvFileName: "",
    // Điền endpoint Formspree (https://formspree.io) vào đây để tin nhắn
    // từ form Liên hệ được gửi thẳng vào email thật của bạn, kể cả khi
    // người gửi và bạn không dùng chung trình duyệt/thiết bị.
    // Ví dụ: "https://formspree.io/f/xxxxxxxx"
    formEndpoint: "",
    socials: {
      github: "https://github.com/",
      linkedin: "https://linkedin.com/",
      facebook: "https://facebook.com/",
      instagram: "https://instagram.com/"
    },
    stats: [
      { label: "Năm học tập", value: "2+", icon: "code" },
      { label: "Dự án hoàn thành", value: "5+", icon: "grad" },
      { label: "Chứng chỉ", value: "5+", icon: "trophy" },
      { label: "GitHub Contributions", value: "500+", icon: "github" }
    ]
  },

  passions: [
    {
      title: "Phát triển Web Full-stack",
      desc: "Xây dựng sản phẩm hoàn chỉnh từ frontend, backend đến cơ sở dữ liệu.",
      icon: "code2"
    },
    {
      title: "Data Engineering",
      desc: "Xây dựng data pipeline và hệ thống ETL có khả năng mở rộng.",
      icon: "db"
    },
    {
      title: "AI Ứng dụng",
      desc: "Ứng dụng Computer Vision, Machine Learning vào bài toán thực tế.",
      icon: "brain"
    },
    {
      title: "Bảo mật hệ thống",
      desc: "Thiết kế hệ thống mã hoá đầu-cuối, chống tấn công và rò rỉ dữ liệu.",
      icon: "chart"
    }
  ],

  journey: [
    {
      period: "2024 — Hiện tại",
      title: "Sinh viên Công nghệ Thông tin",
      desc: "Học tại Đại Nam University, tập trung vào phát triển Web, Data Engineering và Artificial Intelligence."
    },
    {
      period: "2023 — 2024",
      title: "Tự học & Thực hành",
      desc: "Học lập trình, cơ sở dữ liệu và xây dựng các dự án nhỏ để nâng cao kỹ năng."
    }
  ],

  projects: [
    {
      id: "p-movie",
      title: "MovieHub — Nền tảng quản lý & xem phim trực tuyến",
      desc: "Website xem phim kiểu Netflix với hệ quản trị nội dung riêng cho admin: quản lý phim/tập, phân loại thể loại, phát video adaptive, gợi ý nội dung và theo dõi lịch sử xem của người dùng.",
      category: "Web",
      tags: ["Node.js", "Express.js", "MongoDB", "React", "JWT", "HLS Streaming"],
      features: [
        "Đăng ký / đăng nhập bằng JWT, phân quyền Admin – Biên tập viên – Người dùng",
        "Trang quản trị (CMS) thêm/sửa/xoá phim, tập phim, poster, trailer, thể loại",
        "Phát video dạng adaptive streaming (HLS), hỗ trợ nhiều độ phân giải",
        "Tìm kiếm, lọc theo thể loại/năm phát hành/quốc gia, gợi ý phim liên quan",
        "Lưu lịch sử xem, danh sách yêu thích, tiếp tục xem dở",
        "Đánh giá & bình luận phim theo thời gian thực",
        "Gói thành viên (free / premium) mô phỏng luồng thanh toán",
        "Thông báo phim mới qua email cho người dùng đã đăng ký"
      ],
      status: "Đang phát triển",
      date: "2026-07",
      github: "",
      demo: "",
      videoDemo: "",
      image: ""
    },
    {
      id: "p-camera-ai",
      title: "Hệ thống giám sát Camera an ninh bằng AI (Real-time)",
      desc: "Hệ thống giám sát camera thông minh, phát hiện người & phương tiện theo thời gian thực bằng YOLOv8 + OpenCV, tự động lưu bằng chứng và cảnh báo tức thì cho quản trị viên.",
      category: "AI",
      tags: ["Python", "OpenCV", "YOLOv8", "SQL Server", "Telegram API", "Flask"],
      features: [
        "Phát hiện người & phương tiện real-time bằng mô hình YOLOv8",
        "Nhận diện vùng cấm (zone detection) và cảnh báo xâm nhập",
        "Tự động chụp ảnh kèm timestamp khi phát hiện bất thường",
        "Ghi log sự kiện vào SQL Server để tra cứu & thống kê sau này",
        "Gửi cảnh báo tức thì qua Telegram Bot, Email và Firebase Cloud Messaging",
        "Dashboard xem trực tiếp nhiều camera cùng lúc (multi-stream)",
        "Thống kê lưu lượng người/phương tiện theo khung giờ, xuất báo cáo"
      ],
      status: "Đang phát triển",
      date: "2026-07",
      github: "",
      demo: "",
      videoDemo: "",
      image: ""
    },
    {
      id: "p-clinic",
      title: "Hệ thống đặt lịch khám bệnh trực tuyến",
      desc: "Nền tảng đặt lịch khám bệnh đầy đủ chức năng: xác thực OTP, quản lý bác sĩ theo chuyên khoa, hồ sơ bệnh án điện tử, kê đơn thuốc và xuất phiếu khám dạng PDF.",
      category: "Web",
      tags: ["Node.js", "Express.js", "SQL Server", "Nodemailer", "PDFKit"],
      features: [
        "Xác thực tài khoản qua OTP gửi email khi đăng ký / đặt lịch",
        "Đặt lịch theo bác sĩ, chuyên khoa và khung giờ trống theo thời gian thực",
        "Phân quyền rõ ràng: Admin – Bác sĩ – Bệnh nhân, mỗi vai trò một giao diện riêng",
        "Hồ sơ bệnh án điện tử, lịch sử khám và đơn thuốc theo từng bệnh nhân",
        "Bác sĩ kê đơn thuốc trực tuyến, xuất phiếu khám / đơn thuốc dạng PDF",
        "Nhắc lịch khám qua email tự động trước giờ hẹn",
        "Thống kê số lượt khám, doanh thu theo ngày/tháng cho quản trị viên"
      ],
      status: "Hoàn thành",
      date: "2026-02",
      github: "",
      demo: "",
      videoDemo: "",
      image: ""
    },
    {
      id: "p-securechat-v2",
      title: "End-to-End Secure Text Chat v2 (SecureChat_v2_ATBM)",
      desc: "Đề tài FIT4012 — Secure System Upgrade Challenge: ứng dụng chat mã hoá đầu-cuối với trao đổi khoá ECDH X25519, mã hoá AES-256-GCM, chữ ký Ed25519 và cơ chế chống tấn công phát lại (replay).",
      category: "Security",
      tags: ["Python", "Node.js", "ECDH X25519", "AES-256-GCM", "Ed25519", "HKDF"],
      features: [
        "Trao đổi khoá Diffie-Hellman trên đường cong X25519 (ECDH)",
        "Mã hoá nội dung tin nhắn bằng AES-256-GCM, đảm bảo tính bí mật & toàn vẹn",
        "Ký số Ed25519 cho mỗi tin nhắn để chống giả mạo danh tính",
        "Sinh khoá phiên bằng HKDF-SHA256, tự động xoay khoá theo phiên (key rotation)",
        "Cơ chế cửa sổ trượt (sliding window) chống tấn công phát lại (replay attack)",
        "Vượt qua 6 test case bảo mật bắt buộc (TC-01 → TC-06) của đề bài",
        "Bảng log bảo mật hiển thị các cuộc tấn công bị chặn phía người nhận"
      ],
      status: "Hoàn thành",
      date: "2026-05",
      github: "",
      demo: "",
      videoDemo: "",
      image: ""
    },
    {
      id: "p-des-legacy",
      title: "Legacy DES Attack & Migration Chat",
      desc: "Phân tích điểm yếu của thuật toán DES trên một ứng dụng chat cũ, sau đó nâng cấp toàn bộ hệ thống mã hoá lên AES-GCM + RSA, kèm công cụ trực quan hoá tấn công replay và benchmark hiệu năng trước/sau nâng cấp.",
      category: "Security",
      tags: ["Node.js", "Socket.io", "DES", "AES-GCM", "RSA"],
      features: [
        "Phân tích và trình diễn điểm yếu thực tế của mã hoá DES (khoá 56-bit)",
        "Thiết kế lại giao thức trao đổi khoá bằng RSA, mã hoá nội dung bằng AES-GCM",
        "Công cụ mô phỏng & trực quan hoá tấn công phát lại (replay attack)",
        "Framing dữ liệu qua TCP bằng length-prefix để tránh lỗi phân mảnh gói tin",
        "Benchmark hiệu năng mã hoá/giải mã trước và sau khi nâng cấp",
        "Xác thực chữ ký hai chiều giữa các client, tránh giả mạo người gửi"
      ],
      status: "Hoàn thành",
      date: "2026-04",
      github: "",
      demo: "",
      videoDemo: "",
      image: ""
    }
  ],

  // Lộ trình học 100 ngày, chia theo 3 hướng: Data Analyst / Data Engineer / Data Scientist.
  // Mỗi "lesson" ứng với 1 ngày học, gồm phần lý thuyết + thực hành + (tuỳ chọn) video bài giảng.
  // Vào trang Quản trị > tab "Lộ trình học" để thêm/sửa/xoá từng bài cho mỗi hướng.
  learningPaths: [
    {
      id: "data-analyst",
      name: "Data Analyst",
      icon: "chart",
      tagline: "Phân tích dữ liệu, trực quan hoá và kể chuyện bằng số liệu cho doanh nghiệp.",
      lessons: [
        {
          id: "da-d1", day: 1,
          title: "Nhập môn Data Analyst & tư duy dữ liệu",
          theory: "Data Analyst là gì, khác gì với Data Engineer/Data Scientist. Quy trình phân tích dữ liệu: thu thập → làm sạch → phân tích → trực quan hoá → ra quyết định.",
          practice: "Cài đặt Excel/Google Sheets, Python (pandas), SQL client. Khám phá 1 bộ dữ liệu mẫu (vd: sales.csv) và ghi lại 5 câu hỏi phân tích muốn trả lời.",
          videoUrl: "",
          videoFile: "", videoFileName: "",
          materialFile: "", materialFileName: ""
        },
        {
          id: "da-d2", day: 2,
          title: "SQL căn bản: SELECT, WHERE, ORDER BY",
          theory: "Cú pháp truy vấn cơ bản, các toán tử so sánh/logic, sắp xếp và giới hạn kết quả.",
          practice: "Viết 10 câu truy vấn SELECT trên cơ sở dữ liệu mẫu (Northwind/AdventureWorks).",
          videoUrl: "",
          videoFile: "", videoFileName: "",
          materialFile: "", materialFileName: ""
        },
        {
          id: "da-d3", day: 3,
          title: "SQL nâng cao: JOIN & GROUP BY",
          theory: "INNER/LEFT/RIGHT JOIN, gộp nhóm dữ liệu với GROUP BY, HAVING, các hàm tổng hợp (SUM, AVG, COUNT).",
          practice: "Tính doanh thu theo từng danh mục sản phẩm và theo từng tháng bằng SQL.",
          videoUrl: "",
          videoFile: "", videoFileName: "",
          materialFile: "", materialFileName: ""
        },
        {
          id: "da-d4", day: 4,
          title: "Làm sạch dữ liệu với Pandas",
          theory: "Xử lý giá trị thiếu (NaN), trùng lặp, sai định dạng. Các hàm dropna, fillna, drop_duplicates.",
          practice: "Làm sạch một bộ dữ liệu khảo sát thô và xuất ra file CSV sạch.",
          videoUrl: "",
          videoFile: "", videoFileName: "",
          materialFile: "", materialFileName: ""
        },
        {
          id: "da-d5", day: 5,
          title: "Trực quan hoá dữ liệu với Power BI",
          theory: "Kết nối nguồn dữ liệu, tạo các loại biểu đồ cơ bản, khái niệm Measure và DAX đơn giản.",
          practice: "Dựng 1 dashboard doanh thu theo khu vực và theo thời gian.",
          videoUrl: "",
          videoFile: "", videoFileName: "",
          materialFile: "", materialFileName: ""
        }
      ]
    },
    {
      id: "data-engineer",
      name: "Data Engineer",
      icon: "db",
      tagline: "Xây dựng data pipeline, hệ thống ETL và hạ tầng dữ liệu có khả năng mở rộng.",
      lessons: [
        {
          id: "de-d1", day: 1,
          title: "Nhập môn Data Engineering",
          theory: "Vai trò của Data Engineer trong hệ sinh thái dữ liệu. Khái niệm Data Pipeline, ETL vs ELT.",
          practice: "Vẽ sơ đồ luồng dữ liệu (data flow) cho một hệ thống thương mại điện tử đơn giản.",
          videoUrl: "",
          videoFile: "", videoFileName: "",
          materialFile: "", materialFileName: ""
        },
        {
          id: "de-d2", day: 2,
          title: "Thiết kế cơ sở dữ liệu quan hệ",
          theory: "Chuẩn hoá dữ liệu (1NF-3NF), khoá chính/khoá ngoại, mô hình Star Schema cho Data Warehouse.",
          practice: "Thiết kế schema dạng Star Schema cho hệ thống bán hàng gồm bảng fact và các bảng dimension.",
          videoUrl: "",
          videoFile: "", videoFileName: "",
          materialFile: "", materialFileName: ""
        },
        {
          id: "de-d3", day: 3,
          title: "Xây dựng ETL pipeline với Python",
          theory: "Cấu trúc 1 pipeline Extract - Transform - Load, xử lý lỗi và logging trong pipeline.",
          practice: "Viết script Python đọc dữ liệu từ CSV, biến đổi và nạp vào SQL Server.",
          videoUrl: "",
          videoFile: "", videoFileName: "",
          materialFile: "", materialFileName: ""
        },
        {
          id: "de-d4", day: 4,
          title: "Lập lịch tự động với Airflow",
          theory: "Khái niệm DAG, Task, Scheduler trong Apache Airflow.",
          practice: "Cài đặt Airflow, tạo 1 DAG chạy pipeline ETL đã viết ở ngày 3 theo lịch hằng ngày.",
          videoUrl: "",
          videoFile: "", videoFileName: "",
          materialFile: "", materialFileName: ""
        },
        {
          id: "de-d5", day: 5,
          title: "Xử lý dữ liệu lớn với Spark căn bản",
          theory: "Kiến trúc Spark, RDD/DataFrame, xử lý phân tán so với xử lý đơn máy.",
          practice: "Đọc và tổng hợp 1 tập dữ liệu lớn bằng PySpark DataFrame API.",
          videoUrl: "",
          videoFile: "", videoFileName: "",
          materialFile: "", materialFileName: ""
        }
      ]
    },
    {
      id: "data-scientist",
      name: "Data Scientist",
      icon: "brain",
      tagline: "Xây dựng mô hình học máy và khai thác giá trị dự đoán từ dữ liệu.",
      lessons: [
        {
          id: "ds-d1", day: 1,
          title: "Nhập môn Data Science & thống kê cơ bản",
          theory: "Quy trình làm việc của Data Scientist. Các khái niệm thống kê: trung bình, phương sai, độ lệch chuẩn, phân phối.",
          practice: "Tính các chỉ số thống kê mô tả cho 1 bộ dữ liệu bằng pandas.describe().",
          videoUrl: "",
          videoFile: "", videoFileName: "",
          materialFile: "", materialFileName: ""
        },
        {
          id: "ds-d2", day: 2,
          title: "Khám phá dữ liệu (EDA)",
          theory: "Phân tích khám phá dữ liệu: phát hiện outlier, tương quan giữa các biến, trực quan hoá phân phối.",
          practice: "Thực hiện EDA đầy đủ trên bộ dữ liệu Titanic bằng pandas + matplotlib/seaborn.",
          videoUrl: "",
          videoFile: "", videoFileName: "",
          materialFile: "", materialFileName: ""
        },
        {
          id: "ds-d3", day: 3,
          title: "Hồi quy tuyến tính (Linear Regression)",
          theory: "Nguyên lý hồi quy tuyến tính, hàm mất mát, các chỉ số đánh giá MAE/MSE/R².",
          practice: "Xây dựng mô hình dự đoán giá nhà bằng scikit-learn.",
          videoUrl: "",
          videoFile: "", videoFileName: "",
          materialFile: "", materialFileName: ""
        },
        {
          id: "ds-d4", day: 4,
          title: "Phân loại với Logistic Regression & Decision Tree",
          theory: "Bài toán phân loại nhị phân, ma trận nhầm lẫn (confusion matrix), Precision/Recall/F1.",
          practice: "Huấn luyện mô hình dự đoán sống sót trên bộ dữ liệu Titanic, so sánh 2 thuật toán.",
          videoUrl: "",
          videoFile: "", videoFileName: "",
          materialFile: "", materialFileName: ""
        },
        {
          id: "ds-d5", day: 5,
          title: "Feature Engineering & tối ưu mô hình",
          theory: "Tạo đặc trưng mới, chuẩn hoá dữ liệu, cross-validation, GridSearch để tối ưu tham số.",
          practice: "Cải thiện độ chính xác mô hình ở ngày 4 bằng feature engineering và tuning.",
          videoUrl: "",
          videoFile: "", videoFileName: "",
          materialFile: "", materialFileName: ""
        }
      ]
    }
  ],

  certificates: [
    { name: "Google Data Analytics", org: "Google", issued: "05/2026" },
    { name: "Data Science", org: "IBM", issued: "04/2026" },
    { name: "Power BI", org: "Microsoft", issued: "03/2026" },
    { name: "SQL (Advanced)", org: "HackerRank", issued: "02/2026" }
  ],

  blog: [
    {
      title: "Xây dựng nền tảng xem phim trực tuyến: từ CMS đến adaptive streaming",
      date: "2026-07-25",
      excerpt: "Ghi lại quá trình thiết kế hệ CMS quản lý phim và luồng phát video HLS cho một sản phẩm giống Netflix."
    },
    {
      title: "Hướng dẫn xây dựng Data Pipeline với Python & Airflow",
      date: "2026-07-20",
      excerpt: "Từng bước dựng pipeline ETL đơn giản, lên lịch chạy tự động và giám sát lỗi."
    },
    {
      title: "Top 10 mẹo SQL giúp bạn viết truy vấn nhanh hơn",
      date: "2026-07-15",
      excerpt: "Tổng hợp các kỹ thuật tối ưu câu truy vấn thường gặp trong công việc thực tế."
    }
  ],

  // Hộp thư nhận từ form Liên hệ (lưu cục bộ trong trình duyệt làm bản sao dự phòng).
  // Nếu đã cấu hình "formEndpoint" ở trên, tin nhắn còn được gửi thẳng tới email thật.
  messages: []
};

/* ---------- Storage helpers dùng chung cho index.html & admin.html ---------- */
const DB = {
  load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_DATA);
      const parsed = JSON.parse(raw);
      // merge nông để tránh thiếu field khi cập nhật cấu trúc
      return { ...structuredClone(DEFAULT_DATA), ...parsed };
    } catch (e) {
      console.error("Lỗi đọc dữ liệu, dùng mặc định:", e);
      return structuredClone(DEFAULT_DATA);
    }
  },
  save(data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  },
  reset() {
    localStorage.removeItem(STORAGE_KEY);
  }
};
