Dưới đây là **Kế hoạch tổng thể (Full Plan)** được chia làm 2 phần rõ ràng: **Phần 1 - Kịch bản & Thiết kế Hình ảnh** (dành cho bạn duyệt) và **Phần 2 - Kỹ thuật, Âm thanh & Prompt cho AI Agent** (dành cho OpenCode/Antigravity chạy tự động).

---

# 🎬 KẾ HOẠCH SẢN XUẤT VIDEO: GIỚI THIỆU PYTHON (QUBY HOST)

## 📌 PHẦN 1: KỊCH BẢN & THIẾT KẾ HÌNH ẢNH (VISUAL & SCRIPT)

### 1. Thông số cơ bản
- **Chủ đề:** Giới thiệu môn học/ngôn ngữ lập trình Python (Không so sánh).
- **Thời lượng:** ~30 giây.
- **Định dạng:** 1080×1920 (9:16), 30fps.
- **Nhân vật:** Quby (thư mục: what-vs-why/assets/host/quby_point_left.png)
### 2. Layout Chuẩn (Đã sửa lỗi)
- **Khung nội dung (Trắng):** Kích thước `900×1000px`, canh giữa ngang, `top: 200px`, viền hồng `#FFB6C9`, radius `32px`.
- **Quby (Ngoài khung):** Kích thước `~400px`, neo sát góc phải-dưới màn hình (`bottom: 60px`, `right: 60px`).
- **Quy tắc chồng lấn:** Quby **hoàn toàn nằm ngoài** khung. Không gối đầu, không đè mép. **Chỉ duy nhất cây gậy** vươn lên chạm mép dưới khung để tạo liên kết.
- **Màu nền:** Hồng nhạt `#FFE4EC`.

### 3. Kịch bản chi tiết (7 Dòng)

| Dòng | Thời gian | Lời thoại (Edge TTS) | Chữ hiển thị trong Khung | Hành động của Quby |
|:---:|:---:|---|---|---|
| **1** | 0s → 4s | "Xin chào, mình là Quby. Hôm nay mình giới thiệu về Python." | **PYTHON**<br><span style="color:#FF5C8A">Ngôn ngữ lập trình phổ biến</span> | Trượt lên từ đáy, đứng vững, gậy chỉ vào chữ. |
| **2** | 4s → 8s | "Python là ngôn ngữ lập trình bậc cao, do Guido van Rossum tạo ra năm 1991." | **Python ra đời năm 1991**<br>Guido van Rossum | Gõ nhẹ gậy vào mép khung (tap). |
| **3** | 8s → 13s | "Điểm mạnh lớn nhất là cú pháp đơn giản, dễ đọc, gần giống tiếng Anh." | **Cú pháp đơn giản**<br>Dễ đọc — gần tiếng Anh | Gật đầu nhẹ. |
| **4** | 13s → 18s | "Vì vậy, Python được dùng rất nhiều trong phân tích dữ liệu và trí tuệ nhân tạo." | **Phân tích dữ liệu**<br>**Trí tuệ nhân tạo (AI)** | Xoay gậy nhẹ sang trái/phải theo nhịp. |
| **5** | 18s → 23s | "Ngoài ra còn làm web, tự động hóa, và phát triển game nữa." | **Web — Automation — Game** | Đứng yên, idle nhấp nhô. |
| **6** | 23s → 27s | "Python là ngôn ngữ tuyệt vời để bắt đầu học lập trình." | **Bắt đầu với Python** | Gậy chỉ thẳng vào chữ, mắt nhìn theo gậy. |
| **7** | 27s → 30s | "Cảm ơn bạn đã xem. Hẹn gặp lại!" | **HẸN GẶP LẠI** | Vẫy tay chào, mờ dần (fade-out). |

---

## 📌 PHẦN 2: KỸ THUẬT, ÂM THANH & PROMPT CHO AI AGENT

### 1. Hệ thống Âm thanh (Sound Design)
**Voiceover:** Edge TTS (`vi-VN-NamMinhNeural`), chuẩn hóa `-16 LUFS`.

**Danh sách SFX & Cues (Thời điểm kích hoạt):**
| Thời gian | Hành động | File Âm thanh (SFX) | Mức Volume |
|:---:|---|---|---|
| **0.0s** | Bắt đầu video | `camera_shutter.mp3` + `bgm_light.mp3` (chạy xuyên suốt) | -12dB / -20dB |
| **0.2s** | Khung + Quby trượt vào | `whoosh_soft.mp3` | -10dB |
| **0.5s** | Quby đứng vững | `boing_cute.mp3` | -10dB |
| **1.5s** | Chữ "PYTHON" hiện | `ui_ping.mp3` | -12dB |
| **4.0s** | Chữ dòng 2 gõ (typewriter) | `typewriter.mp3` (loop) | -15dB |
| **5.0s** | Quby gõ gậy | `pointer_tap.mp3` | -10dB |
| **8.0s** | Chữ dòng 3 hiện | `ui_ping.mp3` (x2) | -12dB |
| **13.0s** | Bullet dòng 4 hiện | `pop_bubble.mp3` (x2) | -10dB |
| **14.0s** | Nhắc đến AI/Data | `data_tech.mp3` (nhẹ) | -15dB |
| **23.0s** | Chữ dòng 6 phóng to | `magic_chime.mp3` | -10dB |
| **29.0s** | Fade-out | `swoosh_out.mp3` | -10dB |

**Quy tắc Mix (Audio Mixing):**
- **BGM:** `-20 dB` (Duck xuống `-26 dB` khi có giọng đọc).
- **SFX:** `-10 dB` đến `-15 dB` (Không được lấn Voiceover).
- **Master:** Peak không quá `-1 dB`.

