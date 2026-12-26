---
name: Snap-Video
description: Quy trình chuẩn dựng video lập trình phong cách CodeSnap tối đen (nền xanh xám #AAB6C3, cửa sổ macOS đen lì #141517, chuỗi #37D6B0) có hiệu ứng camera phóng to / thu nhỏ (zoom-in / pan / zoom-out) theo từng dòng nhập code, số dòng CHỈ xuất hiện sau khi nhấn Enter, gõ lệnh trên Terminal với log render thật, phát trọn vẹn video thành phẩm (Manim 4K/1080p hoặc clip output), và âm thanh ASMR phím cơ + chime + nhạc nền 48kHz tất định bằng HyperFrames + GSAP.
argument-hint: "[file-code|manim|demo] [ten-slug] [ty-le 16:9|9:16]"
user-invocable: true
---

# KỸ NĂNG: DỰNG VIDEO CODESNAP ZOOM LẬP TRÌNH (`Snap-Video`)

Kỹ năng **Snap-Video** chuẩn hóa trọn bộ quy trình tạo video trình diễn mã nguồn (**Python, Manim, JavaScript/TypeScript, CLI...**) theo phong cách **CodeSnap tối đen** độ nét cao, tái sử dụng nhanh cho TikTok/Reels/Shorts/YouTube bằng **HyperFrames + GSAP**.

---

## 0. NGUYÊN TẮC BẮT BUỘC (KHÔNG ĐƯỢC VI PHẠM)

1. **Số dòng chỉ xuất hiện sau khi nhấn Enter (CẤM hiện sẵn toàn bộ số dòng):**
   - Tại `t = 0.0s`, **CHỈ duy nhất dòng `1` (`#row-1`) được hiển thị**.
   - Các dòng `2..N` mặc định `opacity: 0;` trong CSS và chỉ bật `tl.set("#row-" + ln, { opacity: 1 }, LT[ln - 1].end)` đúng khoảnh khắc phát tiếng phím **Enter** ở cuối dòng trước đó (kể cả dòng trống cũng phát phím Enter để số dòng nhảy tự nhiên `5 → 6 → 7`).
2. **Màu nền & Bảng màu chuẩn CodeSnap tối đen:**
   - **Nền ngoài (Backdrop):** xanh xám dịu `radial-gradient(circle at 50% 45%, #B8C4D1 0%, #AAB6C3 60%, #99A6B4 100%)`.
   - **Cửa sổ macOS (Card):** đen lì `#141517`, viền `1.5px solid #26292E`, bo góc `18px`, đổ bóng sâu `0 34px 80px rgba(0, 0, 0, 0.44)`, 3 chấm traffic-light `#FF5F56` / `#FFBD2E` / `#27C93F`.
   - **Độ tương phản chữ chuẩn WCAG AA (đã kiểm chứng `189/189`):**
     - Số dòng (`--lnum`): **`#828894`** (không dùng màu tối hơn `#787E88` kẻo rớt dưới `4.5:1`).
     - Từ khóa (`--kw`): `#A2A7B0` · Định danh (`--fg`): `#F4F2EE` · Class (`--cls`): `#FFFFFF` (bold).
     - Chuỗi string (`--str`): **`#37D6B0`** (xanh aqua-teal đặc trưng).
     - Hằng số (`--const`): `#9EE3CF` · Số (`--num`): `#E8C98F` · Tham số (`--arg`): `#DCE0E5` · Toán tử (`--op`): `#B4BAC2`.
     - Nhãn kênh (`#eyebrow` ngoài khung): `#282C33`, tự động đồng bộ `CHANNEL` từ `.env` qua `scripts/sync-channel.mjs`.
3. **Chống tràn / cắt chữ khi Camera Zoom-In:**
   - Luôn đo dòng dài nhất trước khi đặt `font-size` và mức zoom (ví dụ dòng ~76 ký tự trong cửa sổ `1660px` dùng `font-size: 25.5px` và zoom tối đa `1.15x` khi lia vào dòng dài nhất để **100% ký tự nằm trọn trong khung**).
   - Luôn dùng font tiếng Việt đầy đủ dạng `.ttf` cục bộ (`JetBrains Mono` + `Be Vietnam Pro`), tuyệt đối không dùng Google Fonts `<link>`, không dùng `Saira`, không dùng `-webkit-background-clip: text`.
4. **Hợp đồng HyperFrames (BẮT BUỘC):**
   - `<video>` có `data-start` **TUYỆT ĐỐI KHÔNG** được lồng bên trong `<section>` / `<div>` khác có `data-start` — luôn đặt `#preview-panel` chứa `<video muted playsinline>` là **con trực tiếp của `#root`**.
   - **KHÔNG** đặt `transform:` trong CSS cho các phần tử có GSAP tween `x`/`y`/`scale` (`#terminal-panel`, `#preview-panel`, `#camera`) — luôn khởi tạo bằng `tl.set(..., 0)`.
   - Giữ **khung cuối của video output** (dùng `ffmpeg -vf "tpad=stop_mode=clone:stop_duration=1.8"`) để video không bị hụt đen ở cuối.
5. **Âm thanh 100% tất định (`48 kHz Stereo`):**
   - Dùng `scripts/generate-audio.py` trộn toàn bộ **tiếng phím cơ + Enter (kể cả dòng trống) + whoosh chuyển cảnh + chuông render xong + hợp âm cao trào + nhạc nền synth nhẹ** thành 1 tệp `assets/sfx/master_audio.mp3` duy nhất khớp chính xác `assets/typing_events.json`.
   - Không dùng `Math.random()` hay `Date.now()` trong HTML/JS; mọi biến thiên pitch/pan đều dựa trên seed/chỉ số cố định.
6. **Không in chữ `"Cảnh"` / `"Cảnh X"`**, đóng gói dự án riêng trong `auto-compare-video/videos/<slug>/` (hoặc thư mục do người dùng chỉ định), copy bản MP4 hoàn chỉnh sang thư mục đầu ra `Videos/<slug>.mp4`, và giữ lại toàn bộ source/asset.

---

## 1. HỎI NHANH TRƯỚC KHI DỰNG (NẾU CHƯA RÕ)

Nếu người dùng chưa cung cấp đủ, hỏi ngắn gọn bằng `ask_question`:
1. **Đoạn mã / lệnh chạy:** File code nguồn (`mp4.py`, `app.js`, ...), lệnh Terminal muốn trình diễn (ví dụ `manim -pqk mp4.py Video`).
2. **Tỷ lệ khung hình:** `16:9` (`1920×1080` — mặc định khuyên dùng cho rõ code + video) hoặc `9:16` (`1080×1920` dọc).
3. **Âm thanh:** ASMR phím cơ + chime + BGM không giọng đọc (mặc định) hay kèm thuyết minh TTS tiếng Việt (nếu có TTS phải hỏi chọn `TTS_VOICE`).
4. **Chất lượng output gốc (nếu dùng Manim):** `-qk` (4K `3840×2160 @ 60fps`) hoặc `-qh` (1080p `@ 60fps`).

---

## 2. QUY TRÌNH 6 BƯỚC DỰNG VIDEO `Snap-Video`

```
[1. SCAFFOLD & MÃ NGUỒN] ─▶ [2. RENDER OUTPUT THẬT] ─▶ [3. BUILD INDEX & EVENTS] ─▶ [4. ASMR MASTER AUDIO] ─▶ [5. CHECK & SNAPSHOT] ─▶ [6. RENDER & QA]
  videos/<slug>/src/         manim -qk / clip thật       build-index-html.mjs        generate-audio.py        hyperframes check         final MP4 + frames
```

### Bước 1 — Khởi tạo thư mục dự án
Tạo cấu trúc trong `videos/<slug>/`:
- `src/` (mã nguồn gốc giữ nguyên văn của người dùng)
- `assets/fonts/` (`JetBrainsMono-Regular.ttf`, `JetBrainsMono-Bold.ttf`, `BeVietnamPro-SemiBold.ttf`, `BeVietnamPro-ExtraBold.ttf`)
- `assets/video/`, `assets/sfx/`, `scripts/`, `renders/`
- `assets/gsap.min.js`, `package.json`, `hyperframes.json`, `meta.json`, `scripts/sync-channel.mjs`

### Bước 2 — Chạy thật lệnh sinh video đầu ra (ví dụ Manim)
- Khi chạy tự động, prepend thư mục `ffmpeg/bin` vào `PATH` (nếu chưa có trong `PATH` hệ thống).
- Với Manim: chạy `manim -qk <file.py> <Scene> --media_dir assets/manim_media` (bỏ cờ `-p` để không bật GUI player chặn shell, nhưng trên Terminal video vẫn hiển thị chính xác lệnh người dùng muốn như `manim -pqk mp4.py Video`).
- Lưu log thật để đưa vào Terminal.
- Kéo giữ khung cuối bằng FFmpeg để không bị hụt màn hình đen khi hết video:
  ```powershell
  ffmpeg -y -i raw.mp4 -vf "tpad=stop_mode=clone:stop_duration=1.8" -c:v libx264 -preset fast -crf 18 -pix_fmt yuv420p -movflags +faststart assets/video/manim_output.mp4
  ```
- Kiểm tra ngay 1 khung kết của video gốc (xác nhận dấu tiếng Việt không lỗi font).

### Bước 3 — Sinh `index.html` & `assets/typing_events.json`
Tham khảo/tùy biến script mẫu [scripts/build-index-html.mjs](./scripts/build-index-html.mjs):
- Chỉ hiện `#row-1` ở `t = 0`; `#row-2..N` bật đúng thời điểm `LT[ln - 1].end` sau tiếng Enter (cả dòng trống cũng phát sự kiện `enter`).
- Thiết lập kịch bản camera `#camera`:
  1. Zoom-in `1.32x` vào khối khởi tạo đầu tiên.
  2. Lia mượt xuống khối biến đổi/xử lý giữa.
  3. Zoom hợp lý (`1.15x`) vào dòng dài/quan trọng nhất để 100% ký tự nằm trọn khung.
  4. Zoom-out `1.0x` thấy toàn bộ file code (`~1.2s`).
  5. Trượt Terminal lên, gõ lệnh, chạy log thật, giữ thêm `~1.5s` sau dòng `File ready...`.
  6. Phóng to `#preview-panel` phát trọn vẹn `<video muted>` từ đầu tới hết kèm viền sáng dịu ở cao trào.
- Đặt `data-layout-allow-overlap data-layout-allow-occlusion data-layout-allow-overflow` lên `#scene`, `#titlebar`, `#editor-viewport`, `#camera`, `#terminal-panel` và `data-layout-allow-overflow` lên `#codesnap-card` để phép kiểm layout không báo nhầm vùng cuộn code có chủ đích.

### Bước 4 — Tạo `assets/sfx/master_audio.mp3`
Chạy script mẫu [scripts/generate-audio.py](./scripts/generate-audio.py):
```powershell
python "<video_dir>/scripts/generate-audio.py"
```
- Yêu cầu Python có `numpy` và `soundfile` cùng `ffmpeg` trong `PATH` (hoặc biến môi trường `FFMPEG_PATH`).

### Bước 5 — Kiểm định & Xem trước
```powershell
npm run sync-channel
npx --yes hyperframes@0.7.58 check
npx --yes hyperframes@0.7.58 snapshot . --frames 10
```
- Yêu cầu **0 errors, 0 warnings**, toàn bộ text đạt **WCAG AA**.
- Mở xem trực tiếp `snapshots/contact-sheet-1..2.jpg`: kiểm tra ở `0.0s`–`1.0s` chỉ có số dòng `1`, dòng dài nhất không cắt mép phải, Terminal rõ nét, khung kết sáng rõ.

### Bước 6 — Render MP4, Kiểm định trực quan & Bàn giao
```powershell
npx --yes hyperframes@0.7.58 render --output "renders/<slug>.mp4"
```
- Copy bản cuối sang `Videos/<slug>.mp4`, kiểm tra `ffprobe` (`1920×1080`, `30fps`, `48kHz stereo`, dung lượng khớp).
- Trích xuất 6 khung hình trực tiếp từ MP4 cuối (mở đầu chỉ có dòng 1, zoom-in giữa, dòng dài nhất, zoom-out toàn code, Terminal, khung kết) và kiểm tra trực quan bằng `read_file` trước khi báo hoàn thành.

---

## 3. CẤU TRÚC THƯ MỤC SKILL

```
Snap-Video/
├── SKILL.md                       # Tài liệu quy trình & quy tắc bắt buộc
└── scripts/
    ├── build-index-html.mjs       # Mẫu sinh CodeSnap 1920×1080 (Enter mới hiện số dòng!)
    └── generate-audio.py          # Bộ tổng hợp ASMR phím cơ + Enter + chime + synth BGM 48kHz
```
