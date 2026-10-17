import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const sharp = require("../../../videos/will-vs-going-to/node_modules/sharp");

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const HW_DIR = path.join(ROOT, "assets", "examples", "hardware");
const SW_DIR = path.join(ROOT, "assets", "examples", "software");

fs.mkdirSync(HW_DIR, { recursive: true });
fs.mkdirSync(SW_DIR, { recursive: true });

// Common styles: 360x360 viewport, stroke 3px #1A1A1A, font Be Vietnam Pro / sans-serif, rounded 24px container
const svgHeader = (title) => `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 360" width="360" height="360">
  <defs>
    <filter id="shadow" x="-5%" y="-5%" width="110%" height="110%">
      <feDropShadow dx="0" dy="4" stdDeviation="6" flood-color="#1a1a1a" flood-opacity="0.08" />
    </filter>
  </defs>
  <!-- Card Background -->
  <rect x="8" y="8" width="344" height="344" rx="28" fill="#FFFFFF" stroke="#FFB6C9" stroke-width="4" filter="url(#shadow)"/>
`;

const svgFooter = `</svg>`;

// 1. GPU
const gpuSvg = `
${svgHeader("GPU")}
  <g transform="translate(30, 70)">
    <!-- Backplate / Heatsink -->
    <rect x="0" y="40" width="280" height="130" rx="16" fill="#F48FB1" stroke="#1A1A1A" stroke-width="3.5"/>
    <rect x="10" y="50" width="260" height="110" rx="12" fill="#E0F2F1" stroke="#1A1A1A" stroke-width="2.5"/>
    
    <!-- Fan 1 (Left) -->
    <circle cx="75" cy="105" r="42" fill="#80CBC4" stroke="#1A1A1A" stroke-width="3"/>
    <circle cx="75" cy="105" r="16" fill="#F06292" stroke="#1A1A1A" stroke-width="2.5"/>
    <path d="M 75 65 L 75 89 M 75 121 L 75 145 M 35 105 L 59 105 M 91 105 L 115 105 M 48 78 L 65 92 M 85 118 L 102 132 M 48 132 L 65 118 M 85 92 L 102 78" stroke="#1A1A1A" stroke-width="2.5" stroke-linecap="round"/>

    <!-- Fan 2 (Right) -->
    <circle cx="190" cy="105" r="42" fill="#80CBC4" stroke="#1A1A1A" stroke-width="3"/>
    <circle cx="190" cy="105" r="16" fill="#F06292" stroke="#1A1A1A" stroke-width="2.5"/>
    <path d="M 190 65 L 190 89 M 190 121 L 190 145 M 150 105 L 174 105 M 206 105 L 230 105 M 163 78 L 180 92 M 200 118 L 217 132 M 163 132 L 180 118 M 200 92 L 217 78" stroke="#1A1A1A" stroke-width="2.5" stroke-linecap="round"/>

    <!-- PCIe Connector -->
    <rect x="50" y="170" width="180" height="16" rx="4" fill="#FFE082" stroke="#1A1A1A" stroke-width="2.5"/>
    <!-- Metal Bracket -->
    <rect x="-18" y="25" width="20" height="155" rx="4" fill="#CFD8DC" stroke="#1A1A1A" stroke-width="3"/>
    <!-- HDMI Ports -->
    <rect x="-12" y="60" width="10" height="18" rx="2" fill="#37474F"/>
    <rect x="-12" y="95" width="10" height="18" rx="2" fill="#37474F"/>
    <rect x="-12" y="130" width="10" height="18" rx="2" fill="#37474F"/>

    <!-- Badge -->
    <rect x="75" y="0" width="130" height="32" rx="16" fill="#C2185B"/>
    <text x="140" y="21" fill="#FFFFFF" font-family="'Segoe UI', Roboto, sans-serif" font-weight="bold" font-size="15" text-anchor="middle">GPU GRAPHICS</text>
  </g>
${svgFooter}`;

