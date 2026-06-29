/* KG // LUMEN — asset pipeline (§37). Transcodes the real source media to
   web-optimized, slugged outputs in lumen/assets/{video,img}. Run via the
   runner in .assetbuild (which installs ffmpeg-static + sharp). Idempotent. */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const ffmpeg = (await import("ffmpeg-static")).default;
let sharp = null; try { sharp = (await import("sharp")).default; } catch { /* optional */ }

const ROOT = path.resolve(fileURLToPath(import.meta.url), "..", "..");      // lumen/
const SRC = path.resolve(ROOT, "..");                                       // project root
const VID = path.join(ROOT, "assets", "video");
const IMG = path.join(ROOT, "assets", "img");
mkdirSync(VID, { recursive: true }); mkdirSync(IMG, { recursive: true });

const jobs = [
  { slug: "combat",     src: "Projects/Combat Protoype/Comabt Prototype.mp4" },
  { slug: "fps-horror", src: "Projects/FPS Horror/DAY6 LINKDIN.mp4" },
  { slug: "decay",      src: "Projects/Decay System/Decay system.mp4" },
  { slug: "soft-cover", src: "Projects/Soft Cover System/Soft Cover System.mp4" },
  { slug: "porsche",    src: "Projects/Car Cinematic Shot/Shot_01.mp4" }
];
const mb = (p) => (statSync(p).size / 1048576).toFixed(1);
const run = (args) => execFileSync(ffmpeg, args, { stdio: ["ignore", "ignore", "ignore"] });

for (const j of jobs) {
  const input = path.join(SRC, j.src);
  if (!existsSync(input)) { console.log("MISS " + j.src); continue; }
  const mp4 = path.join(VID, j.slug + ".mp4");
  const webm = path.join(VID, j.slug + ".webm");
  const poster = path.join(VID, j.slug + "-poster.jpg");
  try {
    // 20s looping-friendly preview, 720p, silent, faststart
    run(["-y", "-i", input, "-t", "20", "-an", "-vf", "scale=1280:-2,fps=30",
      "-c:v", "libx264", "-profile:v", "high", "-crf", "26", "-preset", "veryfast", "-movflags", "+faststart", mp4]);
    run(["-y", "-i", input, "-t", "20", "-an", "-vf", "scale=1280:-2,fps=30",
      "-c:v", "libvpx-vp9", "-b:v", "0", "-crf", "36", "-row-mt", "1", "-deadline", "good", "-cpu-used", "4", webm]);
    run(["-y", "-ss", "1.5", "-i", input, "-frames:v", "1", "-q:v", "4", "-vf", "scale=1280:-2", poster]);
    console.log(`OK ${j.slug}  mp4=${mb(mp4)}MB webm=${mb(webm)}MB poster=${mb(poster)}MB`);
  } catch (e) { console.log("FAIL " + j.slug + " — " + (e.message || e).toString().slice(0, 120)); }
}

// portrait → webp (+ keep jpg)
if (sharp) {
  try {
    const p = path.join(SRC, "GANGANI KRISH PRAKASHBHAI.jpeg");
    if (existsSync(p)) {
      await sharp(p).resize(1200).webp({ quality: 80 }).toFile(path.join(IMG, "krish-portrait.webp"));
      await sharp(p).resize(1200).jpeg({ quality: 82 }).toFile(path.join(IMG, "krish-portrait.jpg"));
      console.log("OK portrait → krish-portrait.{webp,jpg}");
    }
  } catch (e) { console.log("FAIL portrait — " + (e.message || e).toString().slice(0, 120)); }
} else { console.log("SKIP portrait (no sharp)"); }
console.log("DONE asset build");
