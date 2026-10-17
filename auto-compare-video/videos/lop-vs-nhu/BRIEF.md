---
workflow: general-video
flow: companion
storyboard: no
message: "So sánh Lốp vs Như — Twist bất ngờ: Như cũng là Lốp, dừng ngay sau chữ LỐP"
destination: tiktok
aspect: 1080x1920
language: vi
length: 30-35s
---

## Intent

Video so sánh trong series "so sánh / phân biệt kiến thức" (xem `../../DESIGN.md` cho hợp đồng layout/màu/font/motion 3-zone dùng chung).
Được triển khai chính xác theo kịch bản và concept tại `../../video2.md`.

Cặp so sánh: **LỐP vs NHƯ**.
- Phần Lốp: giới thiệu liền mạch, không ngắt quãng (tròn, đen, cao su, chịu tải, giảm xóc, không thể thiếu).
- Phần Như: ngập ngừng 1 nhịp (im lặng 1 giây) rồi buột ra "LỐP."
- Twist cuối: Như cũng là LỐP. Video DỪNG ngay sau chữ "LỐP".

## Assets

- Card trái: Lốp xe ô tô cao cấp vẽ bằng SVG vector đa lớp (vân lốp, mâm hợp kim, hubcap).
- Card phải: Biểu tượng chibi bạn Như đáng yêu (tóc dài, nơ hồng, mắt tròn, má hồng, ngôi sao lấp lánh).
- Nhân vật host (avatar dưới): Nữ 22 tuổi, tóc dài đen, da sáng, áo hồng + quần jeans xanh, tay cầm lốp xe (4 ảnh PNG tách nền trong suốt tại `assets/`):
  - `host_neutral.png`
  - `host_point_left.png`
  - `host_point_right.png`
  - `host_shrug.png`
- Giọng đọc: Edge TTS giọng nữ `vi-VN-HoaiMyNeural`. Dòng 9 đọc trầm, chậm, dứt khoát. 9 clip audio tại `assets/vo/line-1.mp3` đến `line-9.mp3` (dòng 8 là 1 giây im lặng).

## Notes

- Kịch bản 9 dòng bám sát `video2.md`:
  - Dòng 1: "Đây là Lốp." -> host_point_left
  - Dòng 2: "Đây là Như." -> host_point_right
  - Dòng 3: "Điểm khác nhau là gì?" -> host_shrug
  - Dòng 4: "Lốp thì tròn, màu đen, làm bằng cao su, có gai để bám đường, gắn vào bánh xe." -> host_neutral
  - Dòng 5: "Lốp dùng để chịu tải, giảm xóc, giúp xe chạy êm và bám đường tốt hơn." -> host_neutral
  - Dòng 6: "Lốp là một phần không thể thiếu của bất kỳ loại xe nào." -> host_point_left
  - Dòng 7: "Còn đây là Như, bạn ấy là..." -> host_point_right
  - Dòng 8: (IM LẶNG 1 GIÂY) -> host_shrug (caption trống)
  - Dòng 9: "LỐP." -> host_neutral (Twist kết thúc!)
- Video dừng ngay sau dòng 9 (~31.5s), không thêm gì.
