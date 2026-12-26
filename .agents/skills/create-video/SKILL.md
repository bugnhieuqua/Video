---
name: create-video
description: >
  Tạo một video MỚI cho series "so sánh / phân biệt kiến thức" của repo này - clip dọc
  TikTok/Reels/Shorts 30-40s, layout 3-zone cố định theo DESIGN.md, tích hợp hệ thống voiceover tiếng Việt
  sinh tự động bằng VieNeu TTS (local AI qua scripts/tts_tool.py & .opencode/tool/tts.ts), Edge TTS (miễn phí) hoặc Vbee TTS,
  dựng bằng HyperFrames. Dùng skill này khi người dùng nói "làm video so sánh X vs Y", "phân biệt X và Y",
  "thêm video mới vào series", "tạo video so sánh kiến thức", "tạo giọng đọc TTS", "sinh voiceover",
  hoặc yêu cầu bất kỳ video / audio nào theo đúng format sẵn có của repo (thư mục videos/<slug>/).
---

# Tạo video so sánh & Hệ thống Voiceover TTS tự động

## QUY TẮC BẮT BUỘC TUYỆT ĐỐI: CHỈ LÀM VIỆC TRONG `auto-compare-video/`

> [!CRITICAL]
> **TẤT CẢ các thao tác tạo video, sinh voiceover, tạo asset, lưu trữ file, chạy script PHẢI NẰM HOÀN TOÀN TRONG THƯ MỤC `auto-compare-video/` VÀ ĐƯỢC ĐÓNG GÓI RIÊNG TRONG `auto-compare-video/videos/<slug>/`.**
> 1. **NGHIÊM CẤM TẠO FILE/THƯ MỤC BÊN NGOÀI `auto-compare-video/`**:
>    - Tuyệt đối KHÔNG tạo thư mục `videos/`, `assets/`, `images/` mới cho project ở thư mục gốc workspace `e:\Video\`.
> 2. **NGHIÊM CẤM ĐẶT FILE VIDEO, NHẠC NỀN (BGM), VOICEOVER, ASSETS RIÊNG CỦA VIDEO BÊN NGOÀI THƯ MỤC `videos/<slug>/`**:
>    - Mọi video mới PHẢI nằm hoàn chỉnh trong `auto-compare-video/videos/<slug>/`.
>    - Mọi file render (.mp4) PHẢI nằm trong `videos/<slug>/renders/`, TUYỆT ĐỐI KHÔNG để file video .mp4 ở thư mục gốc `auto-compare-video/`.
>    - Mọi file âm thanh riêng của video (VO, BGM, SFX) PHẢI nằm trong `videos/<slug>/assets/vo/` và `videos/<slug>/assets/sfx/`. Assets dùng chung (Quby, Host, SFX chuẩn) được lưu tập trung tại `auto-compare-video/images/` và `auto-compare-video/audio/`.
>    - Mọi ảnh minh họa riêng của video PHẢI nằm trong `videos/<slug>/assets/content/`.
> 3. **BẮT BUỘC THAM CHIẾU VÀ ĐỌC SKILLS/README TRONG `auto-compare-video/`**:
>    - Trước khi thực hiện bất kỳ thao tác nào, AI Agent BẮT BUỘC phải đọc và tuân thủ nghiêm ngặt các quy tắc trong:
>      - `auto-compare-video/.agents/skills/create-video/SKILL.md`
>      - `auto-compare-video/README.md`
>      - `auto-compare-video/DESIGN.md`
> 4. **TỰ ĐỘNG DỌN DẸP FILE RÁC**: Nếu phát hiện file rác hoặc file media tạm nằm lạc ở thư mục gốc `auto-compare-video/`, dọn sạch ngay lập tức.
> 5. **XUẤT BẢN HOÀN CHỈNH SANG `E:\Video\Videos\` VÀ GIỮ LẠI SOURCE (BẮT BUỘC)**:
>    - Sau khi tạo và render ra file video (.mp4) hoàn chỉnh nhất:
>      1. **Copy sang `E:\Video\Videos\`**: Copy file video .mp4 hoàn chỉnh từ `auto-compare-video/videos/<slug>/renders/<file_name>.mp4` sang `E:\Video\Videos\<slug>.mp4`.
>      2. **Kiểm tra an toàn**: Xác nhận file video đã nằm đầy đủ và an toàn trong `E:\Video\Videos\<slug>.mp4`.
>      3. **GIỮ LẠI thư mục source**: Giữ nguyên thư mục project tại `E:\Video\auto-compare-video\videos\<slug>\` để tiện chỉnh sửa hoặc render lại sau này (KHÔNG tự ý xóa thư mục source trừ khi người dùng yêu cầu rõ).

---

## Mục tiêu

Sinh ra một thư mục `videos/<slug>/` hoàn chỉnh, tự chạy được (`npm run check` sạch,
`npm run render` ra MP4), theo đúng layout/nhịp cố định của series: 2 card khái niệm ở nửa
trên, caption chạy từng dòng ở giữa, avatar MC (robot hoặc Quby) ở nửa dưới; kịch bản 12 dòng, tổng
30-40s, voiceover TTS đo thời lượng thật để khớp animation.

Mỗi video là một project HyperFrames độc lập. **Chỉ đổi nội dung - không đổi layout.**

Ngoài ra, skill tích hợp hệ thống **AI Text-to-Speech (TTS) tự động** cục bộ thông qua script Python
[`scripts/tts_tool.py`](file:///e:/Video/scripts/tts_tool.py) và Custom Tool OpenCode
[`.opencode/tool/tts.ts`](file:///e:/Video/.opencode/tool/tts.ts) để sinh giọng đọc tự nhiên mọi lúc.

---

## Bối cảnh repo (đọc trước khi làm)

Mọi đường dẫn dưới đây tính từ **root repo `auto-compare-video/`** (thư mục chứa `DESIGN.md` và `videos/`):

| File / Thư mục | Vai trò |
|---|---|
| `DESIGN.md` | Hợp đồng layout / màu / font / motion 3-zone. **Bất biến** cho cả series. |
| `AGENTS.md` | Quy tắc chung của project HyperFrames (data-attributes, `class="clip"`, timeline paused...). |
| `../scripts/tts_tool.py` | Script Python CLI sinh giọng đọc AI tự động bằng VieNeu TTS cục bộ, tự động đọc biến `TTS_VOICE` từ `.env`. |
| `../.opencode/tool/tts.ts` | Custom Tool OpenCode `generate_audio` thực thi script TTS qua Bun/Node shell. |
| `vieneu.md` | Tài liệu VieNeu TTS + danh sách giọng đọc. |
| `vbee.md` | Tài liệu Vbee TTS API + danh sách `voice_code`. |
| `.env` (root, **dùng chung**) | `TTS_PROVIDER`, `TTS_VOICE`, `VIENEU_API_URL`, `VIENEU_VOICE`, `VIENEU_SPEED`, `VBEE_APP_ID`, `VBEE_ACCESS_TOKEN`, `VBEE_VOICE_CODE`, `EDGE_VOICE`, `CHANNEL`, `AUTO_CREATE_VIDEO`. Mẫu: `.env.example`. |
| `images/` & `audio/` | Kho assets dùng chung: 8 ảnh Quby, 4 ảnh Host, SFX (`pop.mp3`, `whoosh.mp3`, `record_scratch.mp3`) và BGM (`bgm_light.mp3`). |
| `videos/dev-vs-devops/` | **Project tham chiếu chính** - copy CSS/HTML/helper/scripts từ đây. |
| `videos/gioi-thieu-python/` | **Project tham chiếu nhân vật Quby** - tham khảo cách gắn `quby_*.png` và SFX. |
| `videos/thien-thach-vs-sao-bang/` | Video đầu tiên + `BRIEF.md` bản đầy đủ. |

> Lưu ý: Hai video mẫu đầu (`dev-vs-devops`, `thien-thach-vs-sao-bang`) là bản **8 dòng / 15-20s**. Chỉ copy **cấu trúc** (CSS, HTML skeleton, helper JS, `@font-face`) từ chúng - còn **số dòng và nhịp beat phải dùng bản 12 dòng / 30-40s** ở bước 1 và 4 dưới đây.

**Mọi lệnh `npm run *` chạy với cwd = `videos/<slug>/`**, không phải root repo.

---

## Chế độ tự động (`AUTO_CREATE_VIDEO`)

Đọc `AUTO_CREATE_VIDEO` trong `.env` ở root repo **ngay khi bắt đầu**:

- **`0` / không có (mặc định)** - giữ nguyên các điểm dừng xác nhận: chốt kịch bản (bước 1),
  hỏi lại nếu phát âm TTS sai, hỏi lại nếu tổng thời lượng lệch ngoài 30-40s, và hỏi trước
  khi render (bước 9 - tốn thời gian/tài nguyên).
- **`1`** - bỏ qua các điểm dừng kịch bản nhưng vẫn tuân thủ quy tắc chọn giọng bên dưới nếu chưa có giọng chỉ định.

---

## QUY TẮC BẮT BUỘC: TÊN THƯƠNG HIỆU (`CHANNEL`)

> [!CRITICAL]
> **MỌI VIDEO sinh ra BẮT BUỘC phải lấy biến `CHANNEL` từ file `.env` để hiển thị trên thẻ `#eyebrow` (`<div id="eyebrow">${CHANNEL}</div>`).**
> - **Ý nghĩa cốt lõi**: `CHANNEL` là **TÊN THƯƠNG HIỆU ĐỘC QUYỀN** của kênh (ví dụ: `THANG DAI IT`).
> - **NGHIÊM CẤM**:
>   - Không được tự ý thay thế `#eyebrow` bằng tên chủ đề, tên công nghệ.
>   - Không được hardcode text tĩnh khác vào thẻ `#eyebrow`.
> - **Cơ chế đồng bộ bắt buộc**:
>   1. Luôn có file `scripts/sync-channel.mjs` đọc `CHANNEL` từ `.env` ở root để đồng bộ tự động vào `index.html`.
>   2. Luôn cấu hình hook `predev`, `precheck`, `prerender` gọi `npm run sync-channel` trong `package.json`.
>   3. Khi sinh hoặc viết mã `index.html`, nội dung của `<div id="eyebrow">` **phải khớp chính xác 100% với giá trị `CHANNEL` trong `.env`**.

