Video được thiết kế theo dạng **Kinetic Typography (Chữ động)** bằng Remotion, không có nhân vật (Quby), không so sánh. Phong cách hình ảnh mang màu sắc trang nghiêm, hào hùng (Đỏ, Vàng, Trắng, Ánh sáng vàng rực rỡ).

---

# 🎬 KỊCH BẢN VIDEO: ĐẠI HỘI XIII - KHÁT VỌNG VƯƠN XA

**Thời lượng:** 60 giây
**Công cụ:**

- **Auto Video (HyperFrames):** Tạo Voiceover (TTS) + Tải ảnh tư liệu.
- **Remotion:** Dựng layout, chạy chữ (Kinetic Typography), chèn ảnh và render.

| Cảnh  | Thời gian | Lời thoại (Voiceover - Giọng Nam truyền cảm)                                                                                                             | Chữ hiển thị (Text)                                       | Hình ảnh / Hiệu ứng (Remotion)                                                                  |
| :---: | :-------: | -------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| **1** | 0s - 12s  | "Chào mừng bạn đến với trang sử hào hùng của dân tộc. Đại hội đại biểu toàn quốc lần thứ XIII của Đảng Cộng sản Việt Nam."                               | **ĐẠI HỘI XIII**<br>Mốc son lịch sử                       | Chữ ĐẠI HỘI XIII màu vàng 3D bật lên giữa màn hình. Nền tối, ánh sáng đỏ vàng rực rỡ.           |
| **2** | 12s - 25s | "Diễn ra từ ngày 25 tháng 1 đến mùng 1 tháng 2 năm 2021 tại Thủ đô Hà Nội. Đại hội đánh dấu một bước ngoặt quan trọng trên con đường phát triển."        | **25/01/2021 - 01/02/2021**<br>Thủ đô Hà Nội              | Dòng thời gian (Timeline) chạy ngang. Hình ảnh mờ (parallax) về Hà Nội và cờ Đảng.              |
| **3** | 25s - 38s | "Với chủ đề: Tăng cường xây dựng, chỉnh đốn Đảng. Đại hội đã đề ra những mục tiêu chiến lược, đưa đất nước bước vào kỷ nguyên mới."                      | **TĂNG CƯỜNG XÂY DỰNG ĐẢNG**<br>Đề ra mục tiêu chiến lược | Chữ hiện lên dạng gõ phím (Typewriter). Các khối hộp (box) chứa từ khóa trượt vào.              |
| **4** | 38s - 50s | "Khát vọng phát triển đất nước phồn vinh, hạnh phúc. Phấn đấu đến năm 2025, 2030 và tầm nhìn 2045, Việt Nam sẽ trở thành nước phát triển, thu nhập cao." | **KHÁT VỌNG PHỒN VINH**<br>2025 - 2030 - 2045             | Các mốc thời gian 2025, 2030, 2045 nhảy số (Data visualization). Ánh sáng tỏa ra từ các con số. |
| **5** | 50s - 60s | "Đại hội XIII - Khơi dậy ý chí, khát vọng và sức mạnh đại đoàn kết toàn dân tộc. Vì một Việt Nam hùng cường và thịnh vượng!"                             | **ĐẠI ĐOÀN KẾT**<br>_Vì một Việt Nam hùng cường_          | Chữ ĐẠI ĐOÀN KẾT sáng rực. Hình ảnh cờ Tổ quốc tung bay, mờ dần (Fade out).                     |

---

### 🤖 CÂU LỆNH DÀNH CHO AGENT (Copy & Gửi)

Bạn hãy mở **Antigravity / OpenCode** và gửi câu lệnh sau để AI tự động thực thi kịch bản này:

```text
Hãy thực thi quy trình tạo video MV 1 phút về "Đại hội XIII (Lịch sử Đảng)". Video thuần chữ (Kinetic Typography), KHÔNG CÓ NHÂN VẬT QUBY, không so sánh. Kết hợp Auto Video (HyperFrames) và Remotion.

Quy trình thực hiện:
1. (Auto Video) Sử dụng VieNeu-TTS (giọng Nam truyền cảm) để tạo 5 file âm thanh cho 5 đoạn lời thoại (vo_1.wav -> vo_5.wav).
   * Lưu ý quan trọng: Cắt sạch khoảng lặng (silence) ở đầu/cuối mỗi file để giọng đọc liền mạch, không bị ngắt quãng. Copy 5 file này vào thư mục `public/audio/` của Remotion.
2. (Auto Video) Tải các ảnh tư liệu liên quan đến Đại hội XIII, cờ Đảng, Hà Nội từ Pinterest. Lưu vào `public/images/`. (Nếu cần xóa nền, hãy dùng rembg).
3. (Remotion) Viết code React (`.tsx`) để dựng video với bố cục: Nền tối (Dark theme) với ánh sáng Đỏ/Vàng trang nghiêm. Hiệu ứng chữ (Kinetic Typography) xuất hiện nảy lên (spring), gõ phím (typewriter) hoặc trượt vào khớp với thời gian của từng file âm thanh.
4. Sử dụng nhạc nền (BGM) hào hùng, sử dụng kỹ thuật sidechain/ducking để hạ nhạc nền khi có giọng đọc. Thêm hiệu ứng SFX (tiếng whoosh, tiếng gõ) cho sinh động.
5. Render ra file `dai_hoi_13.mp4` (1080x1920).
```

_(Mẹo: Đối với video lịch sử chính trị, tông màu chủ đạo nên là Đỏ đô, Vàng Gold và Trắng. Chữ nên dùng font không chân (Sans-serif) in đậm hoặc font có nét cứng cáp để toát lên vẻ trang nghiêm, đĩnh đạc)._
