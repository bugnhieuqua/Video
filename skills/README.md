# Bộ Skills `/` (Portable Backup)

Thư mục này lưu bản sao đầy đủ của **6 skills gọi bằng dấu `/`** (tên thư mục trùng khớp với lệnh `/`) để dễ dàng gọi bằng `@skills/<tên>` và mang theo khi chuyển sang máy khác.

| Lệnh `/` | Thư mục & gọi `@` | Mô tả ngắn |
| :--- | :--- | :--- |
| `/Quby-Video` | `@skills/Quby-Video` | Video giáo dục / giới thiệu 1 khung 9:16 có Quby chibi (9 tư thế) |
| `/Quby-SS` | `@skills/Quby-SS` | Video so sánh 2 khung A vs B 9:16 có Quby chibi (6 tư thế) |
| `/Teacher-Video` | `@skills/Teacher-Video` | Video giáo dục 1 khung 9:16 có cô giáo áo dài trắng (6 tư thế) |
| `/Snap-Video` | `@skills/Snap-Video` | Video CodeSnap tối đen zoom-in/out + Terminal + ASMR phím cơ |
| `/Slide-Video` | `@skills/Slide-Video` | Dựng slide bảo vệ `.pptx` và video demo Full HD 1080p |
| `/ThuyetMinh` | `@skills/ThuyetMinh` | Viết/biên tập thuyết minh đồ án chuẩn sinh viên CNTT + `audit_ai_signs.py` |

## Tự động nhận diện trong Antigravity (không cần copy tay)

Repo đã có sẵn `.agents/skills.json` trỏ tới `"skills"`. Khi bạn `git clone` và mở đúng thư mục repo (`E:\Video` — không mở `G:\Video` cũ đã mất), Antigravity sẽ tự động nạp cả 6 skills này (gọi bằng `/` hoặc đính kèm file bằng `@skills/<tên>/SKILL.md`).

## Cài lên global cho các workspace khác (Windows PowerShell)

```powershell
git clone https://github.com/bugnhieuqua/Video.git
cd Video
.\skills\install-skills.ps1
```

Script sẽ tự copy toàn bộ 6 skills vào `%USERPROFILE%\.gemini\config\skills\` để gọi trực tiếp bằng `/` (thêm cờ `-Force` nếu muốn ghi đè bản cũ).

> Lưu ý: các file `.py` / `.mjs` trong bộ skills tự động dò `ffmpeg`/`ffprobe` từ `PATH` hoặc biến môi trường `FFMPEG_PATH` / `FFPROBE_PATH`.