// 2. Monitor
const monitorSvg = `
${svgHeader("Monitor")}
  <g transform="translate(40, 50)">
    <!-- Stand -->
    <rect x="120" y="195" width="40" height="40" fill="#CFD8DC" stroke="#1A1A1A" stroke-width="3"/>
    <path d="M 80 235 L 200 235" stroke="#1A1A1A" stroke-width="8" stroke-linecap="round"/>

    <!-- Monitor Frame -->
    <rect x="0" y="20" width="280" height="175" rx="14" fill="#37474F" stroke="#1A1A1A" stroke-width="4"/>
    <!-- Screen Bezel / Inner -->
    <rect x="10" y="30" width="260" height="145" rx="8" fill="#E1F5FE" stroke="#1A1A1A" stroke-width="2"/>

    <!-- Screen Content: Cute Landscape Desktop -->
    <rect x="10" y="145" width="260" height="30" fill="#C8E6C9"/>
    <!-- Pastel mountains -->
    <polygon points="50,145 100,85 150,145" fill="#F8BBD0" stroke="#1A1A1A" stroke-width="2"/>
    <polygon points="120,145 170,95 220,145" fill="#B2DFDB" stroke="#1A1A1A" stroke-width="2"/>
    <!-- Sun -->
    <circle cx="215" cy="65" r="18" fill="#FFF59D" stroke="#1A1A1A" stroke-width="2"/>

    <!-- Badge -->
    <rect x="65" y="-15" width="150" height="30" rx="15" fill="#00897B"/>
    <text x="140" y="6" fill="#FFFFFF" font-family="'Segoe UI', Roboto, sans-serif" font-weight="bold" font-size="14" text-anchor="middle">MÀN HÌNH (MONITOR)</text>
  </g>
${svgFooter}`;

// 3. Keyboard & Mouse
const keyboardSvg = `
${svgHeader("Keyboard")}
  <g transform="translate(30, 60)">
    <!-- Keyboard Body -->
    <rect x="0" y="40" width="210" height="150" rx="16" fill="#FCE4EC" stroke="#1A1A1A" stroke-width="3.5"/>
    <!-- Key rows -->
    <!-- Row 1 -->
    <rect x="12" y="52" width="24" height="22" rx="4" fill="#FFF9C4" stroke="#1A1A1A" stroke-width="2"/>
    <rect x="42" y="52" width="24" height="22" rx="4" fill="#B2DFDB" stroke="#1A1A1A" stroke-width="2"/>
    <rect x="72" y="52" width="24" height="22" rx="4" fill="#B2DFDB" stroke="#1A1A1A" stroke-width="2"/>
    <rect x="102" y="52" width="24" height="22" rx="4" fill="#B2DFDB" stroke="#1A1A1A" stroke-width="2"/>
    <rect x="132" y="52" width="24" height="22" rx="4" fill="#B2DFDB" stroke="#1A1A1A" stroke-width="2"/>
    <rect x="162" y="52" width="36" height="22" rx="4" fill="#F8BBD0" stroke="#1A1A1A" stroke-width="2"/>
    <!-- Row 2 -->
    <rect x="12" y="80" width="32" height="22" rx="4" fill="#F8BBD0" stroke="#1A1A1A" stroke-width="2"/>
    <rect x="50" y="80" width="24" height="22" rx="4" fill="#FFFFFF" stroke="#1A1A1A" stroke-width="2"/>
    <rect x="80" y="80" width="24" height="22" rx="4" fill="#FFFFFF" stroke="#1A1A1A" stroke-width="2"/>
    <rect x="110" y="80" width="24" height="22" rx="4" fill="#FFFFFF" stroke="#1A1A1A" stroke-width="2"/>
    <rect x="140" y="80" width="24" height="22" rx="4" fill="#FFFFFF" stroke="#1A1A1A" stroke-width="2"/>
    <rect x="170" y="80" width="28" height="22" rx="4" fill="#F8BBD0" stroke="#1A1A1A" stroke-width="2"/>
    <!-- Row 3: Spacebar -->
    <rect x="12" y="108" width="38" height="22" rx="4" fill="#FFE082" stroke="#1A1A1A" stroke-width="2"/>
    <rect x="56" y="108" width="98" height="22" rx="4" fill="#80CBC4" stroke="#1A1A1A" stroke-width="2"/>
    <rect x="160" y="108" width="38" height="22" rx="4" fill="#FFE082" stroke="#1A1A1A" stroke-width="2"/>

    <!-- Mouse -->
    <g transform="translate(230, 50)">
      <rect x="0" y="0" width="65" height="110" rx="32" fill="#E0F7FA" stroke="#1A1A1A" stroke-width="3.5"/>
      <line x1="32" y1="0" x2="32" y2="45" stroke="#1A1A1A" stroke-width="2"/>
      <rect x="27" y="18" width="10" height="20" rx="5" fill="#FF80AB" stroke="#1A1A1A" stroke-width="2"/>
    </g>

    <!-- Badge -->
    <rect x="65" y="0" width="170" height="30" rx="15" fill="#5E35B1"/>
    <text x="150" y="21" fill="#FFFFFF" font-family="'Segoe UI', Roboto, sans-serif" font-weight="bold" font-size="14" text-anchor="middle">BÀN PHÍM &amp; CHUỘT</text>
  </g>
${svgFooter}`;

