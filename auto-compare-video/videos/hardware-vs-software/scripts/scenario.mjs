const SCENARIO = [
  {
    id: "line-1",
    text: "ĐÂY LÀ <span class='kw'>HARDWARE</span>",
    eyebrow: "MỞ ĐẦU",
    host: "point_left",
    pillL: { tag: "ĐẶC TRƯNG", formula: "HARDWARE", desc: "Phần cứng máy tính" },
    highlight: "left"
  },
  {
    id: "line-2",
    text: "ĐÂY LÀ <span class='kw'>SOFTWARE</span>",
    eyebrow: "MỞ ĐẦU",
    host: "point_right",
    pillR: { tag: "ĐẶC TRƯNG", formula: "SOFTWARE", desc: "Phần mềm máy tính" },
    highlight: "right"
  },
  {
    id: "line-3",
    text: "HAI THỨ TẠO NÊN <span class='kw'>MÁY TÍNH</span>",
    eyebrow: "MỞ ĐẦU",
    host: "neutral"
  },
  {
    id: "line-4",
    text: "KHÁC NHAU <span class='kw'>HOÀN TOÀN</span>",
    eyebrow: "MỞ ĐẦU",
    host: "shrug"
  },
  {
    id: "line-5",
    text: "HARDWARE = <span class='kw'>PHẦN CỨNG</span>",
    eyebrow: "HARDWARE LÀ GÌ?",
    host: "point_left",
    pillL: { tag: "VẬT LÝ", formula: "CHẠM &amp; CẦM ĐƯỢC", desc: "Hữu hình, cầm nắm được" },
    highlight: "left"
  },
  {
    id: "line-6",
    text: "<span class='kw'>CƠ THỂ VẬT LÝ</span> CỦA MÁY TÍNH",
    eyebrow: "HARDWARE LÀ GÌ?",
    host: "neutral",
    pillL: { tag: "VAI TRÒ", formula: "CƠ THỂ VẬT LÝ", desc: "Không có = không tồn tại" }
  },
  {
    id: "line-7",
    text: "<span class='kw'>CPU</span> = BỘ NÃO MÁY TÍNH",
    eyebrow: "VÍ DỤ HARDWARE",
    host: "point_left",
    example: ["ex-hw-cpu"],
    pillL: { tag: "LINH KIỆN", formula: "CPU / PROCESSOR", desc: "Bộ xử lý trung tâm" },
    highlight: "left"
  },
  {
    id: "line-8",
    text: "<span class='kw'>RAM</span> = BỘ NHỚ TẠM THỜI",
    eyebrow: "VÍ DỤ HARDWARE",
    host: "point_left",
    example: ["ex-hw-ram"],
    pillL: { tag: "LINH KIỆN", formula: "RAM / MEMORY", desc: "Bộ nhớ tạm đa nhiệm" },
    highlight: "left"
  },
  {
    id: "line-9",
    text: "<span class='kw'>SSD</span> = LƯU TRỮ LÂU DÀI",
    eyebrow: "VÍ DỤ HARDWARE",
    host: "point_left",
    example: ["ex-hw-ssd"],
    pillL: { tag: "LINH KIỆN", formula: "SSD / STORAGE", desc: "Lưu ảnh, video, dữ liệu" },
    highlight: "left"
  },
  {
    id: "line-10",
    text: "<span class='kw'>GPU</span> = XỬ LÝ HÌNH ẢNH",
    eyebrow: "VÍ DỤ HARDWARE",
    host: "point_left",
    example: ["ex-hw-gpu"],
    pillL: { tag: "LINH KIỆN", formula: "GPU GRAPHICS", desc: "Xử lý ảnh, video & game" },
    highlight: "left"
  },
  {
    id: "line-11",
    text: "<span class='kw'>MÀN HÌNH</span>, PHÍM &amp; CHUỘT",
    eyebrow: "VÍ DỤ HARDWARE",
    host: "point_left",
    example: ["ex-hw-monitor", "ex-hw-keyboard"],
    pillL: { tag: "NGOẠI VI", formula: "GIAO TIẾP VỚI MÁY", desc: "Nhập xuất dữ liệu" },
    highlight: "left"
  },
  {
    id: "line-12",
    text: "CỨNG, THẬT &amp; <span class='kw'>CÓ KHỐI LƯỢNG</span>",
    eyebrow: "ĐẶC ĐIỂM HARDWARE",
    host: "neutral",
    pillL: { tag: "BẢN CHẤT", formula: "VẬT LÝ HỮU HÌNH", desc: "Cứng, nặng, đo đếm được" }
  },
  {
    id: "line-13",
    text: "SOFTWARE = <span class='kw'>PHẦN MỀM</span>",
    eyebrow: "SOFTWARE LÀ GÌ?",
    host: "point_right",
    pillR: { tag: "VÔ HÌNH", formula: "KHÔNG THỂ CHẠM", desc: "Không có hình thể vật lý" },
    highlight: "right"
  },
  {
    id: "line-14",
    text: "CÂU LỆNH + <span class='kw'>CHƯƠNG TRÌNH</span>",
    eyebrow: "SOFTWARE LÀ GÌ?",
    host: "neutral",
    pillR: { tag: "CẤU THÀNH", formula: "MÃ CODE &amp; DỮ LIỆU", desc: "Thuật toán xử lý" }
  },
  {
    id: "line-15",
    text: "SOFTWARE = <span class='kw'>LINH HỒN</span>",
    eyebrow: "SOFTWARE LÀ GÌ?",
    host: "point_right",
    pillR: { tag: "VAI TRÒ", formula: "LINH HỒN &amp; SUY NGHĨ", desc: "Tư duy điều khiển" },
    highlight: "right"
  },
  {
    id: "line-16",
    text: "<span class='kw'>WINDOWS</span> = HỆ ĐIỀU HÀNH",
    eyebrow: "VÍ DỤ SOFTWARE",
    host: "point_right",
    example: ["ex-sw-windows"],
    pillR: { tag: "NỀN TẢNG", formula: "OPERATING SYSTEM", desc: "Quản lý toàn bộ máy" },
    highlight: "right"
  },
  {
    id: "line-17",
    text: "<span class='kw'>CHROME</span> = LƯỚT WEB &amp; TRA CỨU",
    eyebrow: "VÍ DỤ SOFTWARE",
    host: "point_right",
    example: ["ex-sw-chrome"],
    pillR: { tag: "ỨNG DỤNG", formula: "WEB BROWSER", desc: "Lướt web, xem video" },
    highlight: "right"
  },
  {
    id: "line-18",
    text: "<span class='kw'>WORD</span> = SOẠN THẢO VĂN BẢN",
    eyebrow: "VÍ DỤ SOFTWARE",
    host: "point_right",
    example: ["ex-sw-word"],
    pillR: { tag: "ỨNG DỤNG", formula: "VĂN PHÒNG", desc: "Soạn thảo, viết báo cáo" },
    highlight: "right"
  },
  {
    id: "line-19",
    text: "<span class='kw'>PHOTOSHOP</span> = ĐỒ HỌA &amp; ẢNH",
    eyebrow: "VÍ DỤ SOFTWARE",
    host: "point_right",
    example: ["ex-sw-photoshop"],
    pillR: { tag: "ỨNG DỤNG", formula: "GRAPHIC DESIGN", desc: "Chỉnh sửa ảnh chuyên nghiệp" },
    highlight: "right"
  },
  {
    id: "line-20",
    text: "<span class='kw'>GAME</span> CŨNG LÀ SOFTWARE",
    eyebrow: "VÍ DỤ SOFTWARE",
    host: "point_right",
    example: ["ex-sw-game"],
    pillR: { tag: "GIẢI TRÍ", formula: "VIDEO GAMES", desc: "Liên Minh, Esports..." },
    highlight: "right"
  },
  {
    id: "line-21",
    text: "ZALO, SPOTIFY, <span class='kw'>CHATGPT</span>",
    eyebrow: "VÍ DỤ SOFTWARE",
    host: "point_right",
    example: ["ex-sw-zalo", "ex-sw-spotify"],
    pillR: { tag: "ỨNG DỤNG", formula: "TIỆN ÍCH HẰNG NGÀY", desc: "Chat, nghe nhạc, AI" },
    highlight: "right"
  },
  {
    id: "line-22",
    text: "MỀM, VÔ HÌNH, <span class='kw'>ĐIỀU KHIỂN TẤT CẢ</span>",
    eyebrow: "ĐẶC ĐIỂM SOFTWARE",
    host: "neutral",
    pillR: { tag: "BẢN CHẤT", formula: "VÔ HÌNH ĐIỀU KHIỂN", desc: "Chỉ huy hoạt động máy" }
  },
  {
    id: "line-23",
    text: "MỐI QUAN HỆ <span class='kw'>THẾ NÀO?</span>",
    eyebrow: "TƯƠNG TÁC",
    host: "shrug"
  },
  {
    id: "line-24",
    text: "HW KHÔNG CHẠY <span class='kw'>NẾU THIẾU SW</span>",
    eyebrow: "TƯƠNG TÁC",
    host: "point_left",
    pillL: { tag: "PHỤ THUỘC", formula: "CẦN SOFTWARE", desc: "Không lệnh thì đứng im" },
    highlight: "left"
  },
  {
    id: "line-25",
    text: "CPU MẠNH MẤY <span class='kw'>CŨNG VÔ DỤNG</span>",
    eyebrow: "TƯƠNG TÁC",
    host: "point_left",
    pillL: { tag: "THỰC TẾ", formula: "CẦN HỆ ĐIỀU HÀNH", desc: "CPU không OS = khối kim loại" },
    highlight: "left"
  },
  {
    id: "line-26",
    text: "SW KHÔNG TỒN TẠI <span class='kw'>NẾU THIẾU HW</span>",
    eyebrow: "TƯƠNG TÁC",
    host: "point_right",
    pillR: { tag: "PHỤ THUỘC", formula: "CẦN HARDWARE", desc: "Cần chỗ để chạy" },
    highlight: "right"
  },
  {
    id: "line-27",
    text: "PHOTOSHOP <span class='kw'>KHÔNG CÀI LÊN GIẤY</span>",
    eyebrow: "TƯƠNG TÁC",
    host: "point_right",
    pillR: { tag: "THỰC TẾ", formula: "CẦN PHẦN CỨNG CHỨA", desc: "Không thể chạy trên giấy" },
    highlight: "right"
  },
  {
    id: "line-28",
    text: "NHƯ <span class='kw'>XE VÀ XĂNG</span>, BÚT VÀ MỰC",
    eyebrow: "CỘNG SINH",
    host: "neutral"
  },
  {
    id: "line-29",
    text: "HW CÀNG MẠNH → <span class='kw'>SW CÀNG MƯỢT</span>",
    eyebrow: "HIỆU NĂNG",
    host: "point_left",
    pillL: { tag: "SỨC MẠNH", formula: "CẤU HÌNH CAO", desc: "Giúp ứng dụng chạy mượt" },
    highlight: "left"
  },
  {
    id: "line-30",
    text: "SW TỐI ƯU → <span class='kw'>HW HẾT SỨC MẠNH</span>",
    eyebrow: "HIỆU NĂNG",
    host: "point_right",
    pillR: { tag: "TỐI ƯU", formula: "CODE TỐT", desc: "Khai thác tối đa phần cứng" },
    highlight: "right"
  },
  {
    id: "line-31",
    text: "TƯỞNG TƯỢNG BẠN <span class='kw'>MỞ MỘT GAME</span>",
    eyebrow: "VÍ DỤ THỰC TẾ",
    host: "neutral",
    example: ["ex-sw-game"]
  },
  {
    id: "line-32",
    text: "BẤM PLAY → <span class='kw'>HARDWARE CHẠY</span>",
    eyebrow: "VÍ DỤ THỰC TẾ",
    host: "point_down",
    example: ["ex-hw-cpu", "ex-hw-gpu"]
  },
  {
    id: "line-33",
    text: "<span class='kw'>CPU + GPU + RAM + SSD</span>",
    eyebrow: "PHỐI HỢP PHẦN CỨNG",
    host: "point_down",
    example: ["ex-hw-cpu", "ex-hw-gpu", "ex-hw-ram", "ex-hw-ssd"]
  },
  {
    id: "line-34",
    text: "GAME = <span class='kw'>SOFTWARE RA LỆNH</span>",
    eyebrow: "CHỈ HUY",
    host: "point_right",
    example: ["ex-sw-game"],
    highlight: "right"
  },
  {
    id: "line-35",
    text: "HW = CHÂN TAY | SW = <span class='kw'>BỘ NÃO</span>",
    eyebrow: "VÍ VON",
    host: "neutral",
    pillL: { tag: "HÀNH ĐỘNG", formula: "CHÂN TAY", desc: "Thực thi công việc" },
    pillR: { tag: "QUYẾT ĐỊNH", formula: "BỘ NÃO", desc: "Chỉ đạo chiến lược" }
  },
  {
    id: "line-36",
    text: "THIẾU 1 TRONG 2 = <span class='kw'>SỤP ĐỔ</span>",
    eyebrow: "KẾT LUẬN",
    host: "shrug"
  },
  {
    id: "line-37",
    text: "HW = THỨ BẠN <span class='kw'>NÉM VÀO TƯỜNG</span>",
    eyebrow: "MẸO PHÂN BIỆT NHANH",
    host: "point_left",
    pillL: { tag: "VẬT CHẤT", formula: "NÉM VÀO TƯỜNG", desc: "Có thể vỡ tan tành!" },
    highlight: "left"
  },
  {
    id: "line-38",
    text: "SW = <span class='kw'>DỮ LIỆU &amp; DÒNG LỆNH</span>",
    eyebrow: "MẸO PHÂN BIỆT NHANH",
    host: "point_right",
    pillR: { tag: "VÔ HÌNH", formula: "KHÔNG THỂ NÉM", desc: "Chỉ là bit 0 và 1" },
    highlight: "right"
  },
  {
    id: "line-39",
    text: "HW = <span class='kw'>MUA MỚI</span> | SW = <span class='kw'>CÀI LẠI</span>",
    eyebrow: "KHI CÓ SỰ CỐ",
    host: "neutral",
    pillL: { tag: "HỎNG HÓC", formula: "MUA MỚI / THAY THẾ", desc: "Tốn chi phí phần cứng" },
    pillR: { tag: "SỰ CỐ", formula: "CÀI LẠI / UPDATE", desc: "Fix bug, cập nhật bản vá" }
  },
  {
    id: "line-40",
    text: "HW = <span class='kw'>TUỔI THỌ</span> | SW = <span class='kw'>PHIÊN BẢN</span>",
    eyebrow: "THỜI GIAN",
    host: "neutral",
    pillL: { tag: "CHU KỲ", formula: "TUỔI THỌ VẬT LÝ", desc: "Hao mòn theo thời gian" },
    pillR: { tag: "CHU KỲ", formula: "PHIÊN BẢN (VERSION)", desc: "V1.0, V2.0, Nâng cấp" }
  },
  {
    id: "line-41",
    text: "HARDWARE = <span class='kw'>CÁI BẠN CHẠM ĐƯỢC</span>",
    eyebrow: "TỔNG KẾT",
    host: "point_left",
    pillL: { tag: "TÓM TẮT", formula: "CHẠM ĐƯỢC", desc: "Thế giới vật lý" },
    highlight: "left"
  },
  {
    id: "line-42",
    text: "SOFTWARE = <span class='kw'>KHÔNG THỂ CHẠM VÀO</span>",
    eyebrow: "TỔNG KẾT",
    host: "point_right",
    pillR: { tag: "TÓM TẮT", formula: "DÙNG ĐƯỢC", desc: "Thế giới kỹ thuật số" },
    highlight: "right"
  },
  {
    id: "line-43",
    text: "CẢ HAI ĐỀU <span class='kw'>KHÔNG THỂ THIẾU</span>",
    eyebrow: "TỔNG KẾT",
    host: "neutral"
  },
  {
    id: "line-44",
    text: "NỀN TẢNG CỦA <span class='kw'>CÔNG NGHỆ</span>",
    eyebrow: "TỔNG KẾT",
    host: "neutral"
  },
  {
    id: "line-45",
    text: "<span class='kw'>HẸN GẶP LẠI</span> Ở VIDEO TIẾP THEO!",
    eyebrow: "HẸN GẶP LẠI",
    host: "nod"
  }
];

export { SCENARIO };
