# RealSkinCare Daily Content

Research-first content preparation for `@realskincare.in`: one Canva Bulk Create CSV each day containing five Stories, two 15-second Reel scripts, and five five-slide feed carousels.

## Free editing stack

- **Canva Free** for branded layouts and exports. The repository prepares copy and scene/slide fields as `canva/daily-batch.csv`; it does not claim to control or export Canva designs automatically.
- **Kdenlive** for the final video edit: [official project](https://github.com/KDE/kdenlive), [download](https://kdenlive.org/download/). Kdenlive is GPL-3.0, local desktop software with no usage-credit meter. Use standard editing features; optional third-party AI services are not required.
- **Shotcut** is a second GPL-3.0 option: [official project](https://github.com/mltframework/shotcut).
- PubMed E-utilities for daily research discovery.

## Daily preparation

Requires Node.js 20+ and an internet connection:

```powershell
npm run daily
```

The command refreshes `research/niche-research.md` and `.json`, then creates:

- `canva/daily-batch.csv` — Canva Bulk Create import data
- `canva/daily-batch.json` — the same daily content in structured form

The scheduled GitHub Action runs at 10:00 India Standard Time and commits the research and CSV. It prepares content only; it does not post to Instagram.

## Canva and Kdenlive workflow

1. In Canva, create three Free templates: Story/Reel 1080x1920, and a five-slide feed carousel 1080x1350. Use the same field names as the CSV columns and Canva **Apps → Bulk Create** to map text fields.
2. Use the design notes in `canva/design-system.md`. Place real product photography and genuine RealSkinCare app screenshots/screen recordings; do not fabricate app UI or skin outcomes.
3. Export the two Reel designs as MP4. In Kdenlive, cut the three supplied scene beats to five seconds each (15 seconds total), add authentic app screen recordings or licensed footage, captions, and a voice track/music only when rights are clear.
4. Review the factual copy, exported visuals, captions, accessibility, and links before posting.

## Verified RealSkinCare app details

The public Android app README documents email/password accounts, a skin profile with skin-type and climate choices, AM/PM routine steps that can be created/toggled/deleted, and skincare guides linked to the website:

- App download: <https://realskincare-android.web.app/>
- Website: <https://realskincare.in/>
- Feature source: <https://github.com/suhailahmed8377-pixel/realskincare-android>

The content describes these documented functions, not diagnosis or personalised treatment. Skincare research results are discovery leads; verify the full paper before making a medical or product claim.

## Publishing

No automatic publishing is enabled. Instagram publishing needs a professional account, Meta Graph API permissions and valid credentials, plus review of the final Canva/Kdenlive exports. This workflow deliberately stops at an import-ready, reviewable batch; it cannot publish Canva designs that have not been exported.