// 4. Motherboard / Mainboard
const mainboardSvg = `
${svgHeader("Mainboard")}
  <g transform="translate(45, 45)">
    <!-- PCB -->
    <rect x="0" y="20" width="270" height="250" rx="16" fill="#E8F5E9" stroke="#1A1A1A" stroke-width="3.5"/>

    <!-- CPU Socket -->
    <rect x="30" y="50" width="90" height="90" rx="10" fill="#FFF9C4" stroke="#1A1A1A" stroke-width="3"/>
    <rect x="45" y="65" width="60" height="60" rx="6" fill="#F8BBD0" stroke="#1A1A1A" stroke-width="2"/>
    <text x="75" y="102" fill="#1A1A1A" font-family="'Segoe UI', sans-serif" font-weight="bold" font-size="14" text-anchor="middle">SOCKET</text>

    <!-- RAM Slots -->
    <rect x="145" y="45" width="14" height="100" rx="4" fill="#80CBC4" stroke="#1A1A1A" stroke-width="2"/>
    <rect x="168" y="45" width="14" height="100" rx="4" fill="#80CBC4" stroke="#1A1A1A" stroke-width="2"/>
    <rect x="191" y="45" width="14" height="100" rx="4" fill="#80CBC4" stroke="#1A1A1A" stroke-width="2"/>
    <rect x="214" y="45" width="14" height="100" rx="4" fill="#80CBC4" stroke="#1A1A1A" stroke-width="2"/>

    <!-- PCIe Slots -->
    <rect x="30" y="170" width="180" height="16" rx="4" fill="#CE93D8" stroke="#1A1A1A" stroke-width="2.5"/>
    <rect x="30" y="200" width="140" height="14" rx="4" fill="#CE93D8" stroke="#1A1A1A" stroke-width="2.5"/>

    <!-- Capacitors -->
    <circle cx="235" cy="180" r="10" fill="#FF8A80" stroke="#1A1A1A" stroke-width="2"/>
    <circle cx="235" cy="210" r="10" fill="#FF8A80" stroke="#1A1A1A" stroke-width="2"/>
    <circle cx="235" cy="240" r="10" fill="#FF8A80" stroke="#1A1A1A" stroke-width="2"/>

    <!-- Traces -->
    <path d="M 120 95 L 145 95 M 75 140 L 75 170 M 100 140 L 100 170" stroke="#81C784" stroke-width="3" stroke-linecap="round"/>

    <!-- Badge -->
    <rect x="60" y="-10" width="150" height="30" rx="15" fill="#2E7D32"/>
    <text x="135" y="11" fill="#FFFFFF" font-family="'Segoe UI', Roboto, sans-serif" font-weight="bold" font-size="14" text-anchor="middle">BO MẠCH CHỦ (MAIN)</text>
  </g>
${svgFooter}`;

// 5. Windows OS
const windowsSvg = `
${svgHeader("Windows")}
  <g transform="translate(35, 45)">
    <!-- Monitor Bezel -->
    <rect x="0" y="15" width="290" height="210" rx="14" fill="#FFFFFF" stroke="#1A1A1A" stroke-width="3.5"/>
    <!-- Wallpaper -->
    <rect x="8" y="23" width="274" height="164" rx="8" fill="#E3F2FD"/>
    
    <!-- Windows 4-color square logo -->
    <g transform="translate(105, 55)">
      <rect x="0" y="0" width="36" height="36" rx="4" fill="#00ADEF" stroke="#1A1A1A" stroke-width="2"/>
      <rect x="44" y="0" width="36" height="36" rx="4" fill="#00ADEF" stroke="#1A1A1A" stroke-width="2"/>
      <rect x="0" y="44" width="36" height="36" rx="4" fill="#00ADEF" stroke="#1A1A1A" stroke-width="2"/>
      <rect x="44" y="44" width="36" height="36" rx="4" fill="#00ADEF" stroke="#1A1A1A" stroke-width="2"/>
    </g>

    <!-- Taskbar -->
    <rect x="8" y="187" width="274" height="30" rx="0" fill="#90CAF9" stroke="#1A1A1A" stroke-width="1.5"/>
    <!-- Start Button & Icons -->
    <rect x="18" y="192" width="20" height="20" rx="4" fill="#0D47A1"/>
    <circle cx="55" cy="202" r="8" fill="#F48FB1" stroke="#1A1A1A" stroke-width="1.5"/>
    <circle cx="78" cy="202" r="8" fill="#80CBC4" stroke="#1A1A1A" stroke-width="1.5"/>
    <circle cx="101" cy="202" r="8" fill="#FFE082" stroke="#1A1A1A" stroke-width="1.5"/>
    <!-- Clock -->
    <rect x="235" y="194" width="40" height="16" rx="4" fill="#BBDEFB"/>
    <text x="255" y="206" fill="#1A1A1A" font-size="11" font-weight="bold" text-anchor="middle">12:00</text>

    <!-- Stand -->
    <rect x="125" y="225" width="40" height="25" fill="#CFD8DC" stroke="#1A1A1A" stroke-width="3"/>
    <path d="M 90 250 L 200 250" stroke="#1A1A1A" stroke-width="6" stroke-linecap="round"/>

    <!-- Badge -->
    <rect x="65" y="-12" width="160" height="30" rx="15" fill="#0288D1"/>
    <text x="145" y="9" fill="#FFFFFF" font-family="'Segoe UI', Roboto, sans-serif" font-weight="bold" font-size="14" text-anchor="middle">HỆ ĐIỀU HÀNH WINDOWS</text>
  </g>
${svgFooter}`;

