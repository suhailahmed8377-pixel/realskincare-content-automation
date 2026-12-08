import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const topics = [
  { key: "barrier", term: '"skin barrier" AND (moisturizer OR emollient)' },
  { key: "sunscreen", term: "sunscreen AND (photoprotection OR sun protection)" },
  { key: "pigmentation", term: "(melasma OR hyperpigmentation) AND sunscreen" },
  { key: "sensitive-skin", term: "(sensitive skin OR irritation) AND cleanser" },
];

async function fetchJson(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`PubMed request failed: ${response.status} ${response.statusText}`);
  return response.json();
}

const articles = [];
const titleKeywords = {
  barrier: /skin barrier|skin moistur|ceramide/i,
  sunscreen: /sunscreen|photoprotection/i,
  pigmentation: /melasma|hyperpigmentation|photoprotection/i,
  "sensitive-skin": /sensitive skin|skin sensitivity|contact dermatitis|cleanser|cleansing/i,
};

for (const topic of topics) {
  const searchUrl = new URL("https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi");
  searchUrl.searchParams.set("db", "pubmed");
  searchUrl.searchParams.set("term", `${topic.term} AND (2020:2026[pdat])`);
  searchUrl.searchParams.set("retmode", "json");
  searchUrl.searchParams.set("retmax", "5");
  searchUrl.searchParams.set("sort", "relevance");

  const search = await fetchJson(searchUrl);
  const ids = search.esearchresult?.idlist || [];
  if (!ids.length) continue;

  const summaryUrl = new URL("https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esummary.fcgi");
  summaryUrl.searchParams.set("db", "pubmed");
  summaryUrl.searchParams.set("id", ids.join(","));
  summaryUrl.searchParams.set("retmode", "json");
  const summary = await fetchJson(summaryUrl);

  for (const id of ids) {
    const article = summary.result?.[id];
    if (!article) continue;
    if (!titleKeywords[topic.key].test(article.title)) continue;
    articles.push({
      topic: topic.key,
      pmid: id,
      title: article.title,
      journal: article.fulljournalname || article.source,
      published: article.pubdate,
      url: `https://pubmed.ncbi.nlm.nih.gov/${id}/`,
    });
  }
}

const unique = [...new Map(articles.map((article) => [article.pmid, article])).values()];
const generatedAt = new Date().toISOString();
const briefDir = path.join(root, "research");
fs.mkdirSync(briefDir, { recursive: true });
fs.writeFileSync(
  path.join(briefDir, "niche-research.json"),
  JSON.stringify({ generatedAt, articles: unique }, null, 2),
);

const markdown = [
  "# RealSkinCare niche research",
  "",
  `Generated: ${generatedAt}`,
  "",
  "Recent PubMed discovery results. These are leads for editorial review, not verified support for product claims.",
  "",
  ...unique.map((article) =>
    `- **${article.topic}** — [${article.title}](${article.url}) · ${article.journal || "Journal"} (${article.published || "n.d."})`,
  ),
  "",
  "## Editorial guardrails",
  "",
  "- Verify the full paper and population before using a research claim.",
  "- Keep posts educational; do not diagnose or promise treatment outcomes.",
  "- Use product and app statements only when verified on RealSkinCare's public site or app documentation.",
  "- App functionality reference: https://github.com/suhailahmed8377-pixel/realskincare-android",
];
fs.writeFileSync(path.join(briefDir, "niche-research.md"), markdown.join("\n"));
console.log(`Saved ${unique.length} research leads across ${topics.length} skincare topics.`);
