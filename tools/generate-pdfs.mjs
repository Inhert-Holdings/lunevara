import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import MarkdownIt from "markdown-it";
import puppeteer from "puppeteer";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const productsDir = path.join(__dirname, "..", "products");
const outputDir = path.join(__dirname, "..", "uploads", "products");

const md = new MarkdownIt({ html: true });

const products = [
  {
    dir: "product-1-ai-prompt-toolkit",
    filename: "The-Ultimate-AI-Prompt-Toolkit.pdf",
    title: "The Ultimate AI Prompt Toolkit",
    subtitle: "150+ Expert Prompts for ChatGPT, Claude & More",
    color: "#2563eb",
  },
  {
    dir: "product-2-midjourney-prompts",
    filename: "The-Midjourney-Prompt-Bible.pdf",
    title: "The Midjourney Prompt Bible",
    subtitle: "200+ Copy-Paste Prompts for Stunning AI Art",
    color: "#7c3aed",
  },
  {
    dir: "product-3-startup-toolkit",
    filename: "Business-Startup-Toolkit.pdf",
    title: "The Business Startup Toolkit",
    subtitle: "Templates, Checklists & Frameworks to Launch Your Business",
    color: "#059669",
  },
  {
    dir: "product-4-freelancer-bundle",
    filename: "Freelancer-Business-Bundle.pdf",
    title: "The Freelancer Business Bundle",
    subtitle: "Contracts, Proposals, Invoices & Templates",
    color: "#d97706",
  },
  {
    dir: "product-5-social-media-playbook",
    filename: "Social-Media-Marketing-Playbook.pdf",
    title: "The Social Media Marketing Playbook",
    subtitle: "Grow Your Business on Social Media",
    color: "#dc2626",
  },
];

function buildHtml(title, subtitle, color, bodyHtml) {
  return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

  * { margin: 0; padding: 0; box-sizing: border-box; }

  body {
    font-family: 'Inter', -apple-system, sans-serif;
    color: #1a1a1a;
    line-height: 1.7;
    font-size: 11pt;
  }

  .cover {
    height: 100vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
    background: linear-gradient(135deg, ${color}15, ${color}05);
    border-bottom: 4px solid ${color};
    padding: 60px;
    page-break-after: always;
  }

  .cover h1 {
    font-size: 36pt;
    font-weight: 800;
    color: ${color};
    margin-bottom: 16px;
    line-height: 1.2;
  }

  .cover .subtitle {
    font-size: 14pt;
    color: #666;
    margin-bottom: 40px;
  }

  .cover .brand {
    font-size: 10pt;
    color: #999;
    margin-top: 60px;
  }

  .content {
    padding: 40px 60px;
  }

  h1 {
    font-size: 22pt;
    font-weight: 800;
    color: ${color};
    margin-top: 40px;
    margin-bottom: 16px;
    padding-bottom: 8px;
    border-bottom: 2px solid ${color}30;
    page-break-after: avoid;
  }

  h2 {
    font-size: 16pt;
    font-weight: 700;
    color: #1a1a1a;
    margin-top: 30px;
    margin-bottom: 12px;
    page-break-after: avoid;
  }

  h3 {
    font-size: 13pt;
    font-weight: 600;
    color: #333;
    margin-top: 20px;
    margin-bottom: 8px;
    page-break-after: avoid;
  }

  p { margin-bottom: 12px; }

  blockquote {
    background: #f8f9fa;
    border-left: 4px solid ${color};
    padding: 16px 20px;
    margin: 16px 0;
    border-radius: 0 8px 8px 0;
    font-family: 'Courier New', monospace;
    font-size: 10pt;
    line-height: 1.6;
    white-space: pre-wrap;
  }

  code {
    background: #f1f5f9;
    padding: 2px 6px;
    border-radius: 4px;
    font-size: 10pt;
  }

  pre {
    background: #1e293b;
    color: #e2e8f0;
    padding: 20px;
    border-radius: 8px;
    margin: 16px 0;
    font-size: 10pt;
    overflow-x: auto;
    white-space: pre-wrap;
  }

  pre code {
    background: none;
    padding: 0;
    color: inherit;
  }

  ul, ol {
    margin: 12px 0;
    padding-left: 24px;
  }

  li { margin-bottom: 6px; }

  table {
    width: 100%;
    border-collapse: collapse;
    margin: 16px 0;
    font-size: 10pt;
  }

  th {
    background: ${color}10;
    color: ${color};
    font-weight: 600;
    text-align: left;
    padding: 10px 12px;
    border: 1px solid #e2e8f0;
  }

  td {
    padding: 8px 12px;
    border: 1px solid #e2e8f0;
  }

  tr:nth-child(even) td {
    background: #f8fafc;
  }

  hr {
    border: none;
    border-top: 1px solid #e2e8f0;
    margin: 30px 0;
  }

  strong { font-weight: 700; }
  em { font-style: italic; }

  .footer {
    text-align: center;
    color: #999;
    font-size: 9pt;
    padding: 20px;
    border-top: 1px solid #eee;
    margin-top: 40px;
  }
</style>
</head>
<body>
  <div class="cover">
    <h1>${title}</h1>
    <p class="subtitle">${subtitle}</p>
    <p class="brand">LaunchKit</p>
  </div>
  <div class="content">
    ${bodyHtml}
    <div class="footer">
      <p>&copy; LaunchKit. All rights reserved. For personal use only.</p>
    </div>
  </div>
</body>
</html>`;
}

async function generatePdf(product) {
  const contentPath = path.join(productsDir, product.dir, "content.md");

  if (!fs.existsSync(contentPath)) {
    console.log(`  Skipping ${product.dir} — content.md not found`);
    return null;
  }

  const markdown = fs.readFileSync(contentPath, "utf-8");
  const bodyHtml = md.render(markdown);
  const html = buildHtml(product.title, product.subtitle, product.color, bodyHtml);

  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();
  await page.setContent(html, { waitUntil: "networkidle0" });

  fs.mkdirSync(outputDir, { recursive: true });
  const outputPath = path.join(outputDir, product.filename);

  await page.pdf({
    path: outputPath,
    format: "A4",
    margin: { top: "20mm", bottom: "20mm", left: "15mm", right: "15mm" },
    printBackground: true,
    displayHeaderFooter: false,
  });

  await browser.close();
  console.log(`  ✓ Generated: ${product.filename}`);
  return outputPath;
}

async function main() {
  console.log("Generating PDFs...\n");

  for (const product of products) {
    await generatePdf(product);
  }

  console.log("\nDone!");
}

main().catch(console.error);
