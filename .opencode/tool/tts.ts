import { execFile } from "node:child_process";
import path from "node:path";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);

export interface GenerateAudioArgs {
  text: string;
  output_path: string;
  voice?: string;
}

export const generate_audio = {
  description:
    "Sinh file giọng đọc tiếng Việt (.wav) cục bộ bằng VieNeu-TTS qua scripts/tts_tool.py. Nếu không truyền voice, tự động dùng TTS_VOICE trong .env.",
  args: {
    text: {
      type: "string",
      description: "Nội dung văn bản tiếng Việt cần đọc.",
    },
    output_path: {
      type: "string",
      description: "Đường dẫn lưu file .wav đầu ra.",
    },
    voice: {
      type: "string",
      optional: true,
      description: "Tên giọng đọc VieNeu (ví dụ: Hải Đăng, Ngọc Huyền, Thanh Bình, Minh Đức).",
    },
  },
  async execute(args: GenerateAudioArgs): Promise<string> {
    const scriptPath = path.resolve(process.cwd(), "scripts", "tts_tool.py");
    const cliArgs = [scriptPath, args.text, args.output_path];
    if (args.voice && args.voice.trim()) {
      cliArgs.push(args.voice.trim());
    }
    const { stdout, stderr } = await execFileAsync("python", cliArgs, {
      encoding: "utf8",
      env: { ...process.env, PYTHONIOENCODING: "utf-8" },
    });
    return [stdout, stderr].filter(Boolean).join("\n").trim();
  },
};

export default generate_audio;
