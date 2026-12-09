import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const researchPath = path.join(root, "research", "niche-research.json");
if (!fs.existsSync(researchPath)) {
  throw new Error("Run `npm run research` first; daily batches must have research notes.");
}

const research = JSON.parse(fs.readFileSync(researchPath, "utf8"));
const website = "https://realskincare.in/";
const app = "https://realskincare-android.web.app/";
const appSource = "https://github.com/suhailahmed8377-pixel/realskincare-android";

const campaigns = [
  {
    topic: "Personalise your profile",
    hook: "Start with what is true for you.",
    insight: "The app profile stores your selected skin type and climate; it is a personal organiser, not a diagnosis.",
    prompt: "Which matters most when you plan a routine: skin feel, climate, or the steps you can stick with?",
    action: "Set your profile, then add only the steps you actually use.",
    appAction: "Open Profile, choose a listed skin type and climate, then add your own routine.",
    question: "Which profile step should we show on screen next?",
  },
  {
    topic: "Build a routine you can track",
    hook: "Make the routine easy to repeat.",
    insight: "The RealSkinCare tracker lets you create, toggle, and delete morning or evening steps.",
    prompt: "Are you more likely to remember a routine when it is a short checklist?",
    action: "Start with the steps you already use; keep the list manageable.",
    appAction: "Create AM or PM steps, then tap each one as you complete it.",
    question: "What is one step you never want to forget?",
  },
  {
    topic: "Cleanse and notice",
    hook: "Pay attention to how your skin feels.",
    insight: "A tight or uncomfortable feeling is a cue to review your routine, not a diagnosis on its own.",
    prompt: "After cleansing, does your skin usually feel comfortable, dry, or unchanged?",
    action: "Notice patterns and introduce product changes one at a time.",
    appAction: "Log the cleanser step in your routine and use the tracker consistently.",
    question: "Want a future guide on cleanser labels or routine tracking?",
    researchTopic: "sensitive-skin",
  },
  {
    topic: "A sun-care routine reminder",
    hook: "Keep sun protection in the plan.",
    insight: "Choose a broad-spectrum sunscreen that suits you and follow its label for application and reapplication.",
    prompt: "What helps you remember your sun-care routine?",
    action: "Pair the habit with a consistent time or routine cue.",
    appAction: "Add your chosen sun-care step to your AM routine checklist.",
    question: "Would an AM routine-tracker demo be useful?",
    researchTopic: "sunscreen",
  },
  {
    topic: "Skin-barrier basics",
    hook: "Simple and consistent can be a good start.",
    insight: "Skin-barrier research is complex; one product or ingredient is not a universal fix.",
    prompt: "Do you prefer a short routine or a detailed one?",
    action: "Keep notes on your own routine and get professional advice for persistent irritation.",
    appAction: "Use AM/PM steps to record the routine you choose to follow.",
    question: "Which skin-barrier question should our next research brief explore?",
    researchTopic: "barrier",
  },
  {
    topic: "Explore RealSkinCare guides",
    hook: "Learn first. Choose what fits you.",
    insight: "The website links Indian skincare guides; the Android app separately tracks steps you choose.",
    prompt: "What would help you most: a guide, a product-label explainer, or an app walkthrough?",
    action: "Read a guide, then discuss persistent or medical concerns with a qualified professional.",
    appAction: "Open the app's linked guides or add your own routine steps to the tracker.",
    question: "Tell us which guide you want us to research next.",
  },
  {
    topic: "Three steps, one daily ritual",
    hook: "Cleanse. Treat. Defend.",
    insight: "RÉAL presents a three-step daily regimen on its website.",
    prompt: "Which part of your routine do you want to make more consistent?",
    action: "Follow product labels and choose a routine that suits your needs.",
    appAction: "Add the AM or PM steps you choose to your RealSkinCare tracker.",
    question: "Want to see all three steps together?",
    carouselSlides: [
      "THE DAILY RITUAL\nCleanse. Treat. Defend.",
      "01 / CLEANSE\nVelvet Saffron Cleanser\nPampore Saffron + PHA 4%",
      "02 / TREAT\nObsidian Nectar Serum\nBakuchiol 1.5% + Niacinamide 5%",
      "03 / DEFEND\nSurya Gold Barrier Fluid\nSPF 50 PA++++ Invisible Veil",
      "Make the ritual yours.\nTrack your AM / PM steps in the RealSkinCare app.\nrealskincare.in",
    ],
    productSource: "Product names and listed actives are transcribed from https://realskincare.in/",
  },
];

