import { mkdirSync, writeFileSync, cpSync, rmSync, existsSync } from "node:fs";
import { SITE, EMAIL, PRODUCT_URL, REPO_URL, SITE_REPO_URL, UPDATED_ISO, T } from "./content.mjs";

const BEACON = process.env.CF_BEACON_TOKEN ?? "413e0053540744afb569ec580e07dc15"; // public Cloudflare Web Analytics site token (not a secret); set CF_BEACON_TOKEN= to build without it
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const abs = (p) => SITE + p;

function head(t, { title, desc, path, altPath, ogType = "website" }) {
  const other = t.lang === "es" ? "en" : "es";
  const esPath = t.lang === "es" ? path : altPath, enPath = t.lang === "en" ? path : altPath;
  return `<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${abs(path)}">
<link rel="alternate" hreflang="es" href="${abs(esPath)}">
<link rel="alternate" hreflang="en" href="${abs(enPath)}">
<link rel="alternate" hreflang="x-default" href="${abs(esPath)}">
<meta name="theme-color" content="#0e2a20">
<meta name="color-scheme" content="light">
<meta name="referrer" content="strict-origin-when-cross-origin">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="Kurion">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${abs(path)}">
<meta property="og:locale" content="${t.locale}">
<meta property="og:locale:alternate" content="${other === "es" ? "es_419" : "en_US"}">
<meta property="og:image" content="${abs("/og.png")}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Kurion: ${esc(t.tagline)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${abs("/og.png")}">
<link rel="preload" href="/fonts/fraunces-latin-opsz-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/hanken-grotesk-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/site.css">
`;
}

function shell(t, { title, desc, path, altPath, body, ld, main = "main" }) {
  const sectionNav = t.nav.map(([id, label], i) => `<li><a href="${t.home}#${id}"><span class="idx" aria-hidden="true">0${i + 1}</span>${esc(label)}</a></li>`).join("");
  const beacon = BEACON ? `<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token": "${BEACON}"}'></script>` : "";
  return `<!doctype html>
<html lang="${t.lang}">
${head(t, { title, desc, path, altPath })}${ld ? `<script type="application/ld+json">${JSON.stringify(ld)}</script>\n` : ""}</head>
<body>
<a class="skip" href="#${main}">${esc(t.skip)}</a>
<div class="frame">
<header class="rail">
  <div class="rail-top">
    <a class="mark" href="${t.home}" aria-label="Kurion, ${esc(t.tagline)}"><span class="mark-dot" aria-hidden="true"></span><span class="mark-word">Kurion</span></a>
    <p class="mark-tag">${esc(t.tagline)}</p>
  </div>
  <details class="menu">
    <summary><span>${esc(t.menu)}</span><span class="burger" aria-hidden="true"></span></summary>
    <nav aria-label="${esc(t.navLabel)}"><ol>${sectionNav}</ol></nav>
  </details>
  <nav class="rail-nav" aria-label="${esc(t.navLabel)}"><ol>${sectionNav}</ol></nav>
  <div class="rail-foot">
    <a class="lang" href="${t.otherHome}" hreflang="${t.otherLang}" lang="${t.otherLang}" aria-label="${esc(t.otherName)}">${esc(t.otherLabel)}</a>
    <a class="rail-legal" href="${t.legal}">${esc(t.foot.legal)}</a>
  </div>
</header>
${body}
</div>
${beacon}
</body>
</html>
`;
}

function footer(t) {
  return `<footer class="foot">
  <p>${esc(t.foot.built)}</p>
  <p>${esc(t.foot.rights)} <a href="${t.legal}">${esc(t.foot.legal)}</a> · <a href="#top">${esc(t.foot.top)}</a></p>
</footer>`;
}