---

## QUY TẮC BẮT BUỘC KHI LÀM VIỆC VỚI TTS_VOICE

> [!IMPORTANT]
> **Mỗi khi làm việc với `TTS_VOICE` (tạo video mới, sinh voiceover, tạo file audio test, hoặc render video), BẮT BUỘC phải hỏi người dùng chọn giọng đọc mong muốn trước khi tiến hành sinh âm thanh / render.**

### Quy trình hỏi và áp dụng:
1. **Dừng lại hỏi người dùng**: Liệt kê các giọng đọc tiêu biểu của VieNeu TTS để người dùng chọn:
   - `Hải Đăng` (Nam - Miền Bắc - Phong cách tự nhiên - mặc định hiện tại)
   - `Thanh Bình` (Nam - Miền Bắc - Phong cách kể chuyện / Giọng Bình)
   - `Minh Đức` (Nam - Miền Bắc - Phong cách tin tức)
   - `Ngọc Huyền` (Nữ - Miền Bắc - Giọng tự nhiên / Giọng Ngọc)
   - `Mai Anh` (Nữ - Miền Bắc - Phong cách tin tức)
   - `Thùy Dung` (Nữ - Miền Nam - Phong cách tin tức)
   - Hoặc các giọng khác trong bảng danh sách giọng.
