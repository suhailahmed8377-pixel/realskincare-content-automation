# RealSkinCare Content Automation

Generates Instagram Reels, feed posts, and story images with free open-source tools.

## Stack

- Node.js
- FFmpeg for 1080x1080, 1080x1920, and MP4 output
- Meta Instagram Graph API for publishing
- GitHub Actions for optional scheduled runs

## Local setup

```powershell
copy .env.example .env
npm run generate
```

Generated files appear in `output/`.

## Generate and publish

Set `META_ACCESS_TOKEN` and `INSTAGRAM_ACCOUNT_ID` in `.env`.

```powershell
npm run publish -- output/topic.mp4 --caption "Your caption" --video-url "https://raw.githubusercontent.com/OWNER/REPO/main/output/topic.mp4"
npm run publish -- output/topic.jpg --caption "Your caption" --image-url "https://raw.githubusercontent.com/OWNER/REPO/main/output/topic.jpg"
npm run publish -- output/story.png --image-url "https://raw.githubusercontent.com/OWNER/REPO/main/output/story.png" --media-type STORIES
```

Instagram Graph API publishing for feed images requires a publicly reachable hosted image. Reels can be uploaded directly from the local file.

## Safety

- Keep educational skincare content non-diagnostic.
- Add a patch-test and dermatologist disclaimer where appropriate.
- Review every draft before publication.
- Never publish prescription or treatment claims without professional review.
