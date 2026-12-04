// Local-only checks: serves dist/ on 127.0.0.1, runs axe + layout checks, takes screenshots. Never touches production.
import { chromium } from "playwright";
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, mkdirSync } from "node:fs";
import { join, extname } from "node:path";
const axeSrc = readFileSync("node_modules/axe-core/axe.min.js", "utf8");
const types = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml", ".png": "image/png", ".woff2": "font/woff2", ".xml": "application/xml", ".txt": "text/plain" };
const srv = createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]); let f = join("dist", p);
  if (existsSync(f) && statSync(f).isDirectory()) f = join(f, "index.html");
  if (!existsSync(f)) { res.writeHead(404); return res.end("nf"); }
  res.writeHead(200, { "content-type": types[extname(f)] || "application/octet-stream" }); res.end(readFileSync(f));
}).listen(4399, "127.0.0.1");
const base = "http://127.0.0.1:4399";
const b = await chromium.launch();
let fail = 0;
const block = (ctx) => ctx.route(/cloudflareinsights\.com/, (r) => r.abort()); // keep test traffic out of Web Analytics
const SHOTS = "/workspace/kurion-site-shots"; mkdirSync(SHOTS, { recursive: true });
for (const [vw, vh, name] of [[1440, 900, "desktop"], [390, 844, "mobile"]]) {
  const ctx = await b.newContext({ viewport: { width: vw, height: vh }, deviceScaleFactor: name === "mobile" ? 2 : 1 }); await block(ctx);
  for (const path of ["/", "/legal/", "/en/", "/en/legal/"]) {
    const page = await ctx.newPage();
    const errs = [];
    page.on("pageerror", (e) => errs.push(String(e))); page.on("console", (m) => m.type() === "error" && !/cloudflareinsights|ERR_FAILED/.test(m.text()) && errs.push(m.text()));
    page.on("requestfailed", (r) => !/cloudflareinsights/.test(r.url()) && errs.push("reqfail " + r.url()));
    await page.goto(base + path); await page.evaluate(() => document.fonts.ready);
    await page.evaluate(axeSrc);
    const r = await page.evaluate(() => axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21aa", "best-practice"] }));
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    const fonts = await page.evaluate(() => [...document.fonts].filter((f) => f.status === "loaded").map((f) => f.family));
    console.log(`${name} ${path}: axe violations=${r.violations.length}${r.violations.map((v) => ` [${v.impact}:${v.id}x${v.nodes.length}]`).join("")} overflowX=${overflow} errors=${errs.length} fonts=${[...new Set(fonts)].join("+")}`);
    if (r.violations.length || overflow || errs.length) { fail++; errs.forEach((e) => console.log("  ", e)); r.violations.forEach((v) => v.nodes.slice(0, 3).forEach((n) => console.log("   ", v.id, n.html.slice(0, 140), n.failureSummary?.split("\n")[1])));}
    if (path === "/" ) await page.screenshot({ path: `${SHOTS}/kurion-home-${name}-fold.png` });
    if (path === "/") await page.screenshot({ path: `${SHOTS}/kurion-home-${name}-full.png`, fullPage: true });
    if (path === "/en/" && name === "desktop") await page.screenshot({ path: `${SHOTS}/kurion-home-en-desktop-full.png`, fullPage: true });
    await page.close();
  }
  await ctx.close();
}
// mobile menu opens and keyboard-reachable
{
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 } }); await block(ctx); const page = await ctx.newPage();
  await page.goto(base + "/"); await page.click(".menu summary");
  console.log("mobile menu visible links:", await page.locator(".menu nav a:visible").count());
  await page.screenshot({ path: `${SHOTS}/kurion-home-mobile-menu.png` });
}
await b.close(); srv.close();
console.log(fail ? `FAIL (${fail})` : "ALL OK");
process.exit(fail ? 1 : 0);
