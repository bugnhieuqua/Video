# VIDEO: HARDWARE vs SOFTWARE (MÁY TÍNH)

## TỔNG QUAN
Video so sánh Hardware vs Software của máy tính, dùng template auto-compare-video (layout 3-zone).
Độ dài ~3 phút. Giữ layout 3-zone.
Nhân vật host: **(sẽ yêu cầu sau)**. Giọng đọc: NAM hoặc NỮ.

## NHÂN VẬT HOST
*(Chờ yêu cầu — placeholder 6 tư thế)*
Nhân vật lấy từ thư mục: di-lac-vs-di-nham-duong/assets/vo/(các hình ảnh quby)

## LAYOUT
- Zone trên: 2 khung 400×680, VS badge giữa
  - Trái: HARDWARE (nền #FFFFFF, chữ #1F1F1F)
  - Phải: SOFTWARE (nền #FFFFFF, chữ #1F1F1F)
- Zone giữa: caption — NỀN VÀNG NHẠT #FFF6C9
- Zone dưới: host

## MÀU SẮC
- Nền tổng thể: #FFE4EC (hồng nhạt)
- Khung TRÁI (Hardware): #FFFFFF, chữ #1F1F1F, viền #FFB6C9
- Khung PHẢI (Software): #FFFFFF, chữ #1F1F1F, viền #FFB6C9
- Khung GIỮA (caption): #FFF6C9 (vàng nhạt), chữ #1A1A1A
- Text nhấn: #FF5C8A
- VS badge: giữ nguyên theo template
- Bóng đổ khung: rgba(0,0,0,0.15)

## TTS
- Provider: Edge TTS
- Voice: vi-VN-NamMinhNeural (NAM) hoặc vi-VN-HoaiMyNeural (NỮ)

## ẢNH CẦN CHUẨN BỊ

### Khung trái (HARDWARE)
- `card_left_hardware.png` — icon bo mạch chủ / CPU / RAM trên nền trắng #FFFFFF, 400×680

### Khung phải (SOFTWARE)
- `card_right_software.png` — icon cửa sổ app / code / đĩa CD trên nền trắng #FFFFFF, 400×680

### Ảnh ví dụ (AI tạo, mỗi ví dụ 1 ảnh riêng)

**Hardware:**
- `ex_hw_cpu.png` — CPU chip cận cảnh
- `ex_hw_ram.png` — thanh RAM
- `ex_hw_ssd.png` — ổ cứng SSD
- `ex_hw_gpu.png` — card đồ họa
- `ex_hw_monitor.png` — màn hình máy tính
- `ex_hw_keyboard.png` — bàn phím + chuột
- `ex_hw_mainboard.png` — bo mạch chủ

**Software:**
- `ex_sw_windows.png` — màn hình desktop Windows
- `ex_sw_chrome.png` — trình duyệt Chrome
- `ex_sw_word.png` — Microsoft Word
- `ex_sw_photoshop.png` — Photoshop
- `ex_sw_game.png` — game (VD: Liên Minh)
- `ex_sw_zalo.png` — ứng dụng Zalo
- `ex_sw_spotify.png` — Spotify
- `ex_sw_driver.png` — driver máy in

**Prompt mẫu tạo ảnh ví dụ:**
```
[Chủ thể], flat vector illustration, thick clean outlines,
pastel palette (pink #FFE4EC background, white card),
transparent or white background, centered, high resolution,
consistent style with previous assets
```

---

## KỊCH BẢN

### PHẦN 1: MỞ ĐẦU

**Dòng 1**
- Lời thoại: "Đây là Hardware."
- Caption: "ĐÂY LÀ HARDWARE"
- Host: point_left
- Visual: Khung trái sáng lên

**Dòng 2**
- Lời thoại: "Đây là Software."
- Caption: "ĐÂY LÀ SOFTWARE"
- Host: point_right
- Visual: Khung phải sáng lên

**Dòng 3**
- Lời thoại: "Hai thứ này tạo nên mọi chiếc máy tính trên thế giới."
- Caption: "HAI THỨ TẠO NÊN MÁY TÍNH"
- Host: neutral

**Dòng 4**
- Lời thoại: "Nhưng chúng khác nhau hoàn toàn. Cùng tìm hiểu nhé."
- Caption: "KHÁC NHAU HOÀN TOÀN"
- Host: shrug

---

### PHẦN 2: HARDWARE LÀ GÌ?

**Dòng 5**
- Lời thoại: "Hardware là phần cứng. Là tất cả những gì bạn có thể chạm, cầm, nhìn thấy."
- Caption: "HARDWARE = PHẦN CỨNG"
- Host: point_left

**Dòng 6**
- Lời thoại: "Nó là cơ thể vật lý của máy tính. Không có hardware, máy tính không tồn tại."
- Caption: "CƠ THỂ VẬT LÝ CỦA MÁY TÍNH"
- Host: neutral

**Dòng 7**
- Lời thoại: "Ví dụ đầu tiên: CPU. Bộ xử lý trung tâm. Đây là bộ não của máy tính."
- Caption: "CPU = BỘ NÃO"
- Host: point_left
- Visual: hiện `ex_hw_cpu.png`

**Dòng 8**
- Lời thoại: "RAM. Bộ nhớ tạm thời. Giúp máy chạy nhanh, mở nhiều app cùng lúc."
- Caption: "RAM = BỘ NHỚ TẠM"
- Host: point_left
- Visual: hiện `ex_hw_ram.png`

**Dòng 9**
- Lời thoại: "Ổ cứng SSD. Nơi lưu trữ dữ liệu lâu dài. Ảnh, video, tài liệu đều ở đây."
- Caption: "SSD = LƯU TRỮ LÂU DÀI"
- Host: point_left
- Visual: hiện `ex_hw_ssd.png`

**Dòng 10**
- Lời thoại: "Card đồ họa GPU. Xử lý hình ảnh, video, và game."
- Caption: "GPU = XỬ LÝ HÌNH ẢNH"
- Host: point_left
- Visual: hiện `ex_hw_gpu.png`

**Dòng 11**
- Lời thoại: "Màn hình, bàn phím, chuột. Là cách bạn giao tiếp với máy."
- Caption: "MÀN HÌNH, PHÍM, CHUỘT"
- Host: point_left
- Visual: hiện `ex_hw_monitor.png` và `ex_hw_keyboard.png`

**Dòng 12**
- Lời thoại: "Tất cả đều là hardware. Cứng, thật, và có khối lượng."
- Caption: "CỨNG, THẬT, CÓ KHỐI LƯỢNG"
- Host: neutral

---

### PHẦN 3: SOFTWARE LÀ GÌ?

**Dòng 13**
- Lời thoại: "Software là phần mềm. Là những thứ bạn không thể chạm vào."
- Caption: "SOFTWARE = PHẦN MỀM"
- Host: point_right

**Dòng 14**
- Lời thoại: "Nó là tập hợp các câu lệnh, chương trình, và dữ liệu."
- Caption: "CÂU LỆNH + CHƯƠNG TRÌNH + DỮ LIỆU"
- Host: neutral

**Dòng 15**
- Lời thoại: "Nếu hardware là cơ thể, thì software là linh hồn, là suy nghĩ."
- Caption: "SOFTWARE = LINH HỒN"
- Host: point_right

**Dòng 16**
- Lời thoại: "Ví dụ đầu tiên: hệ điều hành Windows. Quản lý toàn bộ máy tính."
- Caption: "WINDOWS = HỆ ĐIỀU HÀNH"
- Host: point_right
- Visual: hiện `ex_sw_windows.png`

**Dòng 17**
- Lời thoại: "Trình duyệt Chrome. Dùng để lướt web, xem YouTube, tra Google."
- Caption: "CHROME = LƯỚT WEB"
- Host: point_right
- Visual: hiện `ex_sw_chrome.png`

**Dòng 18**
- Lời thoại: "Microsoft Word. Soạn thảo văn bản, làm báo cáo, viết luận."
- Caption: "WORD = SOẠN THẢO"
- Host: point_right
- Visual: hiện `ex_sw_word.png`

**Dòng 19**
- Lời thoại: "Photoshop. Chỉnh sửa ảnh, thiết kế đồ họa."
- Caption: "PHOTOSHOP = CHỈNH ẢNH"
- Host: point_right
- Visual: hiện `ex_sw_photoshop.png`

**Dòng 20**
- Lời thoại: "Và cả game nữa. Game cũng là software. Ví dụ Liên Minh Huyền Thoại."
- Caption: "GAME CŨNG LÀ SOFTWARE"
- Host: point_right
- Visual: hiện `ex_sw_game.png`

**Dòng 21**
- Lời thoại: "Zalo, Spotify, ChatGPT. Tất cả đều là software."
- Caption: "ZALO, SPOTIFY, CHATGPT"
- Host: point_right
- Visual: hiện `ex_sw_zalo.png`, `ex_sw_spotify.png`

**Dòng 22**
- Lời thoại: "Mềm, vô hình, nhưng điều khiển mọi thứ."
- Caption: "MỀM, VÔ HÌNH, ĐIỀU KHIỂN MỌI THỨ"
- Host: neutral

---

### PHẦN 4: MỐI QUAN HỆ

**Dòng 23**
- Lời thoại: "Vậy hardware và software có mối quan hệ thế nào?"
- Caption: "MỐI QUAN HỆ?"
- Host: shrug

**Dòng 24**
- Lời thoại: "Hardware không chạy được nếu không có software."
- Caption: "HW KHÔNG CHẠY NẾU KHÔNG CÓ SW"
- Host: point_left

**Dòng 25**
- Lời thoại: "Một CPU mạnh đến đâu cũng vô dụng nếu không có hệ điều hành."
- Caption: "CPU MẠNH CŨNG VÔ DỤNG"
- Host: point_left

**Dòng 26**
- Lời thoại: "Ngược lại, software không tồn tại được nếu không có hardware."
- Caption: "SW KHÔNG TỒN TẠI NẾU KHÔNG CÓ HW"
- Host: point_right

**Dòng 27**
- Lời thoại: "Bạn không thể cài Photoshop lên một tờ giấy trắng."
- Caption: "PHOTOSHOP KHÔNG CÀI LÊN GIẤY"
- Host: point_right

**Dòng 28**
- Lời thoại: "Hai thứ phải đi cùng nhau. Như xe và xăng. Như bút và mực."
- Caption: "NHƯ XE VÀ XĂNG"
- Host: neutral

**Dòng 29**
- Lời thoại: "Hardware càng mạnh, software càng chạy mượt."
- Caption: "HW MẠNH → SW MƯỢT"
- Host: point_left

**Dòng 30**
- Lời thoại: "Software càng tối ưu, hardware càng phát huy hết sức mạnh."
- Caption: "SW TỐI ƯU → HW MẠNH HƠN"
- Host: point_right

---

### PHẦN 5: VÍ DỤ MINH HỌA THỰC TẾ

**Dòng 31**
- Lời thoại: "Hãy tưởng tượng bạn mở một game. Điện thoại hay máy tính."
- Caption: "VÍ DỤ: MỞ GAME"
- Host: neutral
- Visual: hiện `ex_sw_game.png`

**Dòng 32**
- Lời thoại: "Khi bạn bấm nút Play, hardware bắt đầu hoạt động."
- Caption: "BẤM PLAY → HW CHẠY"
- Host: point_down
- Visual: hiện `ex_hw_cpu.png` và `ex_hw_gpu.png`

**Dòng 33**
- Lời thoại: "CPU xử lý logic. GPU vẽ hình. RAM lưu tạm. SSD đọc dữ liệu."
- Caption: "CPU + GPU + RAM + SSD"
- Host: point_down
- Visual: hiện 4 ảnh cùng lúc

**Dòng 34**
- Lời thoại: "Còn software chính là game. Nó ra lệnh cho hardware làm gì."
- Caption: "GAME = SOFTWARE ĐIỀU KHIỂN"
- Host: point_right

**Dòng 35**
- Lời thoại: "Hardware là chân tay. Software là bộ não ra lệnh."
- Caption: "HW = CHÂN TAY | SW = BỘ NÃO"
- Host: neutral

**Dòng 36**
- Lời thoại: "Thiếu một trong hai, mọi thứ sụp đổ."
- Caption: "THIẾU 1 = SỤP ĐỔ"
- Host: shrug

---

### PHẦN 6: PHÂN BIỆT NHANH

**Dòng 37**
- Lời thoại: "Cách phân biệt nhanh nhất: hardware là thứ bạn có thể ném vào tường."
- Caption: "HW = NÉM ĐƯỢC VÀO TƯỜNG"
- Host: point_left

**Dòng 38**
- Lời thoại: "Software thì không. Nó chỉ là dữ liệu, tín hiệu, và dòng lệnh."
- Caption: "SW = DỮ LIỆU + TÍN HIỆU"
- Host: point_right

**Dòng 39**
- Lời thoại: "Hardware hỏng thì phải mua mới. Software lỗi thì cài lại."
- Caption: "HW HỎNG = MUA MỚI | SW LỖI = CÀI LẠI"
- Host: neutral

**Dòng 40**
- Lời thoại: "Hardware có tuổi thọ. Software có phiên bản."
- Caption: "HW CÓ TUỔI THỌ | SW CÓ PHIÊN BẢN"
- Host: neutral

---

### PHẦN 7: TÓM TẮT & KẾT

**Dòng 41**
- Lời thoại: "Tóm lại: Hardware là phần cứng — cái bạn chạm được."
- Caption: "HARDWARE = CHẠM ĐƯỢC"
- Host: point_left

**Dòng 42**
- Lời thoại: "Software là phần mềm — cái bạn dùng được nhưng không chạm được."
- Caption: "SOFTWARE = KHÔNG CHẠM ĐƯỢC"
- Host: point_right

**Dòng 43**
- Lời thoại: "Cả hai đều không thể thiếu trong bất kỳ chiếc máy tính nào."
- Caption: "CẢ HAI ĐỀU KHÔNG THỂ THIẾU"
- Host: neutral

**Dòng 44**
- Lời thoại: "Hiểu được hai thứ này, bạn đã hiểu được nền tảng của công nghệ."
- Caption: "NỀN TẢNG CỦA CÔNG NGHỆ"
- Host: neutral

**Dòng 45**
- Lời thoại: "Hẹn gặp lại ở video tiếp theo."
- Caption: "HẸN GẶP LẠI"
- Host: nod

---

## GHI CHÚ KỸ THUẬT

1. Nền #FFE4EC thay cho `--bg` mặc định.
2. Khung trái & phải #FFFFFF, viền #FFB6C9, radius 24px, shadow `rgba(0,0,0,0.15)`.
3. Khung giữa (caption zone) nền #FFF6C9 (vàng nhạt), chữ #1A1A1A.
4. Font **Be Vietnam Pro** theo template gốc (Bold cho tiêu đề, Medium cho caption).
5. Ảnh host PNG nền trong suốt, ≥1024×1024 (chờ yêu cầu nhân vật).
6. Giọng đọc: **vi-VN-NamMinhNeural** (NAM) hoặc **vi-VN-HoaiMyNeural** (NỮ).
7. Tổng thời lượng ~3 phút. Mỗi dòng ~3.5–4s.
8. Animation:
   - Slide-in khung trắng từ 2 bên khi bắt đầu
   - Pop-up khối vàng khi caption thay đổi
   - Typewriter cho caption ở các dòng kết luận (Dòng 41–44)
   - Fade out 1.5s ở dòng cuối
9. Ảnh ví dụ (`ex_hw_*`, `ex_sw_*`) hiện ở **zone giữa** thay cho caption khi tới dòng tương ứng — hiệu ứng scale-in + fade.
10. Audio:
    - `bgm_light.mp3` chạy xuyên suốt, duck -6 dB khi VO nói
    - `whoosh.mp3` khi khung trượt vào
    - `pop.mp3` mỗi khi caption/ảnh mới xuất hiện
    - `tick.mp3` khi typewriter
    - `tap.mp3` ở dòng kết
11. Master audio: peak -1 dB, loudness -14 LUFS, AAC 192kbps, 44.1kHz, stereo.
12. Xuất video: 1080×1920 (9:16), 30fps, MP4 H.264.

---

## CẤU TRÚC THƯ MỤC GỢI Ý

```
auto-compare-video/
├── assets/
│   ├── host/
│   │   ├── host_neutral.png
│   │   ├── host_point_left.png
│   │   ├── host_point_right.png
│   │   ├── host_point_down.png
│   │   ├── host_shrug.png
│   │   └── host_nod.png
│   ├── cards/
│   │   ├── card_left_hardware.png
│   │   └── card_right_software.png
│   ├── examples/
│   │   ├── hardware/
│   │   │   ├── ex_hw_cpu.png
│   │   │   ├── ex_hw_ram.png
│   │   │   ├── ex_hw_ssd.png
│   │   │   ├── ex_hw_gpu.png
│   │   │   ├── ex_hw_monitor.png
│   │   │   ├── ex_hw_keyboard.png
│   │   │   └── ex_hw_mainboard.png
│   │   └── software/
│   │       ├── ex_sw_windows.png
│   │       ├── ex_sw_chrome.png
│   │       ├── ex_sw_word.png
│   │       ├── ex_sw_photoshop.png
│   │       ├── ex_sw_game.png
│   │       ├── ex_sw_zalo.png
│   │       ├── ex_sw_spotify.png
│   │       └── ex_sw_driver.png
│   ├── audio/
│   │   ├── voiceover/
│   │   │   └── vo_lines/ (45 file vo_01.mp3 → vo_45.mp3)
│   │   ├── bgm/bgm_light.mp3
│   │   └── sfx/{whoosh,pop,tick,tap}.mp3
│   └── fonts/
│       ├── BeVietnamPro-Bold.ttf
│       └── BeVietnamPro-Medium.ttf
├── scripts/
│   ├── scene.tsx
│   └── audio_mixer.ts
├── config/
│   ├── theme.ts
│   ├── timeline.ts
│   └── audio.ts
├── render/
│   └── output.mp4
└── README.md
```

---

## CHECKLIST TRƯỚC KHI RENDER

### Visual
- [ ] Ảnh host 6 tư thế (nền trong suốt, ≥1024×1024)
- [ ] `card_left_hardware.png` + `card_right_software.png` (400×680)
- [ ] 15 ảnh ví dụ `ex_hw_*` + `ex_sw_*` đồng bộ style
- [ ] Bảng màu khớp `theme.ts`
- [ ] Text tiếng Việt hiển thị đúng dấu

### Audio
- [ ] 45 file voiceover đã gen (hoặc gộp 1 file full)
- [ ] VO sync với animation ±0.1s
- [ ] BGM duck đúng khi VO nói
- [ ] SFX không lấn VO
- [ ] Master peak ≤ -1 dB, -14 LUFS

### Render
- [ ] Preview 9:16 ok
- [ ] Export MP4 + GIF preview
- [ ] Nghe lại full video 1 lần