// 6. Chrome Browser
const chromeSvg = `
${svgHeader("Chrome")}
  <g transform="translate(35, 45)">
    <!-- Browser Window -->
    <rect x="0" y="15" width="290" height="225" rx="14" fill="#FFFFFF" stroke="#1A1A1A" stroke-width="3.5"/>
    <!-- Window Header -->
    <rect x="0" y="15" width="290" height="42" rx="14" fill="#FCE4EC" stroke="#1A1A1A" stroke-width="2"/>
    <!-- Tabs -->
    <rect x="12" y="24" width="75" height="24" rx="6" fill="#FFFFFF" stroke="#1A1A1A" stroke-width="2"/>
    <text x="49" y="41" fill="#1A1A1A" font-size="11" font-weight="bold" text-anchor="middle">Google</text>
    <rect x="92" y="24" width="75" height="24" rx="6" fill="#F8BBD0" stroke="#1A1A1A" stroke-width="1.5"/>
    <text x="129" y="41" fill="#1A1A1A" font-size="11" font-weight="bold" text-anchor="middle">YouTube</text>

    <!-- Address Bar -->
    <rect x="12" y="65" width="266" height="28" rx="14" fill="#F5F5F5" stroke="#1A1A1A" stroke-width="2"/>
    <circle cx="28" cy="79" r="6" fill="#4CAF50"/>
    <text x="44" y="84" fill="#555555" font-size="12" font-family="monospace">https://google.com</text>

    <!-- Big Chrome Icon in Content Area -->
    <g transform="translate(145, 160)">
      <circle cx="0" cy="0" r="45" fill="#FFFFFF" stroke="#1A1A1A" stroke-width="3.5"/>
      <circle cx="0" cy="0" r="22" fill="#4285F4" stroke="#1A1A1A" stroke-width="3"/>
      <!-- Tri-color sectors simplified -->
      <path d="M 0 -45 A 45 45 0 0 1 39 22 L 19 11 A 22 22 0 0 0 0 -22 Z" fill="#EA4335"/>
      <path d="M 39 22 A 45 45 0 0 1 -39 22 L -19 11 A 22 22 0 0 0 19 11 Z" fill="#FBBC05"/>
      <path d="M -39 22 A 45 45 0 0 1 0 -45 L 0 -22 A 22 22 0 0 0 -19 11 Z" fill="#34A853"/>
      <circle cx="0" cy="0" r="18" fill="#4285F4"/>
    </g>

    <!-- Badge -->
    <rect x="70" y="-12" width="150" height="30" rx="15" fill="#D32F2F"/>
    <text x="145" y="9" fill="#FFFFFF" font-family="'Segoe UI', Roboto, sans-serif" font-weight="bold" font-size="14" text-anchor="middle">TRÌNH DUYỆT CHROME</text>
  </g>
${svgFooter}`;