2. **Cập nhật cấu hình**: Sau khi người dùng xác nhận lựa chọn, cập nhật giá trị `TTS_VOICE=<Tên giọng>` vào file `.env` ở root (hoặc truyền trực tiếp vào tham số script/tool).
3. **Tiến hành render**: Sau khi đã có giọng đọc xác nhận từ người dùng mới bắt đầu chạy script sinh audio và render video.

---

## Quy trình 10 bước tạo video

### 1. Chốt nội dung trước khi code

Đề xuất phương án trước rồi để người dùng chọn/sửa (hoặc tự chốt nếu `AUTO_CREATE_VIDEO=1`):

- **Cặp khái niệm A vs B** và `slug` kebab-case (ví dụ `dev-vs-devops`, `ram-vs-rom`).
- **Góc so sánh** (1 câu) + **kịch bản đúng 12 dòng** theo nhịp chuẩn:

  | Dòng | Beat | Nội dung |
  |---|---|---|
  | 1-2 | hook | "Đây là A" / "Đây là B" |
  | 3 | nút thắt | "Sự khác nhau là gì?" |
  | 4-6 | giải A | định nghĩa -> đặc điểm nổi bật -> 1 ví dụ thực tế / analogy |
  | 7-9 | giải B | định nghĩa -> đặc điểm nổi bật -> 1 ví dụ thực tế / analogy |
  | 10-11 | so sánh trực tiếp | đối chiếu song song 2 bên (beat mới trước payoff) |
  | 12 | payoff | 1 dòng chốt, giữ khung hình tới hết - không thoát |

