---
name: Teacher-Video
description: Quy trình chuẩn dựng video giáo dục 1 khung, 1 nhân vật Cô giáo mầm non mặc áo dài trắng (không que chỉ dài) chuẩn dọc 9:16 (1080×1920, 30fps) bằng HyperFrames + GSAP. Có sẵn bộ 6 tư thế cô giáo áo dài trắng tách nền chroma-green sạch 100%, bảng màu xanh mint dịu #E4F4F0 + hồng san hô #E85D75, font tiếng Việt Be Vietnam Pro chống cắt dấu, voiceover VieNeu TTS, BGM lo-fi 96 BPM Auto-Ducking và quy tắc dùng ảnh giải phẫu thật khi cần.
argument-hint: "[kich-ban|chu-de] [ten-slug]"
user-invocable: true
---

# KỸ NĂNG: DỰNG VIDEO GIÁO DỤC CÔ GIÁO ÁO DÀI (`Teacher-Video`)

Kỹ năng **Teacher-Video** chuẩn hóa trọn bộ quy trình sản xuất **video giáo dục dọc 9:16 (`1080×1920 @ 30fps`) dạng 1 khung tập trung** với nhân vật **Cô giáo mầm non Việt Nam mặc áo dài trắng truyền thống** (2D chibi giáo dục nhẹ nhàng, huy hiệu trái tim hồng san hô, quần lụa xanh nhạt). Rất phù hợp cho bài giảng Sư phạm Mầm non, Giáo dục Tiểu học, Y tế học đường, Kỹ năng sống và Khoa học phổ thông.

---

## 0. NGUYÊN TẮC BẮT BUỘC (KHÔNG ĐƯỢC VI PHẠM)

1. **Bố cục & Bảng màu xanh mint dịu:**
   - **Canvas:** `1080×1920`, nền xanh mint dịu **`#E4F4F0`** (tôn rõ tà **áo dài trắng** và khung trắng!).
   - **Khung nội dung chính (`#main-box`):** `900×1000px`, `top: 180px`, `left: 90px`, nền `#FFFFFF`, viền `3px solid #7FC4B5`, bo góc `36px`, đổ bóng mềm `0 18px 46px rgba(31, 122, 110, 0.13)`.
   - **Màu nhấn:** Hồng san hô **`#E85D75`** (tiêu đề in hoa, điểm nhấn), xanh ngọc đậm **`#1F7A6E`** (badge, màu phụ), chữ chính `#1E2D2B`, chữ phụ `#506A66`.
   - **Thanh tiến trình 4 phần nhỏ gọn:** góc trái-dưới (`left: 90px; top: 1236px; width: 410px`), đối xứng cân bằng với cô giáo bên phải và tránh vùng che của nền tảng TikTok/Reels.
2. **Nhân vật Cô giáo áo dài trắng NGOÀI KHUNG (KHÔNG que chỉ dài):**
   - Đặt ở góc phải-dưới: `bottom: 48px; right: 56px; width: 490px; height: 582px; z-index: 10;` → đỉnh đầu ở `y = 1290px`, cách đáy khung trắng (`y = 1180px`) **110px** — **hoàn toàn ngoài `#main-box`**.
   - **KHÔNG dùng que chỉ dài đâm vào khung**; chuyển đổi tư thế mượt bằng `opacity` crossfade (`0.16–0.18s`), kèm `idleBob()` và gật đầu nhẹ ở các dòng `teacher_nod`.
   - **Khi cần tạo thêm tư thế mới bằng `image-generator`:** BẮT BUỘC tham chiếu ảnh gốc `assets/host/teacher_neutral.png`, **yêu cầu nền xanh lá chroma key trơn `#00D048`** (tuyệt đối KHÔNG dùng nền trắng kẻo mất tà áo dài trắng!), sau đó chạy `scripts/remove-bg.py` (đã loại bỏ sạch mọi túi xanh lá kín giữa tóc và cổ, khử lem viền xanh green-spill!).