// 7. Word
const wordSvg = `
${svgHeader("Word")}
  <g transform="translate(45, 45)">
    <!-- App Window -->
    <rect x="0" y="15" width="270" height="235" rx="14" fill="#FFFFFF" stroke="#1A1A1A" stroke-width="3.5"/>
    <!-- Blue Ribbon Header -->
    <rect x="0" y="15" width="270" height="42" rx="14" fill="#1976D2" stroke="#1A1A1A" stroke-width="2"/>
    <text x="50" y="42" fill="#FFFFFF" font-family="'Segoe UI', sans-serif" font-weight="bold" font-size="16">Word</text>
    <!-- Big 'W' icon -->
    <rect x="12" y="22" width="28" height="28" rx="6" fill="#0D47A1" stroke="#FFFFFF" stroke-width="1.5"/>
    <text x="26" y="43" fill="#FFFFFF" font-weight="bold" font-size="18" text-anchor="middle">W</text>

    <!-- Ribbon buttons -->
    <rect x="12" y="65" width="246" height="24" rx="4" fill="#BBDEFB"/>
    <circle cx="26" cy="77" r="6" fill="#1976D2"/>
    <circle cx="44" cy="77" r="6" fill="#1976D2"/>
    <circle cx="62" cy="77" r="6" fill="#1976D2"/>

    <!-- Document Sheet -->
    <rect x="40" y="100" width="190" height="135" rx="6" fill="#FFFFFF" stroke="#B0BEC5" stroke-width="2"/>
    <!-- Text Lines -->
    <rect x="60" y="118" width="120" height="10" rx="3" fill="#1976D2"/>
    <rect x="60" y="138" width="150" height="6" rx="3" fill="#90A4AE"/>
    <rect x="60" y="152" width="140" height="6" rx="3" fill="#90A4AE"/>
    <rect x="60" y="166" width="150" height="6" rx="3" fill="#90A4AE"/>
    <rect x="60" y="180" width="90" height="6" rx="3" fill="#90A4AE"/>

    <!-- Badge -->
    <rect x="60" y="-12" width="150" height="30" rx="15" fill="#1565C0"/>
    <text x="135" y="9" fill="#FFFFFF" font-family="'Segoe UI', Roboto, sans-serif" font-weight="bold" font-size="14" text-anchor="middle">MICROSOFT WORD</text>
  </g>
${svgFooter}`;

// 8. Photoshop
const photoshopSvg = `
${svgHeader("Photoshop")}
  <g transform="translate(45, 45)">
    <!-- Dark Studio Window -->
    <rect x="0" y="15" width="270" height="235" rx="14" fill="#263238" stroke="#1A1A1A" stroke-width="3.5"/>
    
    <!-- PS Blue Icon Badge -->
    <rect x="20" y="32" width="56" height="56" rx="12" fill="#001E36" stroke="#31A8FF" stroke-width="3"/>
    <text x="48" y="70" fill="#31A8FF" font-family="'Segoe UI', sans-serif" font-weight="bold" font-size="28" text-anchor="middle">Ps</text>

    <!-- Layers panel -->
    <rect x="175" y="32" width="80" height="195" rx="8" fill="#37474F" stroke="#1A1A1A" stroke-width="2"/>
    <rect x="183" y="42" width="64" height="24" rx="4" fill="#546E7A"/>
    <rect x="183" y="74" width="64" height="24" rx="4" fill="#00ACC1"/>
    <rect x="183" y="106" width="64" height="24" rx="4" fill="#546E7A"/>
    <text x="215" y="122" fill="#FFFFFF" font-size="10" text-anchor="middle">Layer 1</text>

    <!-- Canvas Area with Cute Art -->
    <rect x="20" y="100" width="140" height="127" rx="8" fill="#ECEFF1" stroke="#1A1A1A" stroke-width="2"/>
    <circle cx="90" cy="155" r="32" fill="#F48FB1" stroke="#1A1A1A" stroke-width="2"/>
    <circle cx="102" cy="148" r="4" fill="#1A1A1A"/>
    <path d="M 85 165 Q 92 172 99 165" stroke="#1A1A1A" stroke-width="2" fill="none"/>

    <!-- Brush tool pointer -->
    <path d="M 125 125 L 145 105 L 155 115 L 135 135 Z" fill="#FFB74D" stroke="#1A1A1A" stroke-width="2"/>
    <polygon points="125,125 120,138 135,135" fill="#37474F"/>

    <!-- Badge -->
    <rect x="65" y="-12" width="140" height="30" rx="15" fill="#00838F"/>
    <text x="135" y="9" fill="#FFFFFF" font-family="'Segoe UI', Roboto, sans-serif" font-weight="bold" font-size="14" text-anchor="middle">ADOBE PHOTOSHOP</text>
  </g>
${svgFooter}`;

