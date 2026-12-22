import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const RAW_DIR = path.resolve(process.cwd(), "assets", "raw");
const OUT_DIR = path.resolve(process.cwd(), "public", "images");
const MAX_WIDTH = 1600;
const JPG_QUALITY = 84;
const WEBP_QUALITY = 82;

/**
 * Crop percentages remove corner screenshot UI icons (mute button & 1/2 badges)
 * while preserving 100% width, rooflines, brand emblem, and steel stilt supports.
 */
const ASSETS = [
  {
    source: "hero-branding.jpg",
    target: "hero-branding",
    cropTop: 0,
    cropBottom: 0.08, // removes bottom-right mute icon below curved stone steps
  },
  {
    source: "veranda-swing.jpg",
    target: "veranda-swing",
    cropTop: 0,
    cropBottom: 0, // clean photo, no UI icons
  },
  {
    source: "exterior-hill.jpg",
    target: "exterior-hill",
    cropTop: 0,
    cropBottom: 0.11, // removes bottom-right mute icon in foreground grass
  },
  {
    source: "stilt-cabin-mist-1.jpg",
    target: "stilt-cabin-mist-1",
    cropTop: 0.08, // removes top-right 1/2 badge
    cropBottom: 0.08, // removes bottom-right mute icon
  },
  {
    source: "stilt-cabin-mist-2.jpg",
    target: "stilt-cabin-mist-2",
    cropTop: 0.08, // removes top-right 2/2 badge
    cropBottom: 0.08, // removes bottom-right mute icon
  },
];

function commandExists(cmd) {
  try {
    execFileSync("which", [cmd], { stdio: "ignore" });
    return true;
  } catch {
    return false;
  }
}

function pythonHasPillow() {
  if (!commandExists("python3")) return false;
  try {
    execFileSync("python3", ["-c", "from PIL import Image"], { stdio: "ignore" });
    return true;
  } catch {
    return false;
  }
}

async function trySharp() {
  try {
    const mod = await import("sharp");
    return mod.default ?? mod;
  } catch {
    return null;
  }
}

async function processWithSharp(sharp, asset, srcPath, outJpg, outWebp) {
  const oriented = sharp(srcPath).rotate();
  const meta = await oriented.metadata();
  const width = meta.width ?? 0;
  const height = meta.height ?? 0;
  if (!width || !height) {
    throw new Error(`Unable to read dimensions for ${asset.source}`);
  }

  const topPx = Math.round(height * asset.cropTop);
  const bottomPx = Math.round(height * asset.cropBottom);
  const cropHeight = Math.max(1, height - topPx - bottomPx);

  let pipeline = sharp(srcPath).rotate();
  if (topPx > 0 || bottomPx > 0) {
    pipeline = pipeline.extract({
      left: 0,
      top: topPx,
      width,
      height: cropHeight,
    });
  }
  pipeline = pipeline.resize({
    width: MAX_WIDTH,
    withoutEnlargement: true,
  });

  await pipeline.clone().jpeg({ quality: JPG_QUALITY, mozjpeg: true }).toFile(outJpg);
  await pipeline.clone().webp({ quality: WEBP_QUALITY }).toFile(outWebp);
}

function processWithMagick(cmd, asset, srcPath, outJpg, outWebp) {
  const keepPct = Math.round((1 - asset.cropTop - asset.cropBottom) * 10000) / 100;
  const offsetPct = Math.round(asset.cropTop * 10000) / 100;
  const args = [
    srcPath,
    "-auto-orient",
    "-strip",
  ];
  if (asset.cropTop > 0 || asset.cropBottom > 0) {
    args.push("-gravity", "North", "-crop", `100%x${keepPct}%+0+${offsetPct}%`, "+repage");
  }
  args.push("-resize", `${MAX_WIDTH}x>`, "-quality", String(JPG_QUALITY), outJpg);
  execFileSync(cmd, args, { stdio: "inherit" });

  const webpArgs = [outJpg, "-quality", String(WEBP_QUALITY), outWebp];
  try {
    execFileSync(cmd, webpArgs, { stdio: "ignore" });
  } catch {
    // WebP delegate optional
  }
}

