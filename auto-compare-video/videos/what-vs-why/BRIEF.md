---
workflow: general-video
flow: companion
storyboard: no
message: "So sánh What vs Why — Quby Host, kết thúc cắt ngang (hard cut to black)"
destination: tiktok
aspect: 1080x1920
language: vi
length: 13.3s
---

## Intent

Video ngắn (bait) trong series "so sánh / phân biệt kiến thức" (layout 3-zone xem `../../DESIGN.md`).

- Cặp so sánh: **WHAT vs WHY**
- Nhân vật host: Bé Quby (Qu Bỉ chibi) — cùng host với `../di-lac-vs-di-nham-duong/`.
- Điểm nhấn: cắt ngang đột ngột ngay giữa câu "Why có nghĩa là tại..." → màn hình **đen xì**
  + tiếng đĩa than gãy, không fade-out, không lời thoại thêm.

## Assets

- Card trái **WHAT**: khung trắng, viền `#37E6C4`, icon dấu hỏi vẽ SVG inline (không ảnh ngoài).
- Card phải **WHY**: khung trắng, viền `#FF4FA3`, icon dấu hỏi vẽ SVG inline.
- Host: bộ 5 tư thế Quby chibi nền trong suốt (`assets/host/quby_*.png`).
  Plan yêu cầu `shrug` nhưng Quby không có tư thế đó — thay bằng `neutral` + chuyển động
  nhún vai (hop + tilt) trong timeline.
- Ảnh ví dụ: chiếc điện thoại vẽ SVG inline (`#ex-phone`) hiện ở đáy zone caption khi tới
  chữ "Ví dụ" (thay cho `ex_what_phone.png` — repo không có sẵn pipeline tạo ảnh AI).
- Audio: TTS theo `TTS_PROVIDER` trong `.env` root (mặc định `edge`, giọng `EDGE_VOICE` =
  `vi-VN-NamMinhNeural` — nam); 5 clip tại `assets/vo/line-1..5.mp3`.
- SFX + BGM: tổng hợp tại chỗ bằng `scripts/generate-sfx.mjs` (ffmpeg) → `assets/sfx/`:
  `bgm_light.mp3`, `whoosh.mp3`, `pop.mp3`, `record_scratch.mp3`.

## Notes

- **Nhịp "vừa"**: `generate-vo.mjs` đọc chậm hơn một chút (-10%, riêng dòng 5 là -20%) rồi
  `tightenSilence()` cắt khoảng lặng đầu/đuôi và nén khoảng nghỉ nội bộ dài (đoạn nghỉ ~0.85s
  giữa "What là cái gì." và "Ví dụ:" trong dòng 3 bị nén lại) → tổng ~13.3s, không có dead air.
  Lưu ý: Edge TTS để lại hơi thở nền ~-40dB trong khoảng nghỉ dài, nên ngưỡng nén nội bộ là -40dB
  (ngưỡng -45dB sẽ bỏ sót).
- Nhịp 5 dòng (gap giữa các beat 0.58–0.93s):
  - Dòng 1 (0.55s, 1.07s): "Đây là What." → khung WHAT trượt vào từ trái + nháy sáng (`whoosh`), Quby chỉ trái.
  - Dòng 2 (2.2s, 1.18s): "Đây là Why." → khung WHY trượt vào từ phải + VS badge pop (`whoosh`), Quby chỉ phải.
  - Dòng 3 (4.0s, 4.10s): "What là cái gì. Ví dụ: Đây là một chiếc điện thoại." → ảnh điện thoại
    scale-in ở nhịp "Ví dụ" (5.5s, `pop`).
  - Dòng 4 (8.95s, 1.37s): "Còn đây là Why." → nhấn mạnh khung WHY lần nữa (`pop`), Quby chỉ phải.
  - Dòng 5 (11.25s, 1.45s): "Why có nghĩa là tại..." (đọc chậm) → Quby nhún vai, dấu "..." hiện dần từ 12.15s.
- **Cắt ngang ở 12.704s**: overlay `#cut-black` bật tức thì (`tl.set`, không tween), BGM tắt
  (clip `data-duration` kết thúc đúng lúc cắt), `record_scratch.mp3` phát trên nền đen tới hết.
  Dòng 5 giữ đuôi lặng = 0 (`tailKeep: 0`) nên âm thanh kết thúc "cụt".
- Tổng thời lượng `ROOT_DURATION = 13.3s` (video bait, ngắn hơn 30-40s chuẩn của series).
