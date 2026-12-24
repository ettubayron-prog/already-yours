// Redraws the app icons: a marigold ticket on black. Run with `node scripts/icons.mjs`.
import sharp from "sharp";

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#1d1d1f"/>
<path fill="#f5a800" d="M22 30h56a4 4 0 0 1 4 4v9a7 7 0 0 0 0 14v9a4 4 0 0 1-4 4H22a4 4 0 0 1-4-4v-9a7 7 0 0 0 0-14v-9a4 4 0 0 1 4-4Z"/>
<path stroke="#1d1d1f" stroke-width="3.5" stroke-dasharray="4.5 4" d="M63 33v36"/></svg>`;

const files = { "src/app/icon.png": 64, "src/app/apple-icon.png": 180, "public/icon-192.png": 192, "public/icon-512.png": 512 };
for (const [file, px] of Object.entries(files)) await sharp(Buffer.from(svg), { density: (72 * px) / 100 }).resize(px, px).png().toFile(file);