// 9. Game
const gameSvg = `
${svgHeader("Game")}
  <g transform="translate(35, 45)">
    <!-- Game Screen Frame -->
    <rect x="0" y="15" width="290" height="215" rx="14" fill="#1A237E" stroke="#1A1A1A" stroke-width="3.5"/>
    <!-- Battlefield gradient -->
    <rect x="8" y="23" width="274" height="199" rx="8" fill="#303F9F"/>

    <!-- Health Bar (Top) -->
    <rect x="25" y="35" width="100" height="14" rx="4" fill="#212121" stroke="#1A1A1A" stroke-width="2"/>
    <rect x="27" y="37" width="75" height="10" rx="2" fill="#00E676"/>
    <rect x="165" y="35" width="100" height="14" rx="4" fill="#212121" stroke="#1A1A1A" stroke-width="2"/>
    <rect x="185" y="37" width="78" height="10" rx="2" fill="#FF1744"/>

    <!-- Hero Character (Chibi Warrior) -->
    <g transform="translate(80, 110)">
      <!-- Sword -->
      <line x1="28" y1="-20" x2="48" y2="-40" stroke="#FFD54F" stroke-width="5" stroke-linecap="round"/>
      <!-- Body -->
      <circle cx="0" cy="0" r="26" fill="#FFFFFF" stroke="#1A1A1A" stroke-width="3"/>
      <!-- Helmet -->
      <path d="M -26 0 A 26 26 0 0 1 26 0 Z" fill="#90CAF9" stroke="#1A1A1A" stroke-width="2"/>
      <!-- Eyes -->
      <circle cx="-8" cy="4" r="3" fill="#1A1A1A"/>
      <circle cx="8" cy="4" r="3" fill="#1A1A1A"/>
    </g>

    <!-- Monster Target -->
    <g transform="translate(210, 110)">
      <circle cx="0" cy="0" r="28" fill="#F06292" stroke="#1A1A1A" stroke-width="3"/>
      <!-- Horns -->
      <polygon points="-15,-25 -10,-40 -5,-25" fill="#C2185B"/>
      <polygon points="5,-25 10,-40 15,-25" fill="#C2185B"/>
      <circle cx="-8" cy="0" r="3" fill="#FFFFFF"/>
      <circle cx="8" cy="0" r="3" fill="#FFFFFF"/>
    </g>

    <!-- Ability Buttons (Q, W, E, R) -->
    <g transform="translate(75, 175)">
      <rect x="0" y="0" width="30" height="30" rx="6" fill="#FFD54F" stroke="#1A1A1A" stroke-width="2"/>
      <text x="15" y="21" fill="#1A1A1A" font-weight="bold" font-size="16" text-anchor="middle">Q</text>
      <rect x="38" y="0" width="30" height="30" rx="6" fill="#80CBC4" stroke="#1A1A1A" stroke-width="2"/>
      <text x="53" y="21" fill="#1A1A1A" font-weight="bold" font-size="16" text-anchor="middle">W</text>
      <rect x="76" y="0" width="30" height="30" rx="6" fill="#F48FB1" stroke="#1A1A1A" stroke-width="2"/>
      <text x="91" y="21" fill="#1A1A1A" font-weight="bold" font-size="16" text-anchor="middle">E</text>
      <rect x="114" y="0" width="30" height="30" rx="6" fill="#E040FB" stroke="#1A1A1A" stroke-width="2"/>
      <text x="129" y="21" fill="#FFFFFF" font-weight="bold" font-size="16" text-anchor="middle">R</text>
    </g>

    <!-- Badge -->
    <rect x="70" y="-12" width="150" height="30" rx="15" fill="#6A1B9A"/>
    <text x="145" y="9" fill="#FFFFFF" font-family="'Segoe UI', Roboto, sans-serif" font-weight="bold" font-size="14" text-anchor="middle">TRÒ CHƠI (GAME)</text>
  </g>
${svgFooter}`;

