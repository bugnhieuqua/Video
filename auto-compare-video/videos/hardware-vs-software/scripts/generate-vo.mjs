// Voiceover generation for "hardware-vs-software"
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const REPO_ROOT = path.resolve(ROOT, "..", "..");

const EDGE_VOICE = "vi-VN-NamMinhNeural";
const DEFAULT_RATE = "+0%";

console.log(`Voice: ${EDGE_VOICE}`);

const LINES = [
  { id: "line-1", text: "Đây là Hardware." },
  { id: "line-2", text: "Đây là Software." },
  { id: "line-3", text: "Hai thứ này tạo nên mọi chiếc máy tính trên thế giới." },
  { id: "line-4", text: "Nhưng chúng khác nhau hoàn toàn. Cùng tìm hiểu nhé." },
  { id: "line-5", text: "Hardware là phần cứng. Là tất cả những gì bạn có thể chạm, cầm, nhìn thấy." },
  { id: "line-6", text: "Nó là cơ thể vật lý của máy tính. Không có hardware, máy tính không tồn tại." },
  { id: "line-7", text: "Ví dụ đầu tiên: CPU. Bộ xử lý trung tâm. Đây là bộ não của máy tính." },
  { id: "line-8", text: "RAM. Bộ nhớ tạm thời. Giúp máy chạy nhanh, mở nhiều app cùng lúc." },
  { id: "line-9", text: "Ổ cứng SSD. Nơi lưu trữ dữ liệu lâu dài. Ảnh, video, tài liệu đều ở đây." },
  { id: "line-10", text: "Card đồ họa GPU. Xử lý hình ảnh, video, và game." },
  { id: "line-11", text: "Màn hình, bàn phím, chuột. Là cách bạn giao tiếp với máy." },
  { id: "line-12", text: "Tất cả đều là hardware. Cứng, thật, và có khối lượng." },
  { id: "line-13", text: "Software là phần mềm. Là những thứ bạn không thể chạm vào." },
  { id: "line-14", text: "Nó là tập hợp các câu lệnh, chương trình, và dữ liệu." },
  { id: "line-15", text: "Nếu hardware là cơ thể, thì software là linh hồn, là suy nghĩ." },
  { id: "line-16", text: "Ví dụ đầu tiên: hệ điều hành Windows. Quản lý toàn bộ máy tính." },
  { id: "line-17", text: "Trình duyệt Chrome. Dùng để lướt web, xem YouTube, tra Google." },
  { id: "line-18", text: "Microsoft Word. Soạn thảo văn bản, làm báo cáo, viết luận." },
  { id: "line-19", text: "Photoshop. Chỉnh sửa ảnh, thiết kế đồ họa." },
  { id: "line-20", text: "Và cả game nữa. Game cũng là software. Ví dụ Liên Minh Huyền Thoại." },
  { id: "line-21", text: "Zalo, Spotify, ChatGPT. Tất cả đều là software." },
  { id: "line-22", text: "Mềm, vô hình, nhưng điều khiển mọi thứ." },
  { id: "line-23", text: "Vậy hardware và software có mối quan hệ thế nào?" },
  { id: "line-24", text: "Hardware không chạy được nếu không có software." },
  { id: "line-25", text: "Một CPU mạnh đến đâu cũng vô dụng nếu không có hệ điều hành." },
  { id: "line-26", text: "Ngược lại, software không tồn tại được nếu không có hardware." },
  { id: "line-27", text: "Bạn không thể cài Photoshop lên một tờ giấy trắng." },
  { id: "line-28", text: "Hai thứ phải đi cùng nhau. Như xe và xăng. Như bút và mực." },
  { id: "line-29", text: "Hardware càng mạnh, software càng chạy mượt." },
  { id: "line-30", text: "Software càng tối ưu, hardware càng phát huy hết sức mạnh." },
  { id: "line-31", text: "Hãy tưởng tượng bạn mở một game. Điện thoại hay máy tính." },
  { id: "line-32", text: "Khi bạn bấm nút Play, hardware bắt đầu hoạt động." },
  { id: "line-33", text: "CPU xử lý logic. GPU vẽ hình. RAM lưu tạm. SSD đọc dữ liệu." },
  { id: "line-34", text: "Còn software chính là game. Nó ra lệnh cho hardware làm gì." },
  { id: "line-35", text: "Hardware là chân tay. Software là bộ não ra lệnh." },
  { id: "line-36", text: "Thiếu một trong hai, mọi thứ sụp đổ." },
  { id: "line-37", text: "Cách phân biệt nhanh nhất: hardware là thứ bạn có thể ném vào tường." },
  { id: "line-38", text: "Software thì không. Nó chỉ là dữ liệu, tín hiệu, và dòng lệnh." },
  { id: "line-39", text: "Hardware hỏng thì phải mua mới. Software lỗi thì cài lại." },
  { id: "line-40", text: "Hardware có tuổi thọ. Software có phiên bản." },
  { id: "line-41", text: "Tóm lại: Hardware là phần cứng — cái bạn chạm được." },
  { id: "line-42", text: "Software là phần mềm — cái bạn dùng được nhưng không chạm được." },
  { id: "line-43", text: "Cả hai đều không thể thiếu trong bất kỳ chiếc máy tính nào." },
  { id: "line-44", text: "Hiểu được hai thứ này, bạn đã hiểu được nền tảng của công nghệ." },
  { id: "line-45", text: "Hẹn gặp lại ở video tiếp theo." }
];

