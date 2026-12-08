import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const output = path.join(root, "output");
fs.mkdirSync(output, { recursive: true });

const calendarPath = process.argv[2]
  ? path.resolve(process.argv[2])
  : path.join(root, "content", "calendar.json");
const calendar = JSON.parse(fs.readFileSync(calendarPath, "utf8"));

function wrapText(value, maxChars = 24) {
  const words = value.split(/\s+/);
  const lines = [];
  let line = "";
  for (const word of words) {
    if (`${line} ${word}`.trim().length <= maxChars) {
      line = `${line} ${word}`.trim();
    } else {
      if (line) lines.push(line);
      line = word;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function escapeDrawtext(value) {
  return value
    .replaceAll("\\", "\\\\")
    .replaceAll(":", "\\:")
    .replaceAll("'", "\\'")
    .replaceAll(",", "\\,");
}

function drawtext(text, x, y, size, color = "0x242424") {
  return `drawtext=fontfile=C\\\\:/Windows/Fonts/arial.ttf:text='${escapeDrawtext(text)}':x=${x}:y=${y}:fontsize=${size}:fontcolor=${color}`;
}

function safeName(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

const manifest = [];
for (const item of calendar) {
  const name = safeName(item.topic);
  const isVertical = item.format === "reel" || item.format === "story";
  const width = 1080;
  const height = isVertical ? 1920 : 1080;
  const titleLines = wrapText(item.hook, isVertical ? 20 : 23).slice(0, 5);
  const bodyLines = wrapText(item.caption, isVertical ? 24 : 28).slice(0, 7);
  const titleY = isVertical ? 560 : 300;
  const bodyY = titleY + titleLines.length * 82 + 80;
  const filters = [
    drawtext("@realskincare.in", 70, 80, 34),
    ...titleLines.map((line, index) => drawtext(line, 70, titleY + index * 82, 68)),
    ...bodyLines.map((line, index) => drawtext(line, 70, bodyY + index * 50, 40)),
  ];

  if (item.format === "reel") {
    const reelPath = path.join(output, `${name}.mp4`);
    const result = spawnSync("ffmpeg", [
      "-y",
      "-f", "lavfi",
      "-i", `color=c=0xF7F1E8:s=${width}x${height}:d=8`,
      "-t", "8",
      "-r", "24",
      "-vf", filters.join(","),
      "-c:v", "libx264",
      "-pix_fmt", "yuv420p",
      "-movflags", "+faststart",
      reelPath,
    ], { stdio: "inherit" });
    if (result.status !== 0) throw new Error(`FFmpeg failed for ${item.topic}`);
  } else {
    const imagePath = path.join(output, `${name}.${item.format === "story" ? "png" : "jpg"}`);
    const result = spawnSync("ffmpeg", [
      "-y",
      "-f", "lavfi",
      "-i", `color=c=0xF7F1E8:s=${width}x${height}:d=1`,
      "-vf", filters.join(","),
      "-frames:v", "1",
      imagePath,
    ], { stdio: "inherit" });
    if (result.status !== 0) throw new Error(`FFmpeg failed for ${item.topic}`);
  }

  manifest.push({
    day: item.day,
    format: item.format,
    topic: item.topic,
    caption: item.caption,
    file: path.relative(root, path.join(output,
      item.format === "reel"
        ? `${name}.mp4`
        : `${name}.${item.format === "story" ? "png" : "jpg"}`)).replaceAll("\\", "/"),
  });
}

fs.writeFileSync(path.join(output, "manifest.json"), JSON.stringify(manifest, null, 2));
console.log(JSON.stringify(manifest, null, 2));
