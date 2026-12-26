---
name: Quby-SS
description: Quy trình chuẩn dựng video SO SÁNH 2 khung (A vs B) dạng dọc 9:16 (1080×1920, 30fps) có mascot Quby chibi làm MC dẫn chuyện bằng HyperFrames + GSAP. Có sẵn bộ 6 tư thế Quby (neutral, point_left, point_right, point_down, shrug, nod), nền hồng pastel #FFE4EC, 2 card trắng 400×680 viền #FFB6C9, huy hiệu VS #AD1457, hộp caption vàng nhạt #FFF6C9, font tiếng Việt Be Vietnam Pro chống cắt dấu, voiceover VieNeu/Edge TTS và BGM Auto-Ducking.
argument-hint: "[khai-niem-A] vs [khai-niem-B] [ten-slug]"
user-invocable: true
---

# KỸ NĂNG: DỰNG VIDEO SO SÁNH 2 KHUNG VỚI QUBY (`Quby-SS`)

Kỹ năng **Quby-SS** chuẩn hóa quy trình sản xuất **video so sánh / phân biệt kiến thức (A vs B)** chuẩn dọc **9:16 (`1080×1920 @ 30fps`)** với layout **3-zone pastel hồng–vàng** và nhân vật **Quby chibi** đóng vai MC chỉ trái/phải/nhún vai dẫn dắt từng nhịp.

*(Lưu ý: Nếu là video giới thiệu **1 chủ đề, 1 khung, KHÔNG có VS**, hãy dùng `/Quby-Video`. Nếu là giáo dục cô giáo áo dài trắng, dùng `/Teacher-Video`.)*

---

## 0. NGUYÊN TẮC BẮT BUỘC (KHÔNG ĐƯỢC VI PHẠM)

1. **Layout 3-Zone chuẩn Quby So Sánh (`1080×1920`, theo `hardware-vs-software` & `plan/Nen.md`):**
   - **Bảng màu cố định:**
     - `--bg: #FFE4EC` (nền hồng pastel)
     - `--panel: #FFFFFF`, `--panel-edge: #FFB6C9` (2 card trắng viền hồng `3px`, bo góc `24px`)
     - `--caption-bg: #FFF6C9`, `--caption-edge: #FFE082` (khối caption vàng nhạt viền `3px`, bo góc `28px`)
     - `--fg: #1A1A1A`, `--fg-dim: #736B78`, `--accent-pink: #C2185B` (nhấn từ khóa `.kw`)
     - Huy hiệu **VS**: nền `#AD1457`, viền `#FFFFFF 4px`, chữ `VS` trắng bold `36px`
   - **Tọa độ chính xác 3 Zone (căn giữa x = 540, tôn trọng vùng an toàn):**
     - **Zone Trên (So sánh):**
       - `#card-left`: `top: 64px; left: 120px; width: 400px; height: 680px`
       - `#card-right`: `top: 64px; left: 560px; width: 400px; height: 680px` (khoảng hở `40px`, lề trái/phải đối xứng `120px`)
       - `#vs-badge`: `top: 355px; left: 485px; width: 110px; height: 110px; z-index: 10`
     - **Zone Giữa (Caption):**
       - `#caption-box`: `top: 872px; left: 110px; width: 860px; height: 370px` (một dòng caption hiển thị tại một thời điểm, bọc trong `<span class="caption-line-text">`)
     - **Zone Dưới (Quby MC):**
       - `#avatar-host`: `top: 1260px; left: 310px; width: 460px; height: 640px` (tự động đổi 6 tư thế theo nhịp `hook` → `câu hỏi` → `giải A` → `giải B` → `so sánh trực tiếp` → `payoff/twist`).
2. **Hiệu ứng Active-Side Emphasis (hướng mắt người xem):**
   - **Khi giải A:** `#card-left` giữ `opacity: 1; scale: 1.05`; `#card-right` mờ xuống `opacity: 0.55; scale: 0.96`; Quby chuyển sang **`quby_point_left.png`**.
   - **Khi giải B:** đảo ngược sang `#card-right` (`1.05` / `1`), `#card-left` (`0.96` / `0.55`); Quby chuyển sang **`quby_point_right.png`**.
   - **Khi hỏi / nút thắt:** cả 2 card về `scale: 1; opacity: 1`; Quby chuyển sang **`quby_shrug.png`**.
   - **Khi chỉ ví dụ / lưu ý ở hộp caption:** Quby chuyển **`quby_point_down.png`**.
   - **Khi chào kết / payoff:** Quby chuyển **`quby_nod.png`** (hoặc `quby_neutral.png`).
3. **Typography tiếng Việt & Anti-Clipping:**
   - Nhúng nội bộ **file `.ttf` đầy đủ** (`Be Vietnam Pro` 400–900 + `JetBrains Mono` 700) trong `assets/fonts/`.
   - **CẤM** `Saira`, **CẤM** `<link>` Google Fonts, **CẤM** `-webkit-background-clip: text` + `-webkit-text-fill-color: transparent`.
   - Luôn đặt `line-height >= 1.30–1.35`, `padding-top` thoáng, không `overflow: hidden` trực tiếp trên thẻ text.
   - Bọc nội dung caption trong **1 thẻ `.caption-line-text` duy nhất** (dấu câu ngay sau từ khóa gộp luôn vào `<span class="kw">`).
