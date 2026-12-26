# pyright: reportMissingImports=false, reportAttributeAccessIssue=false, reportPrivateUsage=false
import os
import sys

# Đảm bảo UTF-8 cho console Windows
if hasattr(sys.stdout, "reconfigure"):
    try:
        sys.stdout.reconfigure(encoding="utf-8")  # type: ignore[attr-defined]
    except Exception:
        pass
if hasattr(sys.stderr, "reconfigure"):
    try:
        sys.stderr.reconfigure(encoding="utf-8")  # type: ignore[attr-defined]
    except Exception:
        pass

# Đảm bảo đường dẫn tới thư mục nguồn VieNeu-TTS
current_dir = os.path.dirname(os.path.abspath(__file__))
repo_root = os.path.dirname(current_dir)

candidate_paths = [
    os.path.join(repo_root, "auto-compare-video", "VieNeu-TTS", "src"),
    os.path.join(repo_root, "auto-video", "VieNeu-TTS", "src"),
    os.path.join(repo_root, "VieNeu-TTS", "src"),
    os.path.join(current_dir, "auto-compare-video", "VieNeu-TTS", "src"),
    os.path.join(current_dir, "auto-video", "VieNeu-TTS", "src"),
    os.path.join(current_dir, "..", "auto-compare-video", "VieNeu-TTS", "src"),
    os.path.join(current_dir, "..", "VieNeu-TTS", "src"),
    r"e:\Video\auto-compare-video\VieNeu-TTS\src",
    r"e:\Video\auto-video\VieNeu-TTS\src",
]
for p in candidate_paths:
    if os.path.exists(p) and p not in sys.path:
        sys.path.insert(0, p)
        break

from dotenv import load_dotenv  # type: ignore
from vieneu import Vieneu  # type: ignore

# Tự động load biến môi trường từ file .env
load_dotenv(os.path.join(repo_root, ".env"))
load_dotenv(os.path.join(repo_root, "auto-compare-video", ".env"))
load_dotenv()

# Bảng ánh xạ các tên giọng đọc phổ biến (không dấu, viết tắt, hoặc tên ngắn)
VOICE_ALIASES: dict[str, str] = {
    "ngoc": "Ngọc Huyền",
    "ngọc": "Ngọc Huyền",
    "ngoc huyen": "Ngọc Huyền",
    "ngọc huyền": "Ngọc Huyền",
    "binh": "Thanh Bình",
    "bình": "Thanh Bình",
    "thanh binh": "Thanh Bình",
    "thanh bình": "Thanh Bình",
    "hai dang": "Hải Đăng",
    "hải đăng": "Hải Đăng",
    "truc ly": "Trúc Ly",
    "trúc ly": "Trúc Ly",
    "mai anh": "Mai Anh",
    "thien minh": "Thiện Minh",
    "thiện minh": "Thiện Minh",
    "minh duc": "Minh Đức",
    "minh đức": "Minh Đức",
    "thien tam duc": "Thiền Tâm Đức",
    "thiền tâm đức": "Thiền Tâm Đức",
    "quang son": "Quang Sơn",
    "quang sơn": "Quang Sơn",
    "ngoc tran": "Ngọc Trân",
    "ngọc trân": "Ngọc Trân",
    "ngoc linh": "Ngọc Linh",
    "ngọc linh": "Ngọc Linh",
    "pham tuyen": "Phạm Tuyên",
    "phạm tuyên": "Phạm Tuyên",
    "thai son": "Thái Sơn",
    "thái sơn": "Thái Sơn",
    "xuan vinh": "Xuân Vĩnh",
    "xuân vĩnh": "Xuân Vĩnh",
    "doan trang": "Đoan Trang",
    "đoan trang": "Đoan Trang",
    "thuc doan": "Thục Đoan",
    "thục đoan": "Thục Đoan",
    "minh triet": "Minh Triết",
    "minh triết": "Minh Triết",
    "my duyen": "Mỹ Duyên",
    "mỹ duyên": "Mỹ Duyên",
    "quynh anh": "Quỳnh Anh",
    "quỳnh anh": "Quỳnh Anh",
    "duc tri": "Đức Trí",
    "đức trí": "Đức Trí",
    "kim thanh": "Kim Thanh",
    "adam": "Adam",
    "adam bua": "Adam bựa",
    "adam bựa": "Adam bựa",
    "quoc tuan": "Quốc Tuấn",
    "quốc tuấn": "Quốc Tuấn",
}


def resolve_voice_name(raw_name: str, available_voices: list[tuple]) -> str:
    """Tự động phân giải tên giọng: hỗ trợ format 'Ngoc | Binh', tên không dấu, hoặc từ khóa."""
    candidates = [p.strip() for p in raw_name.split("|") if p.strip()]
    if not candidates:
        candidates = [raw_name.strip()]

    voice_ids = [vid for _, vid in available_voices]

    for cand in candidates:
        lowered = cand.lower()

        # Khớp alias định sẵn
        if lowered in VOICE_ALIASES:
            return VOICE_ALIASES[lowered]

        # Khớp chính xác case-insensitive trong preset
        for vid in voice_ids:
            if vid.lower() == lowered:
                return vid

        # Khớp tìm kiếm chuỗi con (substring)
        for vid in voice_ids:
            if lowered in vid.lower() or vid.lower().startswith(lowered):
                return vid

    return candidates[0]


def main():
    if len(sys.argv) < 3:
        print("Sử dụng: python scripts/tts_tool.py <text> <output_path> [voice_name]")
        sys.exit(1)

    text = sys.argv[1]
    output_path = sys.argv[2]

    # Logic chọn giọng: Nếu có truyền voice_name ở tham số thứ 3 thì dùng giọng đó.
    # Nếu KHÔNG truyền, tự động lấy giọng từ biến TTS_VOICE trong file .env.
    if len(sys.argv) >= 4 and sys.argv[3].strip():
        raw_voice = sys.argv[3].strip()
    else:
        raw_voice = os.getenv("TTS_VOICE", "Hải Đăng")

    print("[*] Đang khởi tạo mô hình Vieneu TTS...")
    tts = Vieneu()

    # Lấy danh sách giọng để chuẩn hóa tên
    available_voices = tts.list_preset_voices()
    target_voice = resolve_voice_name(raw_voice, available_voices)

    try:
        print(f"[*] Đang lấy cấu hình giọng: '{target_voice}' (từ cấu hình: '{raw_voice}')...")
        voice_data = tts.get_preset_voice(target_voice)
    except Exception as e:
        print(f"[!] Lỗi không tìm thấy giọng đọc '{raw_voice}': {e}")
        try:
            print("[*] Danh sách các giọng có sẵn:")
            for desc, vid in available_voices:
                print(f"  - {vid}: {desc}")
        except Exception as list_err:
            print(f"[!] Không thể liệt kê danh sách giọng: {list_err}")
        sys.exit(1)

    print(f"[*] Đang tạo âm thanh cho văn bản: \"{text}\"...")
    audio = tts.infer(text=text, voice=voice_data)

    # Đảm bảo thư mục đầu ra tồn tại
    output_dir = os.path.dirname(output_path)
    if output_dir:
        os.makedirs(output_dir, exist_ok=True)

    print(f"[*] Đang lưu file âm thanh vào: {output_path}...")
    tts.save(audio, output_path)

    file_size = os.path.getsize(output_path) if os.path.exists(output_path) else 0
    print(f"[✓] Tạo âm thanh thành công: {output_path} ({file_size:,} bytes)")


if __name__ == "__main__":
    main()
