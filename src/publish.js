import fs from "node:fs";
import path from "node:path";

const [, , fileArg, ...rest] = process.argv;
if (!fileArg) {
  console.error("Usage: npm run publish -- <file> --caption \"Text\" [--image-url URL] [--video-url URL]");
  process.exit(1);
}

function option(name) {
  const index = rest.indexOf(name);
  return index >= 0 ? rest[index + 1] : undefined;
}

const accessToken = process.env.META_ACCESS_TOKEN;
const accountId = process.env.INSTAGRAM_ACCOUNT_ID;
const caption = option("--caption");
const imageUrl = option("--image-url");
const videoUrl = option("--video-url");
const mediaType = option("--media-type") || (path.extname(fileArg).toLowerCase() === ".mp4" ? "REELS" : "IMAGE");

if (!accessToken || !accountId) {
  console.error("Set META_ACCESS_TOKEN and INSTAGRAM_ACCOUNT_ID in .env or the process environment.");
  process.exit(1);
}
if (!caption) {
  console.error("Provide --caption.");
  process.exit(1);
}

const filePath = path.resolve(fileArg);
if (!fs.existsSync(filePath)) {
  console.error(`File not found: ${filePath}`);
  process.exit(1);
}

const graphUrl = "https://graph.facebook.com/v23.0";

async function post(url, body, headers = {}) {
  const response = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      ...headers,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });
  const data = await response.json();
  if (!response.ok) throw new Error(JSON.stringify(data));
  return data;
}

if (path.extname(filePath).toLowerCase() === ".mp4") {
  if (!videoUrl) {
    console.error("Provide --video-url for Reels. The URL must be publicly reachable.");
    process.exit(1);
  }
  const media = await post(`${graphUrl}/${accountId}/media`, {
    media_type: "REELS",
    video_url: videoUrl,
    caption,
  });
  const published = await post(`${graphUrl}/${accountId}/media_publish`, {
    creation_id: media.id,
  });
  console.log(published);
} else {
  if (!imageUrl) {
    console.error("Provide --image-url for posts and stories.");
    process.exit(1);
  }
  const media = await post(`${graphUrl}/${accountId}/media`, {
    media_type: mediaType,
    image_url: imageUrl,
    ...(mediaType === "STORIES" ? {} : { caption }),
  });
  const published = await post(`${graphUrl}/${accountId}/media_publish`, {
    creation_id: media.id,
  });
  console.log(published);
}