function processWithFfmpeg(asset, srcPath, outJpg, outWebp) {
  const keepRatio = (1 - asset.cropTop - asset.cropBottom).toFixed(4);
  const topRatio = asset.cropTop.toFixed(4);
  const vf = `crop=iw:trunc(ih*${keepRatio}/2)*2:0:trunc(ih*${topRatio}/2)*2,scale='min(${MAX_WIDTH},iw)':-2`;

  execFileSync(
    "ffmpeg",
    ["-y", "-loglevel", "error", "-i", srcPath, "-vf", vf, "-map_metadata", "-1", "-q:v", "3", outJpg],
    { stdio: "inherit" }
  );
  try {
    execFileSync(
      "ffmpeg",
      ["-y", "-loglevel", "error", "-i", srcPath, "-vf", vf, "-map_metadata", "-1", "-quality", String(WEBP_QUALITY), outWebp],
      { stdio: "ignore" }
    );
  } catch {
    // libwebp optional in ffmpeg builds
  }
}

function processWithPillow(asset, srcPath, outJpg, outWebp) {
  const script = [
    "import sys",
    "from PIL import Image, ImageOps",
    "src, out_jpg, out_webp, ct, cb, max_w, jq, wq = sys.argv[1:]",
    "ct, cb, max_w, jq, wq = float(ct), float(cb), int(max_w), int(jq), int(wq)",
    "img = ImageOps.exif_transpose(Image.open(src)).convert('RGB')",
    "w, h = img.size",
    "top = int(round(h * ct))",
    "bottom = h - int(round(h * cb))",
    "if ct > 0 or cb > 0: img = img.crop((0, top, w, max(top + 1, bottom)))",
    "if img.width > max_w:",
    "    nh = int(round(img.height * (max_w / img.width)))",
    "    img = img.resize((max_w, nh), Image.Resampling.LANCZOS)",
    "img.save(out_jpg, 'JPEG', quality=jq, optimize=True, progressive=True)",
    "try: img.save(out_webp, 'WEBP', quality=wq, method=6)",
    "except Exception: pass",
  ].join("\n");

  execFileSync(
    "python3",
    [
      "-c",
      script,
      srcPath,
      outJpg,
      outWebp,
      String(asset.cropTop),
      String(asset.cropBottom),
      String(MAX_WIDTH),
      String(JPG_QUALITY),
      String(WEBP_QUALITY),
    ],
    { stdio: "inherit" }
  );
}

async function main() {
  if (!fs.existsSync(RAW_DIR)) {
    console.error(`Missing source folder: ${RAW_DIR}`);
    process.exit(1);
  }
  fs.mkdirSync(OUT_DIR, { recursive: true });

  const sharp = await trySharp();
  let backend = "none";
  if (sharp) backend = "sharp";
  else if (commandExists("magick")) backend = "magick";
  else if (commandExists("convert")) backend = "convert";
  else if (commandExists("ffmpeg")) backend = "ffmpeg";
  else if (pythonHasPillow()) backend = "pillow";

  console.log(`Image optimization backend: ${backend}`);

  if (backend === "none") {
    console.warn(
      "WARNING: No image processor (sharp, ImageMagick, ffmpeg, or Python Pillow) found.\n" +
        "Copying raw files unchanged — corner UI icons will NOT be cropped.\n" +
        "Install one (e.g. `pkg install ffmpeg` or `pkg install imagemagick` or `npm i -D sharp`) and re-run `npm run optimize-images`."
    );
  }

  for (const asset of ASSETS) {
    const srcPath = path.join(RAW_DIR, asset.source);
    if (!fs.existsSync(srcPath)) {
      console.error(`Missing raw photo: ${srcPath}`);
      process.exitCode = 1;
      continue;
    }
    const outJpg = path.join(OUT_DIR, `${asset.target}.jpg`);
    const outWebp = path.join(OUT_DIR, `${asset.target}.webp`);

    if (backend === "sharp") {
      await processWithSharp(sharp, asset, srcPath, outJpg, outWebp);
    } else if (backend === "magick" || backend === "convert") {
      processWithMagick(backend, asset, srcPath, outJpg, outWebp);
    } else if (backend === "ffmpeg") {
      processWithFfmpeg(asset, srcPath, outJpg, outWebp);
    } else if (backend === "pillow") {
      processWithPillow(asset, srcPath, outJpg, outWebp);
    } else {
      fs.copyFileSync(srcPath, outJpg);
    }

    const kb = Math.round(fs.statSync(outJpg).size / 1024);
    const cropNote =
      asset.cropTop || asset.cropBottom
        ? `cropped top ${Math.round(asset.cropTop * 100)}% / bottom ${Math.round(asset.cropBottom * 100)}%`
        : "full frame";
    console.log(`✔ ${asset.target}.jpg (${kb} KB, ${cropNote})`);
  }
}

main().catch((err) => {
  console.error("Image optimization failed:", err);
  process.exit(1);
});
