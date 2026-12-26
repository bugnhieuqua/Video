# -*- coding: utf-8 -*-
"""Generate 28 Vietnamese voiceover lines from plan.md using local VieNeu-TTS-v3-Turbo.
Reads TTS_VOICE / VIENEU_VOICE from repo-root .env (auto-compare-video/.env).
Measures real durations using ffprobe (PATH or FFPROBE_PATH) and writes assets/vo/durations.json.
"""
import json
import os
import re
import subprocess
import sys

sys.stdout.reconfigure(encoding="utf-8")
sys.stderr.reconfigure(encoding="utf-8")

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
VIDEO_ROOT = os.path.dirname(SCRIPT_DIR)
REPO_ROOT = os.path.abspath(os.path.join(VIDEO_ROOT, "..", ".."))
OUT_DIR = os.path.join(VIDEO_ROOT, "assets", "vo")
os.makedirs(OUT_DIR, exist_ok=True)

import shutil
FFPROBE = (
    os.environ.get("FFPROBE_PATH")
    or shutil.which("ffprobe")
    or next((p for p in [r"E:\Video\ffmpeg\bin\ffprobe.exe", r"C:\ffmpeg\bin\ffprobe.exe"] if os.path.exists(p)), "ffprobe")
)


def load_env(path):
    env = {}
    if not os.path.exists(path):
        return env
    with open(path, "r", encoding="utf-8") as f:
        for line in f:
            s = line.strip()
            if not s or s.startswith("#"):
                continue
            m = re.match(r"^([A-Z_]+)=(.*)$", s)
            if m:
                env[m.group(1)] = m.group(2).strip()
    return env


ENV = load_env(os.path.join(REPO_ROOT, ".env"))
VOICE_NAME = ENV.get("TTS_VOICE") or ENV.get("VIENEU_VOICE") or "Thục Đoan"

# Exact 28 lines from plan.md, keeping "mình – các bạn".
# Light phonetic normalization only where TTS reads numbers/symbols better.
LINES = [
    (1, 'Nếu đặt nhẹ tay lên ngực trái của một em bé mầm non, các bạn sẽ cảm nhận được một "động cơ" đập rộn ràng không ngừng nghỉ.'),
    (2, 'Hôm nay, mình sẽ cùng các bạn khám phá về Trái tim trong môn Sinh lý học trẻ em mầm non nhé!'),
    (3, 'Chúng ta sẽ đi qua bốn mảnh ghép cốt lõi: hình thể, cấu tạo cơ tim, nhịp đập và cách chăm sóc trẻ ngay trên lớp.'),
    (4, 'Bắt đầu từ câu hỏi đầu tiên: trái tim của một em bé nhỏ bé đến mức nào và nằm ở đâu trong lồng ngực?'),
    (5, 'Kích thước trái tim luôn xấp xỉ nắm tay của chính bé; lúc mới chào đời, tim nặng khoảng 20 đến 25 gam, chiếm gần không phẩy chín phần trăm trọng lượng cơ thể.'),
    (6, 'Hai năm đầu đời là giai đoạn trái tim tăng trưởng mạnh mẽ nhất cả về chiều dài lẫn dung tích để theo kịp đà lớn của bé.'),
    (7, 'Điều thú vị là ở trẻ sơ sinh, trái tim có dáng hơi tròn và nằm gần như nằm ngang do cơ hoành còn đẩy lên cao.'),
    (8, 'Khi bé gần tròn 1 tuổi và bắt đầu tập đi, trọng lực cùng nhịp thở mới kéo trái tim xoay chéo, nghiêng dần về bên trái.'),
    (9, 'Từ 4 tuổi trở đi, phổi và lồng ngực nở rộng giúp cơ hoành hạ thấp, đưa trái tim vào vị trí thẳng, mỏm chếch trái ổn định.'),
    (10, 'Nắm rõ sự dịch chuyển này giúp ta thấy trái tim trẻ không đứng yên mà liên tục thích nghi theo từng mốc vận động.'),
    (11, 'Bước sang phần hai về cấu tạo: dù rất nhỏ, tim trẻ vẫn trọn vẹn bốn ngăn gồm hai tâm nhĩ ở trên và hai tâm thất ở dưới.'),
    (12, 'Xen giữa các ngăn và gốc mạch máu là hệ thống van tim đóng mở nhịp nhàng, giữ cho dòng máu luôn chảy theo một chiều duy nhất.'),
    (13, 'Đặc điểm riêng của trẻ nhỏ là vách tim còn mỏng, các sợi cơ tim ngắn và mô đàn hồi giữa các thớ cơ vẫn đang tiếp tục hoàn thiện.'),
    (14, 'Bù lại, mạng lưới mạch máu nuôi dưỡng cơ tim trẻ lại vô cùng dày đặc, đảm bảo nguồn dinh dưỡng dồi dào cho tim làm việc liên tục.'),
    (15, 'Vì thành cơ còn mỏng nên lực co bóp mỗi nhịp còn nhẹ; vậy trái tim làm cách nào để bơm đủ máu nuôi cả cơ thể đang lớn?'),
    (16, 'Câu trả lời nằm ở phần ba: để đáp ứng nhu cầu ô xi và chuyển hóa rất cao, trái tim trẻ mầm non chọn cách tăng tốc độ nhịp đập.'),
    (17, 'Ở trẻ sơ sinh, tim đập tới 140 đến 160 lần mỗi phút; khi bé được 1 tuổi, tần số này giữ quanh mức 120 đến 130 lần mỗi phút.'),
    (18, 'Lên đến lớp mẫu giáo lớn 5 đến 6 tuổi, cơ tim khỏe dần lên nên nhịp đập dịu xuống còn khoảng 95 đến 100 lần mỗi phút.'),
    (19, 'Nhờ nhịp đập nhanh cùng quãng đường mạch máu ngắn, một vòng tuần hoàn trọn vẹn ở trẻ 3 tuổi chỉ mất khoảng 15 giây.'),
    (20, 'Một điểm cực kỳ quan trọng là nhịp tim trẻ rất dễ dao động: chỉ cần khóc to, sốt, xúc động hay chạy nhảy là nhịp tăng vọt ngay.'),
    (21, 'Chính vì thế, muốn đếm mạch chính xác cho bé, người chăm sóc cần đo lúc bé đang ngủ hoặc nằm chơi thật yên tĩnh.'),
    (22, 'Vậy từ những đặc điểm sinh lý vừa rồi, giáo viên mầm non cần vận dụng bốn nguyên tắc vàng nào vào thực tế lớp học?'),
    (23, 'Thứ nhất, tổ chức hoạt động thể chất vừa sức, luôn xen kẽ trò chơi vận động mạnh với khoảng nghỉ tĩnh để cơ tim trẻ kịp hồi phục.'),
    (24, 'Thứ hai, giữ phòng học luôn thoáng khí giàu ô xi và chọn trang phục rộng rãi, tuyệt đối không mặc đồ bó chặt vùng ngực bé.'),
    (25, 'Thứ ba, tạo bầu không khí vui vẻ, an toàn, hạn chế la mắng gây hoảng sợ vì căng thẳng cảm xúc làm tim trẻ đập dồn dập quá tải.'),
    (26, 'Thứ tư, quan sát sắc mặt trẻ thường xuyên; nếu thấy bé thở gấp, vã mồ hôi nhiều hay mệt bất thường, cần cho bé dừng nghỉ ngay lập tức.'),
    (27, 'Hiểu đúng nhịp đập trái tim nhỏ bé chính là chìa khóa giúp mỗi giờ chơi, giờ học ở trường mầm non đều an toàn và khoa học.'),
    (28, 'Cảm ơn các bạn đã lắng nghe đến cuối video! Nếu thấy hữu ích, hãy đón xem tập tiếp theo cùng mình khám phá tiếp Hệ tuần hoàn nhé!'),
]