- **Icon 2 card** (mô tả bằng lời - vẽ CSS/SVG placeholder, không phụ thuộc ảnh ngoài).

**Phát âm TTS**: nếu kịch bản có từ tiếng Anh / thuật ngữ (Dev, DevOps, AI, API, Cloud...), sinh
thử VO trước rồi hỏi người dùng phát âm có đúng không. Nếu sai, sửa phiên âm tiếng Việt
**chỉ trong text đưa vào TTS** (`scripts/generate-vo.mjs` hoặc `scripts/tts_tool.py`) - caption trong `index.html` vẫn giữ
chính tả gốc. Đã áp dụng: "Dev" -> "Đép", "DevOps" -> "Đép Ốp".

Chi tiết mẫu kịch bản + bảng phiên âm: `references/script-and-timing.md`.

---

### 2. Khởi tạo project

Chạy script scaffold của skill này (từ **bất kỳ** thư mục nào trong repo):

```bash
node .agents/skills/create-video/scripts/scaffold.mjs <slug>
```

Script làm hộ toàn bộ phần cơ học:

1. `hyperframes init` với `--example blank --resolution portrait --non-interactive --skip-transcribe`
2. Gỡ thư mục con lồng trùng tên mà CLI sinh ra (`videos/<slug>/<slug>/`)
3. Xoá `CLAUDE.md` / `AGENTS.md` mà `init` sinh ra trong thư mục video (trùng với bản ở root)
4. Copy `scripts/sync-channel.mjs` + `scripts/generate-vo.mjs` từ project tham chiếu
5. Nối các npm script `sync-channel` + hook `predev` / `precheck` / `prerender` / `prepublish`
   vào `package.json`, kèm `dependencies` của video tham chiếu (`edge-tts-universal`)

Sau khi scaffold xong, cài dependencies trước khi sinh VO:

```bash
cd videos/<slug>
npm install
```

Nếu script lỗi hoặc môi trường không cho chạy, xem `references/scaffold-manual.md`.

---

### 3. Sinh voiceover (Voiceover Generation)

Sửa `videos/<slug>/scripts/generate-vo.mjs`:

- `LINES` - 12 dòng kịch bản đã chốt (áp phiên âm TTS nếu cần, xem bước 1).
- **Giữ nguyên** cách tính `REPO_ROOT` (đọc `.env` **dùng chung ở root**) - không tạo `.env`
  riêng cho video mới.
- **Giữ nguyên** việc đọc giọng đọc lấy từ `.env`, **không hardcode** giọng khác trong script.

#### Các TTS Provider được hỗ trợ:

| `TTS_PROVIDER` | Cơ chế & Yêu cầu | Giọng đọc mặc định / Cấu hình |
|---|---|---|
| **`vieneu`** *(Khuyên dùng)* | Mô hình AI VieNeu TTS chạy cục bộ (ONNX, 48 kHz). Tự động gọi trực tiếp `scripts/tts_tool.py` (hoặc API `127.0.0.1:8001` nếu đang bật). Không cần internet hay API key. | `TTS_VOICE=Hải Đăng`, `Ngọc Huyền`, `Thanh Bình`, `Minh Đức`, `Thùy Dung`... |
| **`edge`** | Miễn phí từ Microsoft Edge qua thư viện `edge-tts-universal` (pure Node.js). Không cần key. | `EDGE_VOICE=vi-VN-NamMinhNeural` (nữ: `vi-VN-HoaiMyNeural`) |
| **`vbee`** | Vbee TTS API đám mây. Cần `VBEE_APP_ID` + `VBEE_ACCESS_TOKEN`. | `VBEE_VOICE_CODE=n_hanoi_male_protrainer_education_vc` |

