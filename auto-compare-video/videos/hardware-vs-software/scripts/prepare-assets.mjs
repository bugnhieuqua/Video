import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const sharp = require("../../../videos/will-vs-going-to/node_modules/sharp");

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const BRAIN_DIR = "C:/Users/Dai Thang/.gemini/antigravity-ide/brain/754ac5fb-8d07-4f73-9488-1eb076f2800d";

async function removeBgFloodFill(inputPath, outputPath) {
  const { data, info } = await sharp(inputPath)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width, height } = info;
  const visited = new Uint8Array(width * height);
  const queue = new Int32Array(width * height);
  let qHead = 0;
  let qTail = 0;

  function isBg(idx) {
    const r = data[idx * 4];
    const g = data[idx * 4 + 1];
    const b = data[idx * 4 + 2];
    const isWhite = r > 225 && g > 225 && b > 225;
    const isShadow = r > 160 && g > 160 && b > 160 && Math.abs(r - g) < 20 && Math.abs(g - b) < 20;
    return isWhite || isShadow;
  }

  // Border seeds
  for (let x = 0; x < width; x++) {
    const topIdx = x;
    const btmIdx = (height - 1) * width + x;
    if (isBg(topIdx)) { visited[topIdx] = 1; queue[qTail++] = topIdx; }
    if (isBg(btmIdx)) { visited[btmIdx] = 1; queue[qTail++] = btmIdx; }
  }
  for (let y = 0; y < height; y++) {
    const leftIdx = y * width;
    const rightIdx = y * width + (width - 1);
    if (!visited[leftIdx] && isBg(leftIdx)) { visited[leftIdx] = 1; queue[qTail++] = leftIdx; }
    if (!visited[rightIdx] && isBg(rightIdx)) { visited[rightIdx] = 1; queue[qTail++] = rightIdx; }
  }

  while (qHead < qTail) {
    const idx = queue[qHead++];
    data[idx * 4 + 3] = 0; // Transparent

    const x = idx % width;
    const y = Math.floor(idx / width);

    if (x > 0) {
      const nIdx = idx - 1;
      if (!visited[nIdx] && isBg(nIdx)) { visited[nIdx] = 1; queue[qTail++] = nIdx; }
    }
    if (x < width - 1) {
      const nIdx = idx + 1;
      if (!visited[nIdx] && isBg(nIdx)) { visited[nIdx] = 1; queue[qTail++] = nIdx; }
    }
    if (y > 0) {
      const nIdx = idx - width;
      if (!visited[nIdx] && isBg(nIdx)) { visited[nIdx] = 1; queue[qTail++] = nIdx; }
    }
    if (y < height - 1) {
      const nIdx = idx + width;
      if (!visited[nIdx] && isBg(nIdx)) { visited[nIdx] = 1; queue[qTail++] = nIdx; }
    }
  }

  // Soften alpha edge
  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const idx = y * width + x;
      if (data[idx * 4 + 3] > 0) {
        let transCount = 0;
        if (data[(idx - 1) * 4 + 3] === 0) transCount++;
        if (data[(idx + 1) * 4 + 3] === 0) transCount++;
        if (data[(idx - width) * 4 + 3] === 0) transCount++;
        if (data[(idx + width) * 4 + 3] === 0) transCount++;
        if (transCount >= 2) {
          const r = data[idx * 4];
          const g = data[idx * 4 + 1];
          const b = data[idx * 4 + 2];
          if (r > 210 && g > 210 && b > 210) {
            data[idx * 4 + 3] = 0;
          }
        }
      }
    }
  }

  await sharp(data, { raw: { width, height, channels: 4 } })
    .trim()
    .resize(500, 600, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toFile(outputPath);
  console.log(`Saved transparent host: ${path.basename(outputPath)}`);
}

async function processCards() {
  const leftIn = path.join(BRAIN_DIR, "card_left_hardware_raw_1792166451567.jpg");
  const leftOut = path.join(ROOT, "assets", "card_left_hardware.png");
  await sharp(leftIn)
    .resize(400, 680, { fit: "cover", position: "center" })
    .png()
    .toFile(leftOut);
  console.log("Saved card_left_hardware.png (400x680)");

  const rightIn = path.join(BRAIN_DIR, "card_right_software_raw_1792166478294.jpg");
  const rightOut = path.join(ROOT, "assets", "card_right_software.png");
  await sharp(rightIn)
    .resize(400, 680, { fit: "cover", position: "center" })
    .png()
    .toFile(rightOut);
  console.log("Saved card_right_software.png (400x680)");
}

async function processGeneratedExamples() {
  const hwDir = path.join(ROOT, "assets", "examples", "hardware");
  const swDir = path.join(ROOT, "assets", "examples", "software");
  fs.mkdirSync(hwDir, { recursive: true });
  fs.mkdirSync(swDir, { recursive: true });

  await sharp(path.join(BRAIN_DIR, "ex_hw_cpu_raw_1792166503936.jpg"))
    .resize(360, 360, { fit: "contain", background: { r: 255, g: 255, b: 255, alpha: 1 } })
    .png()
    .toFile(path.join(hwDir, "ex_hw_cpu.png"));

  await sharp(path.join(BRAIN_DIR, "ex_hw_ram_raw_1792166524279.jpg"))
    .resize(360, 360, { fit: "contain", background: { r: 255, g: 255, b: 255, alpha: 1 } })
    .png()
    .toFile(path.join(hwDir, "ex_hw_ram.png"));

  await sharp(path.join(BRAIN_DIR, "ex_hw_ssd_raw_1792166546532.jpg"))
    .resize(360, 360, { fit: "contain", background: { r: 255, g: 255, b: 255, alpha: 1 } })
    .png()
    .toFile(path.join(hwDir, "ex_hw_ssd.png"));

  console.log("Processed initial examples: cpu, ram, ssd");
}

async function main() {
  // 1. Process quby_shrug
  const shrugIn = path.join(BRAIN_DIR, "quby_shrug_raw_1792166429736.jpg");
  const shrugOut = path.join(ROOT, "assets", "quby_shrug.png");
  await removeBgFloodFill(shrugIn, shrugOut);

  // 2. Process cards
  await processCards();

  // 3. Process generated examples
  await processGeneratedExamples();

  console.log("Step 1 asset prep done!");
}

main().catch(console.error);
