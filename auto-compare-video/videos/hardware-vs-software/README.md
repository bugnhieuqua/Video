# Video So Sánh: Hardware vs Software (Máy Tính)

Video so sánh trực quan và chuyên sâu giữa **Hardware (Phần cứng)** và **Software (Phần mềm)** của máy tính theo layout 3-zone, tuân thủ tiêu chuẩn repo và kịch bản `maytinh.md`.

---

## 1. Thông Số Kỹ Thuật

- **Định dạng:** 1080 × 1920 (Vertical 9:16), 30 fps
- **Thời lượng:** ~241 giây (~4.0 phút, 45 dòng kịch bản đầy đủ)
- **Engine kết xuất:** HyperFrames (v0.7.58) + GSAP Timeline
- **Chuẩn màu sắc:** WCAG AA (59/59 contrast check passed, tỷ lệ tương phản > 4.5:1)
- **Nền video:** Pastel hồng nhạt `#FFE4EC`
- **Caption Box:** Vàng nhạt `#FFF6C9`, viền `#FFE082`, chữ `#1A1A1A`, highlight `#c2185b`

---

## 2. Nhân Vật Host (Quby - Qu Bỉ Chibi)

Bộ 6 tư thế trong suốt (transparent PNG 500×600) được trích xuất bằng thuật toán BFS flood-fill bảo toàn thân trắng và má hồng:
- `assets/quby_neutral.png`: Biểu cảm trung tính, chào hỏi, kết luận
- `assets/quby_point_left.png`: Chỉ tay sang khung Hardware
- `assets/quby_point_right.png`: Chỉ tay sang khung Software
- `assets/quby_point_down.png`: Chỉ tay xuống khu vực linh kiện hoạt động
- `assets/quby_shrug.png`: Nhún vai tò mò / so sánh sự khác biệt
- `assets/quby_nod.png`: Gật đầu chào tạm biệt ở câu kết

---

## 3. Hệ Thống Minh Họa Trực Quan (15 Ví Dụ Độc Lập)

Mỗi ví dụ là một minh họa vector sắc nét (360×360 PNG) với viền bo góc, phong cách pastel đồng bộ:

### Hardware (7 ví dụ):
1. `ex_hw_cpu.png`: Bộ vi xử lý CPU chip với chân socket và đường mạch
2. `ex_hw_ram.png`: Thanh bộ nhớ DDR RAM đa nhiệm
3. `ex_hw_ssd.png`: Ổ lưu trữ NVMe SSD & SATA
4. `ex_hw_gpu.png`: Card đồ họa rời tản nhiệt 2 quạt
5. `ex_hw_monitor.png`: Màn hình viền mỏng hiển thị desktop
6. `ex_hw_keyboard.png`: Bàn phím cơ pastel & chuột công thái học
7. `ex_hw_mainboard.png`: Bo mạch chủ kết nối linh kiện

### Software (8 ví dụ):
8. `ex_sw_windows.png`: Giao diện hệ điều hành Windows & Start Menu
9. `ex_sw_chrome.png`: Trình duyệt web Chrome với tab và thanh địa chỉ
10. `ex_sw_word.png`: Trình soạn thảo văn bản Microsoft Word
11. `ex_sw_photoshop.png`: Phần mềm thiết kế đồ họa Adobe Photoshop
12. `ex_sw_game.png`: Giao diện game MOBA / Esports
13. `ex_sw_zalo.png`: Ứng dụng nhắn tin Zalo
14. `ex_sw_spotify.png`: Ứng dụng phát nhạc Spotify & sóng âm equalizer
15. `ex_sw_driver.png`: Phần mềm điều khiển phần cứng (Driver máy in)

---

## 4. Voiceover (TTS)

- **Provider:** Microsoft Edge TTS
- **Voice:** `vi-VN-NamMinhNeural` (Giọng Nam trầm ấm, rõ ràng)
- **Số lượng audio:** 45 file tương ứng 45 dòng thoại (`assets/vo/line-1.mp3` → `line-45.mp3`)
- **Tệp duration:** `assets/vo/durations.json` đồng bộ thời lượng chính xác từng dòng

---

## 5. Lệnh Thao Tác

```bash
# Xem trước qua dev server
npm run dev

# Kiểm tra chất lượng (Schema, Motion, Layout, WCAG Contrast)
npm run check

# Render ra video MP4
npm run render
```
