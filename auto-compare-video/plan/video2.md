# VIDEO: LỐP vs NHƯ

## MỤC TIÊU
Video ngắn so sánh 2 khái niệm, dùng template auto-compare-video (layout 3-zone).
Cặp so sánh: LỐP vs NHƯ.
Twist cuối: Như cũng là LỐP. Video DỪNG ngay sau chữ "LỐP".

## CONCEPT
- Phần Lốp: giới thiệu liền mạch, không ngắt quãng.
- Phần Như: ngập ngừng 1 nhịp (im lặng 1 giây) rồi buột ra "LỐP".
- Kết: dừng đột ngột.

## LAYOUT (theo DESIGN.md, không đổi cấu trúc)
- Zone trên (y 64-824): 2 khung 400×680, cách 40px
  - Trái: LỐP
  - Phải: NHƯ
  - VS badge ở giữa
- Zone giữa (y 840-1300): caption chạy từng dòng
- Zone dưới (y 1280-1920): host nữ cầm lốp

## NHÂN VẬT HOST (avatar dưới)
Nữ, 22 tuổi, tóc dài đen, da sáng, áo hồng + quần jeans xanh, tay cầm lốp xe.
File ảnh (xem design.md):
- host_neutral.png
- host_point_left.png
- host_point_right.png
- host_shrug.png

## KỊCH BẢN

### Dòng 1
Lời thoại: "Đây là Lốp."
Caption: "ĐÂY LÀ LỐP"
Hành động host: host_point_left

### Dòng 2
Lời thoại: "Đây là Như."
Caption: "ĐÂY LÀ NHƯ"
Hành động host: host_point_right

### Dòng 3
Lời thoại: "Điểm khác nhau là gì?"
Caption: "KHÁC NHAU CHỖ NÀO?"
Hành động host: host_shrug

### Dòng 4
Lời thoại: "Lốp thì tròn, màu đen, làm bằng cao su, có gai để bám đường, gắn vào bánh xe."
Caption: "Lốp: tròn, đen, cao su, có gai, gắn vào bánh xe"
Hành động host: host_neutral
Ghi chú: đọc liền, không ngắt

### Dòng 5
Lời thoại: "Lốp dùng để chịu tải, giảm xóc, giúp xe chạy êm và bám đường tốt hơn."
Caption: "Lốp: chịu tải, giảm xóc, chạy êm, bám đường"
Hành động host: host_neutral
Ghi chú: đọc liền, không ngắt

### Dòng 6
Lời thoại: "Lốp là một phần không thể thiếu của bất kỳ loại xe nào."
Caption: "Lốp: không thể thiếu"
Hành động host: host_point_left
Ghi chú: đọc liền, không ngắt

### Dòng 7
Lời thoại: "Còn đây là Như, bạn ấy là..."
Caption: "Còn đây là Như, bạn ấy là..."
Hành động host: host_point_right
Ghi chú: đọc chậm dần ở dấu "...", kéo dài

### Dòng 8
Lời thoại: (IM LẶNG 1 GIÂY)
Caption: (trống)
Hành động host: host_shrug
Ghi chú: không có tiếng

### Dòng 9
Lời thoại: "LỐP."
Caption: "LỐP."
Hành động host: host_neutral
Ghi chú: đọc trầm, chậm, dứt khoát

### KẾT THÚC
Dừng ngay sau dòng 9. Không thêm gì.

## TEXT TRÊN KHUNG
- Khung trái: LỐP
- Khung phải: NHƯ

## TTS
- Provider: Edge TTS
- Voice: vi-VN-HoaiMyNeural (NỮ)
- Dòng 9 "LỐP." đọc trầm, chậm hơn bình thường