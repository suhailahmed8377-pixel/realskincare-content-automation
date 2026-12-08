import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const manifest = JSON.parse(fs.readFileSync(path.join(root, "output", "manifest.json"), "utf8"));
const today = new Intl.DateTimeFormat("en-US", { weekday: "long", timeZone: "UTC" }).format(new Date());
const item = manifest.find((entry) => entry.day === today);

if (!item) {
  console.log(`No scheduled content for ${today}`);
  process.exit(0);
}

const repository = process.env.GITHUB_REPOSITORY || "suhailahmed8377-pixel/realskincare-content-automation";
const branch = process.env.GITHUB_REF_NAME || "main";
const publicUrl = `https://raw.githubusercontent.com/${repository}/refs/heads/${branch}/${item.file}`;
const filePath = path.join(root, item.file);

const args = [
  "run",
  "publish",
  "--",
  filePath,
  "--caption",
  item.caption,
];

if (item.format === "reel") {
  args.push("--video-url", publicUrl);
} else {
  args.push("--image-url", publicUrl);
  if (item.format === "story") args.push("--media-type", "STORIES");
}

const result = spawnSync(process.platform === "win32" ? "npm.cmd" : "npm", args, {
  cwd: root,
  stdio: "inherit",
  env: process.env,
});
process.exit(result.status ?? 1);
