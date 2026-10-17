# DESIGN: LỐP vs NHƯ

## MÀU SẮC
- Nền tổng thể: #FFE4E1 (hồng nhẹ)
- Khung TRÁI (Lốp): #C1CDC1 (xám xanh nhạt)
- Khung PHẢI (Như): #FF9999 (hồng đậm)
- Chữ trên khung: #1A1A1A (đen)
- VS badge: giữ nguyên theo template
- Caption: giữ nguyên theo template

## ẢNH CẦN CHUẨN BỊ

### Khung trái (Lốp)
- Nền: #d3ffd3ff (xám xanh nhạt)
- Kích thước: 400×680px (khớp khung template)
- Đặt ảnh lốp ở giữa khung, không tràn viền

### Khung phải (Như)
- File: `card_right_nhu.png`
- Nguồn: lop-vs-nhu\assets\vo `nhu.png` — ảnh nhân vật Như
- Nền: #FF9999 (hồng đậm)
- Kích thước: 400×680px (khớp khung template)
- Đặt ảnh Như ở giữa khung, không tràn viền
- Cách làm: đặt `nhu.png` lên trên nền #FF9999, crop vừa khung 400×680

## GHI CHÚ KỸ THUẬT
1. Nền #FFE4E1 thay cho --bg mặc định trong DESIGN.md gốc.
2. Khung trái #C1CDC1, khung phải #FF9999 thay cho --panel.
3. Chữ trong khung dùng màu đen #1A1A1A.
4. Font Be Vietnam Pro theo template gốc.
5. Ảnh host PNG nền trong suốt (đã có 4 ảnh).

## TRẠNG THÁI ẢNH
- [x] `nhu.png` — ảnh nhân vật Như (gốc, nền trong suốt)
- [x] `card_left_tire.png` — lốp xe trên nền #C1CDC1 (400×680)
- [x] `card_right_nhu.png` — Như trên nền #FF9999 (400×680)
- [x] `host_neutral.png` — đã có
- [x] `host_point_left.png` — đã có
- [x] `host_point_right.png` — đã có
- [x] `host_shrug.png` — đã có