3. **Hình ảnh minh họa khoa học — ưu tiên ảnh thật khi được yêu cầu:**
   - Sơ đồ/biểu đồ: render HTML/SVG → PNG 2× DPI bằng headless Chrome/Edge kèm font `Be Vietnam Pro` cục bộ (0 lỗi dấu tiếng Việt).
   - Tranh lớp học / sinh hoạt: tạo bằng `image-generator` (không chứa chữ trong ảnh, đồng bộ bảng màu pastel mint–cream–coral).
   - Nội dung **giải phẫu / sinh học / y khoa**: ưu tiên nguồn **ảnh giải phẫu thật / mặt cắt chuẩn y khoa** (ví dụ Wikimedia Commons, lọc bỏ nhãn tiếng Anh gốc và gắn nhãn tiếng Việt + đường dẫn chuẩn xác) thay cho hình vẽ cách điệu giả/Valentine.
4. **Typography tiếng Việt & Anti-Clipping:**
   - Nhúng nội bộ **file `.ttf` đầy đủ** (`Be Vietnam Pro` 400–900 + `JetBrains Mono` 700) trong `assets/fonts/`.
   - **CẤM** `Saira`, **CẤM** `<link>` Google Fonts, **CẤM** `-webkit-background-clip: text` + `-webkit-text-fill-color: transparent`.
   - Luôn đặt `line-height >= 1.36`, `padding-top: 18px–24px`, `text-wrap: balance`, không đặt `overflow: hidden` trực tiếp trên khối tiêu đề tiếng Việt.
5. **Hỏi chọn giọng đọc `TTS_VOICE`, đồng bộ `CHANNEL`, loại bỏ `"Cảnh"`, bảo lưu tài nguyên:**
   - Bắt buộc hỏi người dùng chọn giọng nữ phù hợp trước khi sinh audio (hoặc sinh 4–6 mẫu nghe thử VieNeu-TTS cục bộ nếu được yêu cầu; ví dụ `Thục Đoan`, `Ngọc Huyền`, `Trúc Ly`, `Mai Anh`, `Thùy Dung`, `Ngọc Trân`).
   - `#eyebrow` đồng bộ `CHANNEL` từ `auto-compare-video/.env` qua `scripts/sync-channel.mjs`, tạo kiểu dịu nhẹ (`#3D736B`).
   - Không in chữ `"Cảnh"` / `"Cảnh X"` (thay bằng `Mở đầu`, `Phần 1..4`, `Nguyên tắc 1..4`, `Tổng kết`, `Hẹn gặp lại`).
   - Toàn bộ mã nguồn & tài nguyên đặt trong `auto-compare-video/videos/<slug>/`, xuất MP4 hoàn chỉnh sang `Videos/<slug>.mp4`, không tự ý xóa tài nguyên.

---

## 1. BỘ 6 TƯ THẾ CÔ GIÁO ÁO DÀI TRẮNG ĐÃ ĐÓNG GÓI SẴN (`assets/host/`)

Tất cả đã tách nền alpha sạch 100%, chuẩn kích thước **`640×760`**, đồng nhất gương mặt, tóc, kẹp tóc, huy hiệu trái tim, áo dài trắng, quần lụa xanh nhạt và đường chân (baseline):

| File PNG | Tư thế / Biểu cảm | Thay thế từ mã `plan.md` |
|---|---|---|
| `teacher_neutral.png` | Đứng dịu dàng, chắp hai tay trước bụng, mỉm cười chào | `quby_neutral` / fallback `point_down` |
| `teacher_right.png` | Mở tay hướng lên bảng giới thiệu nội dung (không que chỉ) | `quby_right` |
| `teacher_point_left.png` | Chỉ tay sang trái minh họa ý chính | `quby_point_left` |
| `teacher_point_right.png` | Chỉ tay sang phải minh họa ý chính | `quby_point_right` |
| `teacher_nod.png` | Mắt cười ấm áp, tay đặt trên tim / vẫy chào kết | `quby_nod` |
| `teacher_shrug.png` | Hai tay mở nhẹ biểu cảm đặt câu hỏi gợi mở | `quby_shrug` |

*(Cần thêm `teacher_point_down.png`? Gọi `image-generator` tham chiếu `teacher_neutral.png` trên nền `#00D048` rồi chạy `scripts/remove-bg.py`.)*

---

## 2. QUY TRÌNH 6 BƯỚC TRIỂN KHAI