Chạy lệnh sinh toàn bộ voiceover cho video:

```bash
cd videos/<slug>
node scripts/generate-vo.mjs
```

Script sẽ in ra `TTS provider: <tên>` và tạo ra các file `assets/vo/line-1.mp3` đến `line-12.mp3` kèm theo `assets/vo/durations.json` chứa thời lượng thật từng dòng.

---

### 4. Tính timing

Dùng đúng công thức gap đã kiểm chứng (giữ nhịp giống bản gốc), áp cho 12 dòng:

- `start[1] = 0.55`
- Trong cùng một beat (1->2, 4->5, 5->6, 7->8, 8->9, 10->11): gap = **0.3-0.35s**
- Chuyển beat (2->3, 3->4, 6->7, 9->10, 11->12): gap = **0.4-0.45s**
- `capOut(n) = start[n] + dur[n] + 0.25` (buffer trước khi dòng thoát)
- `ROOT_DURATION ≈ start[12] + dur[12] + 1.3` (outro hold), làm tròn - **phải rơi trong 30-40s**.

Nếu tổng chưa đạt 30s: **thêm câu / ví dụ** vào giải A/B hoặc vòng so sánh trực tiếp -
**không** kéo giãn gap để lấp thời gian (phá nhịp fast-cut của house style). Nếu vượt 40s:
cắt câu hoặc tăng `speed_rate`.

Ví dụ tính đầy đủ: `references/script-and-timing.md`.

---

### 5. Dựng `index.html`

Copy cấu trúc từ `videos/dev-vs-devops/index.html`, **giữ nguyên**: biến CSS `:root`, `.card`,
`.caption-line` / `.caption-line-text`, `.kw`, avatar `#arm-left` / `#arm-right` / `#mouth` (hoặc bộ ảnh Quby từ `images/`),
toàn bộ helper JS `showLine` / `pose` / `headTilt` / `talk` / glow ambient, **và khối
`@font-face` trong `<head>`**.

Quy tắc chi tiết bắt buộc đọc trước khi viết HTML - cấu trúc caption, màu keyword, font,
icon, timeline: **`references/composition.md`**.

---

### 6. Viết `BRIEF.md`

Bản rút gọn (mẫu: `videos/dev-vs-devops/BRIEF.md`) - chỉ `## Intent` (chủ đề + góc so sánh),
`## Assets` (icon, VO), `## Notes` (nhịp kịch bản). Trỏ sang `../../DESIGN.md` cho phần dùng chung.

---

### 7. Kiểm tra

```bash
cd videos/<slug>
npm run check
```

Sửa hết error/warning. Chụp snapshot kiểm tra trực quan:

```bash
hyperframes snapshot . --frames 7
```

Xem `snapshots/contact-sheet.jpg` để review tổng thể trước khi render.

> `npm run dev` là **server chạy dài**, không phải lệnh one-shot - chạy nền, đừng chạy foreground rồi chờ nó kết thúc.

---

### 8. Cập nhật README

Thêm một dòng vào bảng "Các video hiện có trong repo" ở `README.md` (root) nếu cần.

---

### 9. Render

Nếu `AUTO_CREATE_VIDEO=0`: hỏi người dùng có render ngay không. Nếu `=1`: chạy luôn.

```bash
cd videos/<slug>
npm run render
```

Xác nhận file MP4 đã xuất hiện trong `renders/` trước khi tiến hành bước tiếp theo.

---

### 10. Copy bản hoàn chỉnh sang `E:\Video\Videos\` (Giữ lại source)