def measure_duration(path):
    res = subprocess.run(
        [
            FFPROBE,
            "-v", "error",
            "-show_entries", "format=duration",
            "-of", "default=noprint_wrappers=1:nokey=1",
            path,
        ],
        capture_output=True,
        text=True,
        check=True,
    )
    return round(float(res.stdout.strip()), 3)


def main():
    from vieneu import Vieneu

    print(f"[*] Loading VieNeu-TTS-v3-Turbo | Voice from .env: '{VOICE_NAME}'")
    tts = Vieneu()
    vdata = tts.get_preset_voice(VOICE_NAME)

    only = None
    if len(sys.argv) > 1:
        only = {int(x) for x in sys.argv[1:]}

    dur_path = os.path.join(OUT_DIR, "durations.json")
    durations = {}
    if os.path.exists(dur_path):
        with open(dur_path, "r", encoding="utf-8") as f:
            durations = json.load(f)

    total = 0.0
    for idx, text in LINES:
        key = f"line-{idx:02d}"
        out_path = os.path.join(OUT_DIR, f"{key}.wav")
        if only is not None and idx not in only:
            continue
        if only is None and os.path.exists(out_path) and os.path.getsize(out_path) > 4000:
            dur = measure_duration(out_path)
            durations[key] = dur
            total += dur
            print(f"[SKIP] {key}: {dur:.3f}s (exists)")
            continue
        print(f"[*] Synthesizing {key} ...", flush=True)
        audio = tts.infer(text=text, voice=vdata)
        tts.save(audio, out_path)
        dur = measure_duration(out_path)
        durations[key] = dur
        total += dur
        print(f"[OK] {key}: {dur:.3f}s ({os.path.getsize(out_path):,} bytes)", flush=True)

    # Sort keys and compute full total
    ordered = {f"line-{i:02d}": durations[f"line-{i:02d}"] for i in range(1, 29) if f"line-{i:02d}" in durations}
    with open(dur_path, "w", encoding="utf-8") as f:
        json.dump(ordered, f, indent=2, ensure_ascii=False)

    print(f"[DONE] Saved {len(ordered)} durations -> {dur_path} | Sum speech = {sum(ordered.values()):.2f}s")


if __name__ == "__main__":
    main()