const date = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Kolkata",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
}).format(new Date());
const dayNumber = Math.floor(Date.parse(`${date}T00:00:00Z`) / 86_400_000);
const campaign = campaigns[dayNumber % campaigns.length];

function researchSource(topic) {
  const article = research.articles.find((entry) => entry.topic === topic);
  return article
    ? `${article.title} (${article.published || "date not listed"}) · ${article.url}`
    : `PubMed topic search (${topic}): https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(topic)}`;
}

function makeRow(format, entry) {
  const scenes = entry.scenes || [];
  const slides = entry.slides || [];
  return {
    Date: date,
    Campaign: campaign.topic,
    Format: format,
    Topic: entry.topic,
    Hook: entry.hook,
    Body: entry.body || "",
    Caption: entry.caption || entry.body || "",
    CTA: entry.cta || `Learn more · ${website}`,
    Website_URL: website,
    App_URL: app,
    Design_Notes: format === "Post"
      ? "1080x1350 carousel · 5 slides · premium editorial layout"
      : "1080x1920 vertical · premium editorial layout",
    Duration_Seconds: format === "Reel" ? "15" : "",
    Scene_1: scenes[0] || "",
    Scene_2: scenes[1] || "",
    Scene_3: scenes[2] || "",
    Slide_1: slides[0] || "",
    Slide_2: slides[1] || "",
    Slide_3: slides[2] || "",
    Slide_4: slides[3] || "",
    Slide_5: slides[4] || "",
    Research_Source: entry.researchTopic
      ? researchSource(entry.researchTopic)
      : entry.source || "No medical claim; editorial prompt.",
    App_CTA: entry.appCta || `Explore the Android app · ${app}`,
  };
}

const stories = [
  makeRow("Story", {
    topic: `${campaign.topic} · poll`,
    hook: campaign.hook,
    body: campaign.prompt,
    cta: "Add an Instagram poll sticker",
    source: "Audience poll; not a medical claim.",
  }),
  makeRow("Story", {
    topic: `${campaign.topic} · one useful note`,
    hook: "A note to save",
    body: campaign.insight,
    cta: `Read more · ${website}`,
    researchTopic: campaign.researchTopic,
    source: campaign.researchTopic ? undefined : `Verified app features: ${appSource}`,
  }),
  makeRow("Story", {
    topic: `${campaign.topic} · app demo`,
    hook: "Try it in the app",
    body: campaign.appAction,
    cta: `Android app · ${app}`,
    source: `Verified app features: ${appSource}`,
    appCta: `Download · ${app}`,
  }),
  makeRow("Story", {
    topic: `${campaign.topic} · today's action`,
    hook: "Keep it personal",
    body: campaign.action,
    cta: `Explore RealSkinCare · ${website}`,
    researchTopic: campaign.researchTopic,
    source: campaign.researchTopic ? undefined : `Verified app features: ${appSource}`,
  }),
  makeRow("Story", {
    topic: `${campaign.topic} · question box`,
    hook: "Help choose our next guide",
    body: campaign.question,
    cta: "Add an Instagram question sticker",
    source: "Audience research prompt; no medical advice.",
  }),
];

const reels = [
  makeRow("Reel", {
    topic: `${campaign.topic} · editorial explainer`,
    hook: campaign.hook,
    scenes: [
      `0–5 sec: Open with the question — ${campaign.prompt}`,
      `5–10 sec: Share one point — ${campaign.insight}`,
      `10–15 sec: Give one next step — ${campaign.action}`,
    ],
    caption: `${campaign.insight} Save this for your next routine check-in.`,
    cta: `Read the guide · ${website}`,
    researchTopic: campaign.researchTopic,
  }),
  makeRow("Reel", {
    topic: `${campaign.topic} · RealSkinCare app walkthrough`,
    hook: "See how the routine tracker works",
    scenes: [
      "0–5 sec: Show the real app profile or routine screen.",
      "5–10 sec: Add or open an AM/PM routine step.",
      `10–15 sec: ${campaign.appAction}`,
    ],
    caption: "Real screen recording only: the app documents profiles, AM/PM routine steps, and linked guides.",
    cta: `Get the Android app · ${app}`,
    source: `Verified app features: ${appSource}`,
    source: `Verified app features: ${appSource}`,
    appCta: `Download · ${app}`,
  }),
];