### 2. Thông số Kỹ thuật (HyperFrames CSS/GSAP)
- **Container:** `position: relative; width: 1080px; height: 1920px; background: #FFE4EC; overflow: hidden;`
- **Khung nội dung:** `position: absolute; top: 200px; left: 90px; width: 900px; height: 1000px; background: #FFFFFF; border-radius: 32px; box-shadow: 0 8px 24px rgba(0,0,0,0.15);`
- **Quby Container:** `position: absolute; bottom: 60px; right: 60px; width: 400px; z-index: 10; filter: drop-shadow(0 6px 12px rgba(0,0,0,0.20));`
- **Animation (GSAP):**
  - `Quby`: `y: 300 -> 0`, `ease: "power3.out"`, `duration: 0.8s`.
  - `Idle Quby`: `y: "-=5"`, `yoyo: true`, `repeat: -1`, `duration: 1s`.
  - `Text Typewriter`: Dùng hàm chia nhỏ string và `stagger` trong GSAP.

---

### 3. 🤖 MASTER PROMPT CHO ANTIGRAVITY / OPENCODE
*(Copy toàn bộ đoạn dưới đây và paste vào Agent)*

```markdown
# Task: Create a 30s single-topic intro video using HyperFrames (auto-compare-video repo).

## 1. Context & Format
- Type: Single-topic introduction (NO comparison).
- Topic: Python programming language.
- Dimensions: 1080x1920 (9:16), 30fps, MP4.
- Working Directory: `videos/gioi-thieu-python/`

## 2. Visual Layout (STRICT)
- Background: `#FFE4EC` (light pink).
- Main Text Box: Width 900px, Height 1000px, Top 200px, centered horizontally. Background `#FFFFFF`, Border `2px solid #FFB6C9`, Border-radius `32px`, Box-shadow `0 8px 24px rgba(0,0,0,0.15)`.
- Character (Quby): Positioned at `bottom: 60px, right: 60px`, width 400px, z-index 10. Image: `assets/host/quby_right.png`. 
- RULE: Quby MUST be completely outside the Main Text Box. NO overlapping. ONLY the pointer stick from Quby's hand extends upward to touch the bottom edge of the Main Text Box. 

## 3. Script & Timeline (Sync with Edge TTS)
- TTS: `vi-VN-NamMinhNeural`.
- Line 1 (0-4s): "Xin chào, mình là Quby. Hôm nay mình giới thiệu về Python." | Box Text: "PYTHON\nNgôn ngữ lập trình phổ biến" (Highlight color #FF5C8A)
- Line 2 (4-8s): "Python là ngôn ngữ lập trình bậc cao, do Guido van Rossum tạo ra năm 1991." | Box Text: "Python ra đời năm 1991\nGuido van Rossum" | Typewriter effect.
- Line 3 (8-13s): "Điểm mạnh lớn nhất là cú pháp đơn giản, dễ đọc, gần giống tiếng Anh." | Box Text: "Cú pháp đơn giản\nDễ đọc — gần tiếng Anh" | Fade-in stagger.
- Line 4 (13-18s): "Vì vậy, Python được dùng rất nhiều trong phân tích dữ liệu và trí tuệ nhân tạo." | Box Text: "Phân tích dữ liệu\nTrí tuệ nhân tạo (AI)" | Pop-up spring effect.
- Line 5 (18-23s): "Ngoài ra còn làm web, tự động hóa, và phát triển game nữa." | Box Text: "Web — Automation — Game" | Typewriter effect.
- Line 6 (23-27s): "Python là ngôn ngữ tuyệt vời để bắt đầu học lập trình." | Box Text: "Bắt đầu với Python" | Scale up pulse 1.0 -> 1.05.
- Line 7 (27-30s): "Cảm ơn bạn đã xem. Hẹn gặp lại!" | Box Text: "HẸN GẶP LẠI" | Global Fade out.

## 4. Audio Mix & SFX Cues
- BGM: `bgm_light.mp3` at -20dB. Duck to -26dB when VO is playing.
- SFX List (place in assets/sfx/): `camera_shutter`, `whoosh_soft`, `boing_cute`, `ui_ping`, `typewriter`, `pointer_tap`, `pop_bubble`, `data_tech`, `magic_chime`, `swoosh_out`.
- Cues:
  - 0.0s: camera_shutter + BGM start
  - 0.2s: whoosh_soft (Box & Quby slide in)
  - 0.5s: boing_cute (Quby lands)
  - 1.5s: ui_ping (Title appears)
  - 4.0s: typewriter loop (Line 2)
  - 5.0s: pointer_tap (Quby taps stick)
  - 8.0s: ui_ping x2 (Line 3)
  - 13.0s: pop_bubble x2 (Line 4 bullets)
  - 14.0s: data_tech (AI mention)
  - 23.0s: magic_chime (Line 6 emphasis)
  - 29.0s: swoosh_out (Fade out)

## 5. Technical Requirements
- Use GSAP for animations. Register timeline to `window.__timelines.main`.
- Read VO durations using `ffprobe` and populate `durations.json` to set `data-duration` on clips.
- Ensure `overflow: visible` on the main text box container.
- Master audio must peak at -1dB and hit -14 LUFS.

## 6. Execution Steps
1. Setup project folder and copy assets (Quby, fonts, audio).
2. Generate 7 VO files using Edge TTS and measure durations.
3. Write `index.html` and `timeline.js` implementing the strict layout and animation rules.
4. Mix audio and apply SFX cues.
5. Run `npm run check` and `npm run render`.
```