// 10. Zalo
const zaloSvg = `
${svgHeader("Zalo")}
  <g transform="translate(45, 45)">
    <!-- App Container -->
    <rect x="0" y="15" width="270" height="235" rx="18" fill="#FFFFFF" stroke="#1A1A1A" stroke-width="3.5"/>
    
    <!-- Blue App Bar -->
    <rect x="0" y="15" width="270" height="46" rx="18" fill="#0068FF" stroke="#1A1A1A" stroke-width="2"/>
    <text x="35" y="46" fill="#FFFFFF" font-family="'Segoe UI', sans-serif" font-weight="bold" font-size="20">Zalo</text>

    <!-- Chat bubble 1 (Left - Other) -->
    <rect x="20" y="80" width="160" height="42" rx="12" fill="#E8F0FE" stroke="#1A1A1A" stroke-width="2"/>
    <text x="32" y="106" fill="#1A1A1A" font-size="13" font-weight="500">Alo bạn ơi! Có rảnh không? 👋</text>

    <!-- Chat bubble 2 (Right - Me) -->
    <rect x="90" y="135" width="160" height="42" rx="12" fill="#0068FF" stroke="#1A1A1A" stroke-width="2"/>
    <text x="102" y="161" fill="#FFFFFF" font-size="13" font-weight="500">Có nè, đang học về PC! 💻</text>

    <!-- Input Box -->
    <rect x="15" y="195" width="240" height="38" rx="19" fill="#F5F5F5" stroke="#B0BEC5" stroke-width="2"/>
    <text x="35" y="219" fill="#90A4AE" font-size="12">Nhập tin nhắn...</text>
    <circle cx="230" cy="214" r="12" fill="#0068FF"/>
    <polygon points="226,209 236,214 226,219" fill="#FFFFFF"/>

    <!-- Badge -->
    <rect x="75" y="-12" width="120" height="30" rx="15" fill="#0052CC"/>
    <text x="135" y="9" fill="#FFFFFF" font-family="'Segoe UI', Roboto, sans-serif" font-weight="bold" font-size="14" text-anchor="middle">ỨNG DỤNG ZALO</text>
  </g>
${svgFooter}`;

// 11. Spotify
const spotifySvg = `
${svgHeader("Spotify")}
  <g transform="translate(45, 45)">
    <!-- Dark Player Container -->
    <rect x="0" y="15" width="270" height="235" rx="18" fill="#121212" stroke="#1A1A1A" stroke-width="3.5"/>
    
    <!-- Spotify Green Icon -->
    <circle cx="45" cy="48" r="18" fill="#1DB954"/>
    <!-- Spotify 3 sound waves -->
    <path d="M 33 43 A 16 16 0 0 1 57 43" stroke="#121212" stroke-width="3" stroke-linecap="round" fill="none"/>
    <path d="M 35 48 A 12 12 0 0 1 55 48" stroke="#121212" stroke-width="2.5" stroke-linecap="round" fill="none"/>
    <path d="M 38 53 A 8 8 0 0 1 52 53" stroke="#121212" stroke-width="2" stroke-linecap="round" fill="none"/>
    <text x="75" y="55" fill="#FFFFFF" font-family="'Segoe UI', sans-serif" font-weight="bold" font-size="18">Spotify</text>

    <!-- Album Art -->
    <rect x="25" y="80" width="80" height="80" rx="10" fill="#F48FB1" stroke="#FFFFFF" stroke-width="2"/>
    <circle cx="65" cy="120" r="16" fill="#AD1457"/>
    <polygon points="61,112 73,120 61,128" fill="#FFFFFF"/>

    <!-- Track info & Equalizer -->
    <text x="120" y="105" fill="#FFFFFF" font-weight="bold" font-size="15">Top Hits 2026</text>
    <text x="120" y="125" fill="#B3B3B3" font-size="12">Lo-fi Study Beats</text>
    <!-- Audio Wave Bars -->
    <g transform="translate(120, 140)">
      <rect x="0" y="0" width="4" height="20" rx="2" fill="#1DB954"/>
      <rect x="8" y="-6" width="4" height="26" rx="2" fill="#1DB954"/>
      <rect x="16" y="4" width="4" height="16" rx="2" fill="#1DB954"/>
      <rect x="24" y="-10" width="4" height="30" rx="2" fill="#1DB954"/>
      <rect x="32" y="-2" width="4" height="22" rx="2" fill="#1DB954"/>
      <rect x="40" y="6" width="4" height="14" rx="2" fill="#1DB954"/>
    </g>

    <!-- Player Controls (Rewind, Play, Next) -->
    <g transform="translate(135, 195)">
      <circle cx="-40" cy="0" r="14" fill="#282828"/>
      <polygon points="-36,-6 -46,0 -36,6" fill="#FFFFFF"/>
      <circle cx="0" cy="0" r="20" fill="#1DB954"/>
      <polygon points="-4,-7 8,0 -4,7" fill="#121212"/>
      <circle cx="40" cy="0" r="14" fill="#282828"/>
      <polygon points="36,-6 46,0 36,6" fill="#FFFFFF"/>
    </g>

    <!-- Badge -->
    <rect x="75" y="-12" width="120" height="30" rx="15" fill="#1DB954"/>
    <text x="135" y="9" fill="#121212" font-family="'Segoe UI', Roboto, sans-serif" font-weight="bold" font-size="14" text-anchor="middle">SPOTIFY NHẠC</text>
  </g>
${svgFooter}`;

