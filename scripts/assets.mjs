// Renders favicon PNGs and the Open Graph image from simple HTML (run once; outputs committed in public/).
import { chromium } from "playwright";
import { readFileSync } from "node:fs";
const svg = readFileSync("public/favicon.svg", "utf8");
const b = await chromium.launch();
async function shot(html, w, h, file, scale = 1) {
  const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: scale });
  await p.setContent(html); await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: file }); await p.close();
}
const icon = (s) => `<body style="margin:0">${svg.replace("<svg ", `<svg width="${s}" height="${s}" `)}</body>`;
await shot(icon(32), 32, 32, "public/favicon-32.png");
await shot(icon(180), 180, 180, "public/apple-touch-icon.png");
const fr = readFileSync("public/fonts/fraunces-latin-opsz-italic.woff2").toString("base64");
const hk = readFileSync("public/fonts/hanken-grotesk-latin-wght-normal.woff2").toString("base64");
const og = `<style>
@font-face{font-family:F;src:url(data:font/woff2;base64,${fr});font-style:italic;font-weight:100 900}
@font-face{font-family:H;src:url(data:font/woff2;base64,${hk});font-weight:100 900}
body{margin:0;width:1200px;height:630px;background:#0e2a20;color:#e6ead6;position:relative;overflow:hidden;font-family:H}
.g{position:absolute;inset:0;background:repeating-linear-gradient(to bottom,transparent 0 47px,rgba(230,234,214,.07) 47px 48px)}
.w{position:absolute;left:80px;top:70px;font:italic 400 150px/1 F;letter-spacing:-3px}
.d{display:inline-block;width:26px;height:26px;border-radius:50%;background:#d3f04c;margin-left:12px}
.t{position:absolute;left:84px;top:300px;font:400 50px/1.2 F;width:1100px}
.t b{font-weight:400;background:linear-gradient(transparent 60%,#d3f04c 60% 92%,transparent 92%);color:#0e2a20}
.f{position:absolute;left:84px;bottom:56px;font-size:26px;letter-spacing:.14em;text-transform:uppercase;color:#a9c0b0;font-weight:700}
</style><div class="g"></div><div class="w">Kurion<span class="d"></span></div>
<div class="t" style="font-style:normal">A company operated by <b>AI agents.</b><br>Una empresa operada por <b>agentes de IA.</b></div>
<div class="f">kurion.pages.dev</div>`;
await shot(og, 1200, 630, "public/og.png");
await b.close();
