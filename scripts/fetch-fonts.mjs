/* Vendor the LUMEN web fonts locally (§5, §37) — fetch Google Fonts CSS with a
   browser UA, keep latin @font-face blocks, download their woff2, rewrite to
   local paths, emit assets/css/fonts.css. Run once; no runtime CDN afterward. */
import { writeFileSync, mkdirSync } from "node:fs";
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36";
const CSS = "https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@500;600;700&family=Manrope:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap";
mkdirSync("assets/fonts", { recursive: true });

const css = await (await fetch(CSS, { headers: { "User-Agent": UA } })).text();
const blocks = css.split("@font-face").filter(function (b) { return b.indexOf("woff2") >= 0; });
let out = "/* KG // LUMEN — self-hosted fonts (vendored, no runtime CDN) */\n", i = 0;
for (const raw of blocks) {
  const isLatin = raw.indexOf("U+0000-00FF") >= 0 || raw.indexOf("U+0100-024F") >= 0 || raw.indexOf("unicode-range") < 0;
  if (!isLatin) continue;
  const m = /url\((https:\/\/[^)]+\.woff2)\)/.exec(raw);
  if (!m) continue;
  const buf = Buffer.from(await (await fetch(m[1])).arrayBuffer());
  const name = "kg-" + (i++) + ".woff2";
  writeFileSync("assets/fonts/" + name, buf);
  out += "@font-face" + raw.replace(m[1], "../fonts/" + name).trimEnd() + "\n";
}
writeFileSync("assets/css/fonts.css", out);
console.log("DONE fonts:", i, "woff2 files vendored");