> [!CRITICAL]
> Sau khi render ra bản video hoàn chỉnh nhất:
> 1. Copy file video hoàn chỉnh sang `E:\Video\Videos\<slug>.mp4`:
>    ```powershell
>    Copy-Item "renders\<file_name>.mp4" "E:\Video\Videos\<slug>.mp4" -Force
>    ```
> 2. Kiểm tra xác nhận file tại `E:\Video\Videos\<slug>.mp4` đã tồn tại an toàn với đúng kích thước.
> 3. **Giữ lại** thư mục source `E:\Video\auto-compare-video\videos\<slug>\` để tiện chỉnh sửa hoặc render lại khi cần (chỉ xóa khi người dùng yêu cầu cụ thể).

---

## Hệ thống TTS Tự động (`scripts/tts_tool.py` & `.opencode/tool/tts.ts`)

### 1. Script Python CLI (`scripts/tts_tool.py`)

```bash
python scripts/tts_tool.py "<Nội dung văn bản>" "<Đường dẫn file .wav>" [Tên giọng đọc]
```

- **Tham số 1**: Nội dung cần đọc.
- **Tham số 2**: Đường dẫn file đầu ra (tự động tạo thư mục nếu chưa có).
- **Tham số 3** *(Tùy chọn)*: Tên giọng đọc. Nếu bỏ trống, script tự động lấy từ biến `TTS_VOICE` trong file `.env`.

### 2. Custom Tool OpenCode (`.opencode/tool/tts.ts`)

File [`.opencode/tool/tts.ts`](file:///e:/Video/.opencode/tool/tts.ts) cung cấp tool `generate_audio`:
- **Input schema**: `{ text: string, output_path: string, voice?: string }`
- **Execution**: Tự động thực thi shell command gọi `scripts/tts_tool.py`.

### 3. Danh sách giọng đọc VieNeu có sẵn:

| Tên giọng | Giới tính | Miền | Phong cách | Ghi chú |
|---|---|---|---|---|
| **Hải Đăng** | Nam | Bắc | Tự nhiên | Giọng mặc định trong `.env` |
| **Ngọc Huyền** / **Ngoc** | Nữ | Bắc | Tự nhiên | |
| **Trúc Ly** | Nữ | Bắc | Tự nhiên | |
| **Mai Anh** | Nữ | Bắc | Tin tức | |
| **Thiện Minh** | Nam | Bắc | Kể chuyện | |
| **Thiền Tâm Đức** | Nam | Bắc | Kể chuyện | |
| **Minh Đức** | Nam | Bắc | Tin tức | |
| **Phạm Tuyên** | Nam | Bắc | Tự nhiên | |
| **Thanh Bình** | Nam | Bắc | Kể chuyện | |
| **Ngọc Linh** | Nữ | Bắc | Kể chuyện | |
| **Đoan Trang** | Nữ | Bắc | Tự nhiên | |
| **Quỳnh Anh** | Nữ | Bắc | Đọc truyện | |
| **Thùy Dung** | Nữ | Nam | Tin tức | |
| **Thái Sơn** | Nam | Nam | Kể chuyện | |
| **Xuân Vĩnh** | Nam | Nam | Tự nhiên | |
| **Thục Đoan** | Nữ | Nam | Kể chuyện | |
| **Minh Triết** | Nam | Nam | Tin tức | |
| **Mỹ Duyên** | Nữ | Nam | Đọc truyện | |
| **Đức Trí** | Nam | Nam | Đọc truyện | |
| **Kim Thanh** | Nữ | Nam | Đọc truyện | |
| **Adam** | Nam | Nam | Tự nhiên | |
| **Quang Sơn** | Nam | Trung | Tự nhiên | |
| **Ngọc Trân** | Nữ | Trung | Tự nhiên | |

---

## Ràng buộc - KHÔNG làm

- **Không** sửa `DESIGN.md` hay layout 3-zone - mọi video trong series dùng chung nguyên vẹn.
- **Không** tạo `.env` riêng cho video mới - luôn dùng `.env` ở root repo.
- **Không** commit `.env` hay in `VBEE_ACCESS_TOKEN` ra output/log.
- **Không** thêm `CLAUDE.md` / `AGENTS.md` riêng trong `videos/<slug>/`.
- **Không** đổi độ dài ra ngoài 30-40s mà không hỏi lại (trừ khi `AUTO_CREATE_VIDEO=1`).
- **Không** quên `scripts/sync-channel.mjs` + wiring `pre*` trong `package.json` (bước 2).
- **Không** dùng `<link>` Google Fonts (lint `google_fonts_import`) hay bỏ trống `@font-face` - dấu tiếng Việt sẽ vỡ.
- **Không** dùng `Math.random()` / `Date.now()` / network fetch trong composition - render phải tất định.
- **Không** hardcode `voice_code`, `EDGE_VOICE`, `TTS_VOICE`, `TTS_PROVIDER` hay `CHANNEL` trực tiếp trong script/HTML - tất cả đọc từ `.env` ở root.