// 12. Driver
const driverSvg = `
${svgHeader("Driver")}
  <g transform="translate(45, 45)">
    <!-- Dialog Window -->
    <rect x="0" y="15" width="270" height="235" rx="16" fill="#FFFFFF" stroke="#1A1A1A" stroke-width="3.5"/>
    
    <!-- Titlebar -->
    <rect x="0" y="15" width="270" height="38" rx="16" fill="#ECEFF1" stroke="#1A1A1A" stroke-width="2"/>
    <text x="20" y="39" fill="#37474F" font-weight="bold" font-size="13">Cài Đặt Driver Thiết Bị</text>

    <!-- Printer Hardware Icon -->
    <rect x="40" y="70" width="90" height="60" rx="8" fill="#CFD8DC" stroke="#1A1A1A" stroke-width="2.5"/>
    <rect x="55" y="60" width="60" height="15" rx="3" fill="#FFFFFF" stroke="#1A1A1A" stroke-width="2"/>
    <rect x="55" y="115" width="60" height="20" rx="3" fill="#FFFFFF" stroke="#1A1A1A" stroke-width="2"/>
    <line x1="65" y1="125" x2="105" y2="125" stroke="#90A4AE" stroke-width="2"/>

    <!-- Gear / Software Cog -->
    <g transform="translate(180, 100)">
      <circle cx="0" cy="0" r="28" fill="#FFE082" stroke="#1A1A1A" stroke-width="2.5"/>
      <circle cx="0" cy="0" r="12" fill="#FFFFFF" stroke="#1A1A1A" stroke-width="2"/>
      <path d="M 0 -34 L 0 -28 M 0 28 L 0 34 M -34 0 L -28 0 M 28 0 L 34 0 M -24 -24 L -19 -19 M 19 19 L 24 24 M -24 24 L -19 19 M 19 -19 L 24 -24" stroke="#1A1A1A" stroke-width="4" stroke-linecap="round"/>
    </g>

    <!-- USB Cord linking both -->
    <path d="M 130 100 C 145 100, 145 100, 152 100" stroke="#00BCD4" stroke-width="4" stroke-linecap="round"/>

    <!-- Status Box -->
    <rect x="25" y="160" width="220" height="42" rx="10" fill="#E8F5E9" stroke="#4CAF50" stroke-width="2"/>
    <circle cx="50" cy="181" r="10" fill="#4CAF50"/>
    <polyline points="45,181 48,185 55,178" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round"/>
    <text x="70" y="186" fill="#2E7D32" font-weight="bold" font-size="13">Driver Đã Hoạt Động (100%)</text>

    <!-- Badge -->
    <rect x="75" y="-12" width="120" height="30" rx="15" fill="#00838F"/>
    <text x="135" y="9" fill="#FFFFFF" font-family="'Segoe UI', Roboto, sans-serif" font-weight="bold" font-size="14" text-anchor="middle">DRIVER PHẦN MỀM</text>
  </g>
${svgFooter}`;

const ALL_ASSETS = [
  { svg: gpuSvg, out: path.join(HW_DIR, "ex_hw_gpu.png") },
  { svg: monitorSvg, out: path.join(HW_DIR, "ex_hw_monitor.png") },
  { svg: keyboardSvg, out: path.join(HW_DIR, "ex_hw_keyboard.png") },
  { svg: mainboardSvg, out: path.join(HW_DIR, "ex_hw_mainboard.png") },

  { svg: windowsSvg, out: path.join(SW_DIR, "ex_sw_windows.png") },
  { svg: chromeSvg, out: path.join(SW_DIR, "ex_sw_chrome.png") },
  { svg: wordSvg, out: path.join(SW_DIR, "ex_sw_word.png") },
  { svg: photoshopSvg, out: path.join(SW_DIR, "ex_sw_photoshop.png") },
  { svg: gameSvg, out: path.join(SW_DIR, "ex_sw_game.png") },
  { svg: zaloSvg, out: path.join(SW_DIR, "ex_sw_zalo.png") },
  { svg: spotifySvg, out: path.join(SW_DIR, "ex_sw_spotify.png") },
  { svg: driverSvg, out: path.join(SW_DIR, "ex_sw_driver.png") },
];

async function main() {
  console.log("Generating 12 visual example assets from high-fidelity vector graphics...");
  for (const item of ALL_ASSETS) {
    const buf = Buffer.from(item.svg);
    await sharp(buf)
      .resize(360, 360)
      .png()
      .toFile(item.out);
    console.log(`Rendered: ${path.basename(item.out)}`);
  }
  console.log("All 15 example assets (7 hardware + 8 software) are ready!");
}

main().catch(console.error);
