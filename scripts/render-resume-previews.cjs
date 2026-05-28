const fs = require("fs");
const path = require("path");
const { PDFDocument } = require(
  "C:/Users/Administrator.DESKTOP-NATEN7A/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/.pnpm/pdf-lib@1.17.1/node_modules/pdf-lib"
);
const { chromium } = require(
  "C:/Users/Administrator.DESKTOP-NATEN7A/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/.pnpm/playwright@1.60.0/node_modules/playwright"
);

const resumes = [
  "planning-resume",
  "field-resume",
];

const root = process.cwd();
const previewRoot = path.join(root, "public", "resume-previews");

async function main() {
  const browser = await chromium.launch({
    executablePath: "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  });
  const page = await browser.newPage({ viewport: { width: 1100, height: 1500 } });

  for (const slug of resumes) {
    const pdfPath = path.join(root, "public", "resumes", `${slug}.pdf`);
    if (!fs.existsSync(pdfPath)) continue;
    const pdf = await PDFDocument.load(fs.readFileSync(pdfPath));
    const pageTotal = Math.min(pdf.getPageCount(), 3);

    const outDir = path.join(previewRoot, slug);
    fs.mkdirSync(outDir, { recursive: true });

    for (let pageNumber = 1; pageNumber <= pageTotal; pageNumber += 1) {
      const url = `http://localhost:5173/preview-renderer.html?pdf=/resumes/${slug}.pdf&page=${pageNumber}`;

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