4. **Quy tắc TTS, `CHANNEL`, không chữ `"Cảnh"`, bảo lưu tài nguyên:**
   - Luôn hỏi người dùng chọn giọng đọc `TTS_VOICE` (VieNeu cục bộ hoặc Edge TTS) trước khi sinh audio.
   - Chỉ phiên âm từ tiếng Anh trong text đưa vào TTS (ví dụ `"Dev"` → `"Đép"`, `"DevOps"` → `"Đép Ốp"`), còn caption hiển thị giữ nguyên chính tả gốc.
   - `#eyebrow` đồng bộ `CHANNEL` từ `auto-compare-video/.env` qua `scripts/sync-channel.mjs`.
   - Không in chữ `"Cảnh"` / `"Cảnh X"`.
   - Đóng gói trong `auto-compare-video/videos/<slug>/`, copy MP4 hoàn chỉnh sang `Videos/<slug>.mp4`, giữ lại toàn bộ source/audio/image.

---

## 1. BỘ 6 TƯ THẾ QUBY SO SÁNH ĐÓNG GÓI SẴN (`assets/host/`)

| File PNG | Kích thước | Beat / Vai trò trong video so sánh |
|---|---:|---|
| `quby_neutral.png` | 500×600 | Mở đầu, dẫn dắt, chuyển ý trung tính |
| `quby_point_left.png` | 500×600 | Chỉ sang `#card-left` (A / Giải A) |
| `quby_point_right.png` | 500×600 | Chỉ sang `#card-right` (B / Giải B) |
| `quby_shrug.png` | 500×600 | Nhún vai ở câu hỏi *"Sự khác nhau là gì?"* |
| `quby_point_down.png` | 500×600 | Chỉ xuống hộp caption / ví dụ minh họa |
| `quby_nod.png` | 500×600 | Gật đầu chốt hạ (Payoff / Kết thúc) |

---

## 2. NHỊP KỊCH BẢN CHUẨN (12 DÒNG · 30–40s — HOẶC TWIST NGẮN 4–6 DÒNG)

| Dòng | Beat | Nội dung | Tư thế Quby |
|---|---|---|---|
| 1 | Hook A | "Đây là **A**" | `quby_point_left` |
| 2 | Hook B | "Đây là **B**" | `quby_point_right` |
| 3 | Nút thắt | "Sự khác nhau là gì?" | `quby_shrug` |
| 4–6 | Giải A | Định nghĩa → Đặc điểm → Ví dụ/analogy | `quby_point_left` (+ `point_down` ở ví dụ) |
| 7–9 | Giải B | Định nghĩa → Đặc điểm → Ví dụ/analogy | `quby_point_right` (+ `point_down` ở ví dụ) |
| 10–11 | So sánh trực tiếp | Đối chiếu song song 2 bên | `quby_point_left` → `quby_point_right` |
| 12 | Payoff | Câu chốt ngắn (giữ khung tới hết, không thoát) | `quby_nod` |

*(Ngoài dạng chuẩn 12 dòng, có thể dựng dạng **twist ngắn hài hước 4 dòng / ~10–12s** giống `di-lac-vs-di-nham-duong` hoặc dạng dài mở rộng kèm ảnh ví dụ `.example-img` giống `hardware-vs-software` nếu người dùng yêu cầu.)*

---

## 3. QUY TRÌNH 6 BƯỚC TRIỂN KHAI

1. **Chốt nội dung & giọng đọc:** Xác nhận cặp **A vs B**, `slug` kebab-case, góc so sánh, kịch bản, ảnh 2 card (`400×680`), kiểu kết (payoff chuẩn hay twist dừng đột ngột), và `TTS_VOICE`.
2. **Khởi tạo `videos/<slug>/`:** Copy `assets/host/quby_*.png` từ `<skill-dir>/assets/host/`, nhúng font `.ttf` đầy đủ vào `assets/fonts/`, `gsap.min.js`, `sync-channel.mjs`.
3. **Sinh Voiceover & đo thời lượng thật:** Dùng [scripts/generate-vo.py](./scripts/generate-vo.py) (đo bằng `ffprobe` → `durations.json`). Công thức gap: cùng beat `0.30–0.35s`, chuyển beat `0.40–0.45s`, `capOut = start + dur + 0.25`, kết thúc fade-out xong **trước khi** dòng mới hiện.
4. **Tạo ảnh 2 Card (`400×680`) & BGM/SFX:** Vector SVG→PNG sắc nét hoặc tranh minh họa AI đồng bộ bảng màu pastel (không chèn chữ trong ảnh AI); tùy chọn trộn BGM nhẹ Auto-Ducking bằng [scripts/generate-bgm-sfx.py](./scripts/generate-bgm-sfx.py).
5. **Dựng `index.html`, kiểm định & snapshot:** `npm run sync-channel`, `npx --yes hyperframes@0.7.58 check`, `npx --yes hyperframes@0.7.58 snapshot . --frames 8`. Kiểm tra contact sheet: 2 card đối xứng, VS ở giữa `x=485`, caption vàng gọn, Quby không che chữ.
6. **Render MP4, Kiểm tra trực quan & Bàn giao:** `npx --yes hyperframes@0.7.58 render --output "renders/<slug>.mp4"`, trích xuất frame kiểm tra dấu tiếng Việt & copy sang `Videos/<slug>.mp4`, cập nhật `README.md`.

---

## 4. CẤU TRÚC THƯ MỤC SKILL

```
Quby-SS/
├── SKILL.md
├── assets/host/                # Đủ 6 tư thế Quby so sánh nền trong suốt
└── scripts/
    ├── generate-vo.py          # Sinh VO VieNeu-TTS + đo ffprobe
    └── generate-bgm-sfx.py     # Sinh BGM lo-fi 96 BPM Auto-Ducking + SFX
```