function generateEdgeSpeech(text, outPath, options = {}) {
  const edgeTtsBin = path.join(REPO_ROOT, ".venv", "Scripts", "edge-tts.exe");
  const rate = options.rate || DEFAULT_RATE;
  const args = [
    "--voice",
    EDGE_VOICE,
    `--rate=${rate}`,
  ];
  if (options.pitch) {
    args.push(`--pitch=${options.pitch}`);
  }
  args.push("--text", text, "--write-media", outPath);

  const res = spawnSync(edgeTtsBin, args, { encoding: "utf8" });
  if (res.status !== 0) {
    throw new Error(`edge-tts failed: ${res.stderr || res.stdout}`);
  }
}

function getDuration(filePath) {
  const candidates = [
    "ffprobe",
    "ffmpeg",
    "C:\\Users\\Dai Thang\\.antigravity-ide\\extensions\\kilocode.kilo-code-7.8.8-win32-x64\\bin\\ffmpeg.exe",
  ];
  for (const bin of candidates) {
    try {
      const isProbe = bin.includes("ffprobe");
      const args = isProbe
        ? [
            "-v",
            "error",
            "-show_entries",
            "format=duration",
            "-of",
            "default=noprint_wrappers=1:nokey=1",
            filePath,
          ]
        : ["-i", filePath];
      const res = spawnSync(bin, args, { encoding: "utf8" });
      if (isProbe && res.stdout) {
        const val = parseFloat(res.stdout.trim());
        if (!isNaN(val) && val > 0) return val;
      }
      const m = (res.stderr || "").match(/Duration: (\d+):(\d+):(\d+\.\d+)/);
      if (m) {
        return (
          parseInt(m[1], 10) * 3600 +
          parseInt(m[2], 10) * 60 +
          parseFloat(m[3])
        );
      }
    } catch {}
  }
  throw new Error(`Could not determine duration for ${filePath}`);
}

async function main() {
  const outDir = path.join(ROOT, "assets", "vo");
  fs.mkdirSync(outDir, { recursive: true });
  const durations = {};

  console.log(`Generating 45 voiceover lines...`);
  for (const line of LINES) {
    const outPath = path.join(outDir, `${line.id}.mp3`);
    process.stdout.write(`Generating ${line.id}: "${line.text.slice(0, 30)}..." ... `);
    generateEdgeSpeech(line.text, outPath, {
      rate: line.rate,
      pitch: line.pitch,
    });

    const dur = getDuration(outPath);
    durations[line.id] = dur;
    console.log(`${dur.toFixed(2)}s`);
  }

  fs.writeFileSync(
    path.join(outDir, "durations.json"),
    JSON.stringify(durations, null, 2),
  );
  console.log("Xong! Durations đã ghi vào assets/vo/durations.json");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
