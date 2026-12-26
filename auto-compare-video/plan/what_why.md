Dưới đây là bản Plan duy nhất, được định dạng chuẩn xác để bạn có thể copy/paste trực tiếp vào OpenCode hoặc lưu thành file `.md` để AI tự động xử lý.

---

# VIDEO: WHAT vs WHY (CẮT NGANG)

## 1. TỔNG QUAN
- **Mục đích:** Video ngắn (bait) so sánh What và Why, kết thúc cắt ngang đột ngột tạo hiệu ứng hài hước.
- **Thời lượng:** ~15 giây.
- **Giọng đọc:** NAM (`vi-VN-NamMinhNeural`).
- **Template:** `auto-compare-video` (layout 3-zone).

## 2. NHÂN VẬT HOST
- **Nguồn:** Copy từ thư mục `di-lac-vs-di-nham-duong/assets/vo/` vào `auto-compare-video/assets/host/`.
- **Tư thế sử dụng:** `point_left`, `point_right`, `neutral`, `shrug`.

## 3. LAYOUT & MÀU SẮC
- **Zone trên:** 2 khung 400×680, VS badge giữa.
  - Trái: **WHAT** (Nền `#FFFFFF`, chữ `#1F1F1F`, viền `#37E6C4`).
  - Phải: **WHY** (Nền `#FFFFFF`, chữ `#1F1F1F`, viền `#FF4FA3`).
- **Zone giữa:** Caption — Nền vàng nhạt `#FFF6C9`, chữ `#1A1A1A`.
- **Zone dưới:** Host.
- **Nền tổng thể:** Hồng nhạt `#FFE4EC`.
- **Text nhấn:** `#FF5C8A`.
- **Font:** Be Vietnam Pro.

## 4. TTS & ÂM THANH
- **TTS:** Edge TTS (`vi-VN-NamMinhNeural`).
- **BGM:** Nhạc nền vui tươi (`bgm_light.mp3`).
- **SFX:** `whoosh.mp3` (chuyển cảnh), `pop.mp3` (caption/ảnh hiện), **`record_scratch.mp3`** (tiếng đĩa than gãy ở cuối video).

## 5. ẢNH CẦN CHUẨN BỊ (AI TẠO)
- **Cards:** `card_left_what.png`, `card_right_why.png` (Nền trắng, icon dấu hỏi).
- **Ảnh ví dụ (AI Generate):** `ex_what_phone.png` (Hình chiếc điện thoại, style flat vector, nền trong suốt).
- *Prompt mẫu cho AI:* `[Chủ thể], flat vector illustration, thick clean outlines, transparent background, centered, high resolution`.

## 6. KỊCH BẢN (5 DÒNG)

**Dòng 1**
- **Lời thoại:** "Đây là What."
- **Caption:** "ĐÂY LÀ WHAT"
- **Host:** `point_left`
- **Visual:** Khung WHAT trượt vào từ trái, sáng lên. Có tiếng `whoosh`.

**Dòng 2**
- **Lời thoại:** "Đây là Why."
- **Caption:** "ĐÂY LÀ WHY"
- **Host:** `point_right`
- **Visual:** Khung WHY trượt vào từ phải, sáng lên. Có tiếng `whoosh`.

**Dòng 3**
- **Lời thoại:** "What là cái gì. Ví dụ: Đây là một chiếc điện thoại."
- **Caption:** "WHAT = CÁI GÌ"
- **Host:** `neutral`
- **Visual:** Hiện ảnh `ex_what_phone.png` ở zone giữa (hiệu ứng scale-in + `pop.mp3`).

**Dòng 4**
- **Lời thoại:** "Còn đây là Why."
- **Caption:** "CÒN ĐÂY LÀ WHY"
- **Host:** `point_right`
- **Visual:** Quay lại nhấn mạnh khung WHY. Caption pop-up.

**Dòng 5**
- **Lời thoại:** "Why có nghĩa là tại..."
- **Caption:** "WHY = TẠI..."
- **Host:** `shrug`
- **Visual & Audio:** 
  - Giọng đọc kéo dài chữ "tại...".
  - Đột ngột màn hình **ĐEN XÌ (Hard cut to Black)**.
  - Phát tiếng **`record_scratch.mp3`**.
  - Tắt toàn bộ BGM. **Kết thúc video. Không có thêm bất kỳ hiệu ứng hay lời thoại nào.**

## 7. GHI CHÚ KỸ THUẬT
- **Hiệu ứng cắt ngang:** Không dùng fade-out ở Dòng 5. Màn hình phải tắt ngóm ngay lập tức (Black screen).
- **Đồng bộ:** File âm thanh của Dòng 5 phải bị cắt cụt (không có khoảng lặng đuôi).
- **Render:** 1080×1920 (9:16), 30fps, MP4 H.264.

---
*(Bạn hãy copy toàn bộ nội dung từ dòng "VIDEO: WHAT vs WHY" cho đến hết và gửi cho OpenCode kèm lệnh: "Hãy thực thi plan này").*