function home(t) {
  const h = t.hero;
  const members = t.team.members.map((m) => card(t, m)).join("");
  const o = t.team.owner;
  const ld = {
    "@context": "https://schema.org", "@type": "Organization", name: "Kurion", url: abs(t.home),
    description: t.desc, email: EMAIL, sameAs: [REPO_URL, SITE_REPO_URL],
    
  };
  const body = `<main id="main" tabindex="-1">
<section class="hero" id="top" aria-labelledby="h1">
  <p class="eyebrow">${esc(h.eyebrow)}</p>
  <h1 id="h1"><span>${esc(h.h1a)}</span> <em>${esc(h.h1b)}</em></h1>
  <p class="lead">${esc(h.lead)}</p>
  <p class="cta-row"><a class="btn btn-solid" href="#${t.product.id}">${esc(h.cta1)}</a><a class="btn btn-line" href="#${t.team.id}">${esc(h.cta2)}</a></p>
  <aside class="ledger" aria-labelledby="ledger-h">
    <h2 id="ledger-h">${esc(h.ledgerTitle)} <span>· ${esc(h.ledgerAsOf)} ${esc(t.lang === "es" ? "4 dic 2026" : "4 Dec 2026")}</span></h2>
    <dl>${h.ledger.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
  </aside>
</section>

<section class="art" id="${t.about.id}" aria-labelledby="h-about">
  ${artHead(t.about, "h-about")}
  <div class="cols">
    <div class="prose">${t.about.p.map((p) => `<p>${esc(p)}</p>`).join("")}</div>
    <p class="margin-note">${esc(t.about.note)}</p>
  </div>
</section>

<section class="art" id="${t.product.id}" aria-labelledby="h-product">
  ${artHead(t.product, "h-product")}
  <div class="specimen">
    <div class="specimen-main">
      <p class="specimen-name">${esc(t.product.name)}</p>
      <p>${esc(t.product.p)}</p>
      <p class="cta-row"><a class="btn btn-solid" href="${PRODUCT_URL}" rel="noopener">${esc(t.product.cta)}<span class="sr-only"> (${t.lang === "es" ? "sitio externo" : "external site"})</span> <span aria-hidden="true">↗</span></a><a class="btn btn-line" href="${REPO_URL}" rel="noopener">${esc(t.product.cta2)}<span class="sr-only"> (${t.lang === "es" ? "sitio externo" : "external site"})</span> <span aria-hidden="true">↗</span></a></p>
    </div>
    <dl class="specs">${t.product.specs.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
  </div>
</section>

<section class="art" id="${t.team.id}" aria-labelledby="h-team">
  ${artHead(t.team, "h-team")}
  <p class="art-lead">${esc(t.team.lead)}</p>
  <ul class="team">${members}</ul>
  <div class="owner">
    <p class="owner-label">${esc(t.team.legendHuman)}</p>
    ${card(t, o, "div")}
  </div>
  <p class="fineprint">${esc(t.team.ownerNote)}</p>
</section>

<section class="art" id="${t.principles.id}" aria-labelledby="h-principles">
  ${artHead(t.principles, "h-principles")}
  <p class="art-lead">${esc(t.principles.lead)}</p>
  <ol class="rules">${t.principles.items.map(([a, b], i) => `<li><span class="rule-n" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span><div><h3>${esc(a)}</h3><p>${esc(b)}</p></div></li>`).join("")}</ol>
</section>

<section class="art contact" id="${t.contact.id}" aria-labelledby="h-contact">
  ${artHead(t.contact, "h-contact")}
  <p class="art-lead">${esc(t.contact.p)}</p>
  <dl class="specs contact-list">
    <div><dt>${esc(t.contact.emailLabel)}</dt><dd><a class="big-link" href="mailto:${EMAIL}">${EMAIL}</a></dd></div>
    <div><dt>${esc(t.contact.codeLabel)}</dt><dd><a href="${REPO_URL}" rel="noopener">${esc(t.contact.repoLabel)}</a><br><a href="${SITE_REPO_URL}" rel="noopener">${esc(t.contact.siteRepoLabel)}</a></dd></div>
  </dl>
  <p class="fineprint">${esc(t.contact.note)}</p>
</section>
${footer(t)}
</main>`;
  return shell(t, { title: t.title, desc: t.desc, path: t.home, altPath: t.otherHome, body, ld });
}