1. **Chốt kịch bản, xưng hô & giọng đọc:**
   - Hỏi người dùng xác nhận xưng hô (`"mình – các bạn"` hay `"cô – các bạn/các con"`), bảng màu (mặc định `#E4F4F0` + áo dài trắng), và giọng đọc `TTS_VOICE` (có thể sinh mẫu thử nếu cần).
   - Cập nhật `TTS_VOICE` & `VIENEU_VOICE` vào `auto-compare-video/.env`.
2. **Khởi tạo dự án `videos/<slug>/`:**
   - Copy toàn bộ `assets/host/teacher_*.png` từ `<skill-dir>/assets/host/`.
   - Đặt bộ font `.ttf` đầy đủ vào `assets/fonts/`, `gsap.min.js`, `sync-channel.mjs`, `hyperframes.json`, `package.json`.
3. **Sinh Voiceover 48kHz & đo thời lượng thật:**
   - Tùy biến `LINES` trong [scripts/generate-vo.py](./scripts/generate-vo.py) (chuẩn hóa phát âm số/phần trăm cho TTS, giữ nguyên chính tả gốc trên slide), xuất `assets/vo/line-01..NN.wav` + `durations.json`.
   - Công thức timing: `start[1] = 0.55`, cùng phần gap `0.32s`, chuyển phần gap `0.45s`, fade-out kết thúc trước khi slide kế tiếp vào (`outAt = item.end + 0.05`, duration `0.18s`).
4. **Dựng `assets/content/` & `assets/sfx/` (BGM mới + Auto-Ducking):**
   - Tạo 100% ảnh minh họa khớp tên trong kịch bản (phối hợp sơ đồ vector 2× DPI + tranh AI pastel + ảnh giải phẫu thật nếu là nội dung sinh học/y khoa).
   - Chạy [scripts/generate-bgm-sfx.py](./scripts/generate-bgm-sfx.py) để tạo SFX (`heartbeat_soft`, `tap_soft`, `ding_gentle`, ...) + **BGM lo-fi acoustic 96 BPM mới** có **Auto-Ducking** hạ âm nền êm ái trong từng câu thoại và fade-out 4 giây cuối.
5. **Sinh `index.html`, kiểm định & snapshot:**
   - Tùy biến [scripts/build-index-html.mjs](./scripts/build-index-html.mjs): giữ slide 1 hiện ngay tại `t = 0.0s`, hiệu ứng đặc biệt tất định (pulse, xoay góc nghiêng, SVG `stroke-dashoffset`, đếm số, confetti cố định vị trí).
   - Chạy `npm run sync-channel`, `npx --yes hyperframes@0.7.58 check` (đảm bảo **0 errors, toàn bộ WCAG AA pass**), và `npx --yes hyperframes@0.7.58 snapshot . --frames 12`. Kiểm tra trực quan contact sheet trước khi render!
6. **Render MP4, Kiểm tra trực quan & Bàn giao:**
   - Chạy `npx --yes hyperframes@0.7.58 render --output "renders/<slug>.mp4"`.
   - Trích xuất 5–6 khung hình trực tiếp từ MP4 cuối để kiểm tra dấu tiếng Việt, áo dài trắng sạch viền, không có `"Cảnh"`, đúng `CHANNEL`.
   - Copy sang `Videos/<slug>.mp4`, đối chiếu `ffprobe` (`1080×1920`, `30fps`, `48kHz stereo`), cập nhật `README.md`.

---

## 3. CẤU TRÚC THƯ MỤC SKILL

```
Teacher-Video/
├── SKILL.md
├── assets/host/                # Đủ 6 tư thế Cô giáo áo dài trắng (640×760, alpha sạch)
└── scripts/
    ├── remove-bg.py            # Tách nền chroma-green #00D048 sạch cả túi xanh kín + khử spill
    ├── generate-vo.py          # Sinh VO VieNeu-TTS cục bộ + đo thời lượng ffprobe
    ├── generate-bgm-sfx.py     # Sinh BGM lo-fi acoustic 96 BPM mới + Auto-Ducking + SFX
    └── build-index-html.mjs    # Mẫu sinh composition 1 khung 1080×1920 hoàn chỉnh
```
