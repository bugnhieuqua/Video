---
name: Quby-Video
description: Quy trình chuẩn dựng video giáo dục / giới thiệu 1 chủ đề, 1 khung trắng, 1 nhân vật Quby chibi (không so sánh VS) chuẩn dọc 9:16 (1080×1920, 30fps) bằng HyperFrames + GSAP. Có sẵn đủ 9 ảnh tư thế Quby (bao gồm quby_right_long_stick gậy chỉ dài & quby_shrug), nền hồng pastel #FFE4EC, khung trắng #FFFFFF viền #FFB6C9, font tiếng Việt Be Vietnam Pro chống cắt dấu, voiceover VieNeu/Edge TTS và BGM Auto-Ducking.
argument-hint: "[kich-ban|chu-de] [ten-slug]"
user-invocable: true
---

# KỸ NĂNG: DỰNG VIDEO 1 KHUNG / 1 NHÂN VẬT QUBY (`Quby-Video`)

Kỹ năng **Quby-Video** chuẩn hóa trọn bộ quy trình dựng **video dọc 9:16 (`1080×1920 @ 30fps`) dạng 1 khung tập trung (KHÔNG so sánh, KHÔNG chữ VS)** với mascot **Quby chibi** đóng vai MC dẫn chuyện. Phù hợp cho video giới thiệu kiến thức ngắn, mẹo học tập, lời chúc 20/10, sinh nhật, hay bài giảng ngắn 30s–180s.

---

## 0. NGUYÊN TẮC BẮT BUỘC (KHÔNG ĐƯỢC VI PHẠM)

1. **Bố cục chuẩn 1 khung (`Video_1khung.md` + `Nen.md`):**
   - **Canvas:** `1080×1920`, nền hồng nhạt **`#FFE4EC`**.
   - **Khung nội dung chính (`#main-box`):** **DUY NHẤT 1 khung trắng `#FFFFFF`**, kích thước `900×1000px`, canh giữa ngang (`left: 90px`), `top: 190px–200px`, viền `2–3px solid #FFB6C9`, bo góc `32px`, đổ bóng mềm `0 8px 24px rgba(0,0,0,0.15)`. **Không chia 2 card, không logo VS.**
   - **Nhấn mạnh màu chữ:** Hồng đậm **`#FF5C8A` / `#ED4E7B`** cho từ khóa quan trọng, chữ chính `#1F1F1F`, chữ phụ `#6D6472`.
2. **Quy tắc đặt nhân vật Quby NGOÀI KHUNG:**
   - **Thân Quby luôn nằm hoàn toàn ngoài `#main-box`** ở góc phải-dưới (`bottom: 60px; right: 60px; z-index: 10`), tuyệt đối không gối đầu hay che chữ trong khung.
   - **Chế độ gậy chỉ dài (chuẩn `Video_1khung.md`):** Dùng `assets/host/quby_right_long_stick.png` (`1000×1150`) ở đúng kích thước tự nhiên → thân Quby nằm gọn bên dưới `#main-box`, **chỉ duy nhất đầu cây gậy gỗ** vươn chéo lên chạm vào mép/vùng trong khung trắng.
   - **Chế độ đổi đa tư thế (500×600):** Đặt `width: 460px; height: 552px` (`bottom: 60px; right: 60px`) → đỉnh đầu cách đáy khung trắng ~108px, chuyển pose mượt bằng `opacity` crossfade (`0.16s`).
3. **Typography tiếng Việt & Anti-Clipping:**
   - Bắt buộc dùng **`Be Vietnam Pro`** (file `.ttf` đầy đủ weights `400/500/700/800/900`) + **`JetBrains Mono`** (`700`) nhúng `@font-face` cục bộ trong `assets/fonts/`.
   - **CẤM** dùng font `Saira`, **CẤM** `<link>` Google Fonts, **CẤM** `-webkit-background-clip: text` kết hợp `-webkit-text-fill-color: transparent` (gây cắt dấu tầng cao `Ế`, `Ể`, `Ứ`, `Ớ`).
   - Đặt `line-height >= 1.35`, `padding-top: 18px–24px` cho tiêu đề in hoa tiếng Việt, không đặt `overflow: hidden` trực tiếp trên khối text.
4. **Hỏi chọn giọng đọc `TTS_VOICE` trước khi sinh âm thanh:**
   - Luôn liệt kê và hỏi người dùng chọn giọng (ví dụ: `Ngọc Huyền`, `Thục Đoan`, `Trúc Ly`, `Mai Anh`, `Thùy Dung`, `Hải Đăng`, `Thanh Bình` — hoặc sinh mẫu nghe thử nếu người dùng yêu cầu). Sau khi chốt mới cập nhật `auto-compare-video/.env` và chạy TTS.
5. **Đồng bộ thương hiệu `CHANNEL`, loại bỏ chữ `"Cảnh"`, bảo lưu tài nguyên:**
   - `#eyebrow` đọc từ biến `CHANNEL` trong `.env` qua `scripts/sync-channel.mjs` (gắn hook `predev`/`precheck`/`prerender`/`prepublish`).
   - Tuyệt đối không in chữ `"Cảnh"` / `"Cảnh 1"` (thay bằng `Mở đầu`, `Phần 1..N`, `Tổng kết`, huy hiệu nội dung).
   - Đóng gói gọn trong `auto-compare-video/videos/<slug>/`, copy bản MP4 hoàn chỉnh sang `Videos/<slug>.mp4`, và giữ lại toàn bộ source/audio/image.