const posts = [
  makeRow("Post", {
    topic: `${campaign.topic} · five-slide explainer`,
    hook: campaign.hook,
    slides: [
      ...(campaign.carouselSlides || [
      campaign.topic,
      "Record the skin type and climate choices that fit your own situation.",
      "The app includes Humid Coastal, Dry Heat, Hard Water, and Moderate.",
      campaign.action,
      `Set up your profile · ${app}`,
      ]),
    ],
    caption: `${campaign.insight} Product information is from the brand website; follow product labels for directions.`,
    researchTopic: campaign.researchTopic,
    source: campaign.productSource || (campaign.researchTopic ? undefined : `Verified app features: ${appSource}`),
  }),
  makeRow("Post", {
    topic: `${campaign.topic} · simple checklist`,
    hook: "A small routine checklist",
    slides: [
      "Start with the products and steps you already use.",
      "Read and follow each product label.",
      "Introduce changes one at a time.",
      "Record what you do; seek advice for persistent concerns.",
      `Track AM/PM steps in the RealSkinCare app · ${app}`,
    ],
    caption: "A simple checklist for organising your own routine. The app can log steps; it does not assess or diagnose skin.",
    source: `Verified app features: ${appSource}`,
  }),
  makeRow("Post", {
    topic: `${campaign.topic} · app walkthrough`,
    hook: "Set up your RealSkinCare routine",
    slides: [
      "Create an email/password account.",
      "Choose a skin type and climate for your profile.",
      "Add steps to an AM or PM list.",
      "Tap a step to mark it complete.",
      `Get the Android app · ${app}`,
    ],
    caption: "These app features are documented in the public README. Use a demo account and genuine app screenshots in the design.",
    source: `Verified app features: ${appSource}`,
  }),
  makeRow("Post", {
    topic: `${campaign.topic} · common question`,
    hook: campaign.question,
    slides: [
      campaign.question,
      campaign.insight,
      "One routine will not suit everyone.",
      "Use the app to track steps you choose; it is not a diagnostic tool.",
      `Explore guides · ${website}`,
    ],
    caption: "Share what you would like us to research next. We'll review reliable sources before making skincare claims.",
    researchTopic: campaign.researchTopic,
    source: campaign.researchTopic ? undefined : `Verified app features: ${appSource}`,
  }),
  makeRow("Post", {
    topic: `${campaign.topic} · routine reflection`,
    hook: "A routine you can review",
    slides: [
      "What did you use this morning?",
      "What did you use this evening?",
      "Did you follow the label directions?",
      "Note persistent discomfort and seek qualified advice.",
      `Keep your own checklist in RealSkinCare · ${app}`,
    ],
    caption: "A reflective routine prompt, not medical advice. For ongoing symptoms or reactions, consult a qualified health professional.",
    source: `Verified app features: ${appSource}`,
  }),
];

const rows = [...stories, ...reels, ...posts];
const counts = {
  stories: stories.length,
  reels: reels.length,
  posts: posts.length,
};
if (counts.stories !== 5 || counts.reels !== 2 || counts.posts !== 5 ||
    reels.some((row) => row.Duration_Seconds !== "15" || !row.Scene_1 || !row.Scene_2 || !row.Scene_3)) {
  throw new Error("Daily batch must contain exactly 5 stories, 2 scripted 15-second reels, and 5 posts.");
}

function csvEscape(value) {
  return `"${String(value ?? "").replaceAll('"', '""')}"`;
}

const columns = Object.keys(rows[0]);
const csv = [
  columns.map(csvEscape).join(","),
  ...rows.map((row) => columns.map((column) => csvEscape(row[column])).join(",")),
].join("\r\n");
const canvaDir = path.join(root, "canva");
fs.mkdirSync(canvaDir, { recursive: true });
fs.writeFileSync(path.join(canvaDir, "daily-batch.csv"), `${csv}\r\n`, "utf8");
fs.writeFileSync(
  path.join(canvaDir, "daily-batch.json"),
  JSON.stringify({ date, campaign: campaign.topic, counts, items: rows }, null, 2),
);
console.log(`Created Canva batch for ${date} — ${campaign.topic}: 5 stories, 2 x 15s reels, 5 posts.`);
