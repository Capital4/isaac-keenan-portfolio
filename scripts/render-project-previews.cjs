const fs = require("fs");
const path = require("path");
const { chromium } = require(
  "C:/Users/Administrator.DESKTOP-NATEN7A/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/.pnpm/playwright@1.60.0/node_modules/playwright"
);

const projects = [
  "winter-accessibility-snow-removal-ethics",
  "amsterdam-smart-city-open-data",
  "inclusive-city-reconstruction-framework",
  "significant-woodlands-policy-analysis",
  "ottawa-collision-data-analysis",
  "wellington-booth-urban-analysis",
  "urban-alpes",
  "echo-des-bois",
  "etudiants-en-lignes-brisees",
];

const root = process.cwd();
const previewRoot = path.join(root, "public", "project-previews");

async function main() {
  const browser = await chromium.launch({
    executablePath: "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  });
  const page = await browser.newPage({ viewport: { width: 1100, height: 1500 } });

  for (const slug of projects) {
    const pdfPath = path.join(root, "public", "projects", `${slug}.pdf`);
    if (!fs.existsSync(pdfPath)) continue;

    const outDir = path.join(previewRoot, slug);
    fs.mkdirSync(outDir, { recursive: true });

    for (let pageNumber = 1; pageNumber <= 3; pageNumber += 1) {
      const url =
        `http://localhost:5173/preview-renderer.html?pdf=/projects/${slug}.pdf&page=${pageNumber}`;
      await page.goto(url, { waitUntil: "networkidle" });
      const canvas = page.locator("canvas[data-ready='true']");
      await canvas.waitFor({ timeout: 30000 });
      await canvas.screenshot({
        path: path.join(outDir, `page-${pageNumber}.png`),
      });
    }

    console.log(`Rendered ${slug}`);
  }

  await browser.close();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