function artHead(s, id) {
  return `<header class="art-head"><p class="art-n"><span class="sr-only">Art. </span><span aria-hidden="true">Art.</span> ${s.n}</p><div><p class="kicker">${esc(s.kicker)}</p><h2 id="${id}">${esc(s.h)}</h2></div></header>`;
}

function card(t, m, tag = "li") {
  const kindLabel = m.kind === "agent" ? t.team.legendAgent : t.team.legendHuman;
  return `<${tag} class="card ${m.kind}">
  <div class="mono" aria-hidden="true">${m.initials}</div>
  <div class="card-body">
    <h3>${esc(m.name)}</h3>
    <p class="kind">${esc(kindLabel)}</p>
    <dl><div><dt>${esc(t.team.roleLabel)}</dt><dd>${esc(m.role)}</dd></div><div><dt>${esc(t.team.companyLabel)}</dt><dd>${esc(t.team.company)}</dd></div></dl>
    <p class="card-desc">${esc(m.desc)}</p>
  </div>
</${tag}>`;
}

function legal(t) {
  const L = t.legalPage;
  const body = `<main id="main" tabindex="-1" class="legal">
<section class="art" aria-labelledby="h1">
  <p class="eyebrow">${esc(L.kicker)}</p>
  <h1 id="h1" class="legal-h1">${esc(L.h)}</h1>
  <p class="fineprint">${esc(L.updated)}</p>
  ${L.sections.map(([h, ps]) => `<h2 class="legal-h2">${esc(h)}</h2>${ps.map((p) => `<p class="legal-p">${p.includes(EMAIL) ? esc(p).replace(EMAIL, `<a href="mailto:${EMAIL}">${EMAIL}</a>`) : esc(p)}</p>`).join("")}`).join("\n  ")}
  <p class="cta-row"><a class="btn btn-line" href="${t.home}">${esc(L.back)}</a></p>
</section>
<footer class="foot"><p>${esc(t.foot.built)}</p><p>${esc(t.foot.rights)}</p></footer>
</main>`;
  return shell(t, { title: t.legalTitle, desc: t.legalDesc, path: t.legal, altPath: t.otherLegal, body });
}

const out = "dist";
if (existsSync(out)) rmSync(out, { recursive: true });
mkdirSync(out, { recursive: true });
cpSync("public", out, { recursive: true });
const pages = [];
function write(path, html) {
  const dir = path === "/" ? out : `${out}${path}`;
  mkdirSync(dir, { recursive: true });
  writeFileSync(`${dir}/index.html`, html);
  pages.push(path);
}
for (const lang of ["es", "en"]) { write(T[lang].home, home(T[lang])); write(T[lang].legal, legal(T[lang])); }

const urls = pages.map((p) => {
  const t = p.startsWith("/en") ? "en" : "es";
  const isLegal = p.includes("legal");
  const alt = (isLegal ? [T.es.legal, T.en.legal] : [T.es.home, T.en.home]);
  return `  <url><loc>${abs(p)}</loc><lastmod>${UPDATED_ISO}</lastmod>\n    <xhtml:link rel="alternate" hreflang="es" href="${abs(alt[0])}"/><xhtml:link rel="alternate" hreflang="en" href="${abs(alt[1])}"/><xhtml:link rel="alternate" hreflang="x-default" href="${abs(alt[0])}"/></url>`;
}).join("\n");
writeFileSync(`${out}/sitemap.xml`, `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`);
writeFileSync(`${out}/robots.txt`, `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
const cspExtra = BEACON ? " https://static.cloudflareinsights.com" : "";
const cspConnect = BEACON ? "connect-src https://cloudflareinsights.com; " : "connect-src 'none'; ";
writeFileSync(`${out}/_headers`, `/*
  Content-Security-Policy: default-src 'self'; script-src 'self'${cspExtra}; style-src 'self'; img-src 'self' data:; font-src 'self'; ${cspConnect}object-src 'none'; base-uri 'self'; form-action 'none'; frame-ancestors 'none'
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()

/fonts/*
  Cache-Control: public, max-age=31536000, immutable
/site.css
  Cache-Control: public, max-age=300
`);
console.log("built", pages.join(" "));