---

## 1. BỘ 9 ẢNH QUBY ĐÃ ĐÓNG GÓI SẴN (`assets/host/`)

Khi dựng video mới, copy trực tiếp từ `<skill-dir>/assets/host/` sang `videos/<slug>/assets/host/`:

| File PNG | Kích thước | Công dụng / Tư thế |
|---|---:|---|
| `quby_neutral.png` | 500×600 | Đứng yên, mở đầu chào hỏi, chuyển ý trung tính |
| `quby_right_long_stick.png` | 1000×1150 | **Gậy chỉ dài chuẩn `Video_1khung.md`** (thân ngoài khung, gậy chạm khung) |
| `quby_point_long.png` | 1000×1150 | Biến thể dự phòng gậy dài |
| `quby_point_left.png` | 500×600 | Chỉ gậy sang trái |
| `quby_point_right.png` | 500×600 | Chỉ gậy sang phải |
| `quby_point_down.png` | 500×600 | Chỉ xuống nhấn mạnh lưu ý |
| `quby_nod.png` | 500×600 | Gật đầu khích lệ, câu kết cảm ơn |
| `quby_shrug.png` | 500×600 | Nhún vai tò mò / đặt câu hỏi gợi mở |
| `quby_holding_cake.png` | 431×578 | Ôm bánh kem (dành cho video sinh nhật / chúc mừng) |

---

## 2. QUY TRÌNH 6 BƯỚC TRIỂN KHAI

1. **Chốt kịch bản & tùy chọn (hỏi bằng `ask_question` nếu chưa rõ):**
   - Chủ đề, `slug` kebab-case, bảng kịch bản từng dòng (`Lời thoại | Chữ hiển thị trong Khung | Hình ảnh chèn | Tư thế Quby | SFX`).
   - Chế độ Quby: **1 ảnh gậy dài cố định (`quby_right_long_stick.png`)** hay **đổi nhiều tư thế 500×600**.
   - Giọng đọc `TTS_VOICE` (VieNeu cục bộ hoặc Edge TTS) & BGM (`scripts/generate-bgm-sfx.py` sinh nhạc mới auto-ducking hoặc tái sử dụng nhạc nhẹ có sẵn).
2. **Khởi tạo thư mục `videos/<slug>/`:**
   - Copy `assets/host/quby_*.png` từ `<skill-dir>/assets/host/`.
   - Đặt bộ font `.ttf` đầy đủ vào `assets/fonts/`, `gsap.min.js` vào `assets/`, `sync-channel.mjs` vào `scripts/`.
3. **Sinh Voiceover & đo thời lượng thật:**
   - Dùng `scripts/generate-vo.py` (tùy biến mảng `LINES` + đường dẫn `ffprobe` trong `PATH` hoặc `FFPROBE_PATH`) để xuất `assets/vo/line-01..NN.wav` và `durations.json`.
   - Công thức timing: `start[1] = 0.55`, cùng phần gap `0.32s`, chuyển phần gap `0.45s`, slide trước fade-out xong **trước khi** slide mới vào (`outAt = item.end + 0.05`, duration `0.18s`).
4. **Chuẩn bị ảnh minh họa (`assets/content/`) & âm thanh (`assets/sfx/`):**
   - Sơ đồ/biểu đồ: render HTML/SVG → PNG 2× DPI bằng headless Chrome/Edge kèm font `Be Vietnam Pro` cục bộ.
   - Tranh sinh hoạt / minh họa thực tế: tạo bằng `image-generator` (không chèn chữ trong ảnh).
   - Ảnh khoa học/giải phẫu: ưu tiên nguồn chuẩn y khoa thật từ Wikimedia Commons nếu người dùng muốn hình thật.
   - SFX/BGM: dùng `scripts/generate-bgm-sfx.py` để tạo SFX + BGM Auto-Ducking theo `timing.json` và fade-out 4 giây cuối.
5. **Dựng `index.html`, kiểm định & snapshot:**
   - `window.__timelines["main"] = gsap.timeline({ paused: true })`, mọi `<audio>` / `<video>` / `<section>` có timing mang `class="clip"`, `data-start`, `data-duration`, `data-track-index`.
   - Hiển thị ngay slide mở đầu ở `t = 0.0s` (không để màn hình trống đầu video).
   - Chạy `npm run sync-channel`, `npx --yes hyperframes@0.7.58 check`, `npx --yes hyperframes@0.7.58 snapshot . --frames 10` và kiểm tra trực quan contact sheet trước khi render.
6. **Render MP4, Kiểm tra chính tả trực quan & Bàn giao:**
   - Chạy `npx --yes hyperframes@0.7.58 render --output "renders/<slug>.mp4"`.
   - Trích xuất 4–6 khung hình trực tiếp từ MP4 cuối để xác nhận dấu tiếng Việt không bị cắt, Quby nằm ngoài khung, không có chữ `"Cảnh"`.
   - Copy sang `Videos/<slug>.mp4`, đối chiếu kích thước bằng `ffprobe`, cập nhật bảng video trong `README.md`.

---

## 3. CẤU TRÚC THƯ MỤC SKILL

```
Quby-Video/
├── SKILL.md
├── assets/host/                # Đủ 9 ảnh PNG Quby nền trong suốt
└── scripts/
    ├── generate-vo.py          # Sinh VO VieNeu-TTS + đo ffprobe
    └── generate-bgm-sfx.py     # Sinh BGM lo-fi 96 BPM Auto-Ducking + SFX
```
