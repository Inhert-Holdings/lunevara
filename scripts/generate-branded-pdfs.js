const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

// ─── Products ─────────────────────────────────────────────────
const PRODUCTS = [
  { dir: 'product-1-ai-prompt-toolkit', output: 'The-Ultimate-AI-Prompt-Toolkit.pdf', title: 'The Ultimate AI Prompt Toolkit', subtitle: '150+ Expert-Crafted Prompts for ChatGPT, Claude, and Other AI Tools' },
  { dir: 'product-2-midjourney-prompts', output: 'The-Midjourney-Prompt-Bible.pdf', title: 'The Midjourney Prompt Bible', subtitle: '200+ Copy-Paste Prompts for Stunning AI-Generated Images' },
  { dir: 'product-3-startup-toolkit', output: 'Business-Startup-Toolkit.pdf', title: 'The Business Startup Toolkit', subtitle: 'Your Complete Guide to Launching a Business — From Idea to Revenue' },
  { dir: 'product-4-freelancer-bundle', output: 'Freelancer-Business-Bundle.pdf', title: 'The Freelancer Business Bundle', subtitle: 'Your Complete Toolkit for Running a Professional Freelance Business' },
  { dir: 'product-5-social-media-playbook', output: 'Social-Media-Marketing-Playbook.pdf', title: 'The Social Media Marketing Playbook', subtitle: 'Your Complete Guide to Growing a Business on Social Media' },
];

// ─── Markdown → HTML ──────────────────────────────────────────
function mdToHtml(md) {
  let html = '';
  const lines = md.split('\n');
  let inList = false;
  let inOl = false;
  let inBlockquote = false;
  let bqText = '';
  let inTable = false;
  let tableRows = [];
  let inSection = false; // track <section> wrappers

  function flushBq() {
    if (inBlockquote) {
      html += `<blockquote>${bqText}</blockquote>\n`;
      inBlockquote = false;
      bqText = '';
    }
  }

  function flushTable() {
    if (inTable) {
      let t = '<table><thead><tr>';
      if (tableRows.length > 0) {
        tableRows[0].forEach(c => t += `<th>${inline(c)}</th>`);
        t += '</tr></thead><tbody>';
        for (let i = 1; i < tableRows.length; i++) {
          t += '<tr>';
          tableRows[i].forEach(c => t += `<td>${inline(c)}</td>`);
          t += '</tr>';
        }
        t += '</tbody>';
      }
      t += '</table>\n';
      html += t;
      inTable = false;
      tableRows = [];
    }
  }

  function flushList() {
    if (inList) { html += '</ul>\n'; inList = false; }
    if (inOl) { html += '</ol>\n'; inOl = false; }
  }

  // Inline formatting
  function inline(text) {
    return text
      .replace(/\*\*\*(.+?)\*\*\*/g, '<strong><em>$1</em></strong>')
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.+?)\*/g, '<em>$1</em>')
      .replace(/`(.+?)`/g, '<code>$1</code>')
      .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2">$1</a>');
  }

  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i];
    const s = raw.trim();

    // Table
    if (s.startsWith('|') && s.endsWith('|')) {
      flushBq(); flushList();
      if (!inTable) { inTable = true; tableRows = []; }
      if (/^\|[\s\-:|]+\|$/.test(s)) continue;
      tableRows.push(s.split('|').slice(1, -1).map(c => c.trim()));
      continue;
    } else { flushTable(); }

    // Blockquote
    if (s.startsWith('> ')) {
      flushList(); flushTable();
      if (!inBlockquote) inBlockquote = true;
      bqText += inline(s.slice(2)) + '<br>';
      continue;
    } else { flushBq(); }

    // Headings — wrap each heading + its content in a <section> for page-break control
    const isHeading = s.startsWith('# ') || s.startsWith('## ') || s.startsWith('### ') || s.startsWith('#### ');
    if (isHeading) {
      flushList(); flushBq(); flushTable();
      // Close previous section if open (only for same-level or higher headings)
      if (inSection) { html += '</section>\n'; inSection = false; }
    }

    if (s.startsWith('#### '))     { html += `<section class="keep-together"><h4>${inline(s.slice(5))}</h4>\n`; inSection = true; continue; }
    if (s.startsWith('### '))      { html += `<section class="keep-together"><h3>${inline(s.slice(4))}</h3>\n`; inSection = true; continue; }
    if (s.startsWith('## ') && !s.startsWith('### '))  { html += `<section class="keep-together"><h2>${inline(s.slice(3))}</h2>\n`; inSection = true; continue; }
    if (s.startsWith('# ') && !s.startsWith('## '))    { html += `<section class="keep-together"><h1>${inline(s.slice(2))}</h1>\n`; inSection = true; continue; }

    // HR
    if (/^[-*_]{3,}$/.test(s)) { flushList(); html += '<hr>\n'; continue; }

    // Bullets
    const bulletMatch = s.match(/^[-•*]\s+(.*)/);
    if (bulletMatch) {
      flushTable();
      if (!inList) { html += '<ul>\n'; inList = true; }
      html += `<li>${inline(bulletMatch[1])}</li>\n`;
      continue;
    } else if (inList && s !== '') { flushList(); }

    // Numbered
    const numMatch = s.match(/^(\d+)\.\s+(.*)/);
    if (numMatch) {
      flushTable();
      if (!inOl) { html += '<ol>\n'; inOl = true; }
      html += `<li>${inline(numMatch[2])}</li>\n`;
      continue;
    } else if (inOl && s !== '') { flushList(); }

    // Blank
    if (s === '') { continue; }

    // Paragraph
    flushList();
    html += `<p>${inline(s)}</p>\n`;
  }

  flushBq(); flushTable(); flushList();
  if (inSection) html += '</section>\n';
  return html;
}

// ─── Build Full HTML Document ─────────────────────────────────
function buildHtml(product, contentHtml) {
  return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');

  :root {
    --violet: #8b5cf6;
    --violet-dark: #6d28d9;
    --violet-light: #a78bfa;
    --violet-bg: #f5f3ff;
    --text: #1f2937;
    --text-light: #4b5563;
    --text-muted: #9ca3af;
    --border: #e5e7eb;
    --bg-alt: #f9fafb;
  }

  @page {
    size: letter;
    margin: 0;
  }

  * { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    font-family: 'Inter', -apple-system, sans-serif;
    font-size: 9pt;
    line-height: 1.5;
    color: var(--text);
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }

  /* ── Cover Page ──────────────────────────── */
  .cover {
    width: 8.5in;
    height: 11in;
    background: #0a0a0e;
    position: relative;
    overflow: hidden;
    page-break-after: always;
    display: flex;
    flex-direction: column;
    padding: 48px;
  }
  .cover::before {
    content: '';
    position: absolute;
    top: -60px;
    right: -60px;
    width: 250px;
    height: 250px;
    background: radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%);
    border-radius: 50%;
  }
  .cover::after {
    content: '';
    position: absolute;
    bottom: -40px;
    left: -40px;
    width: 180px;
    height: 180px;
    background: radial-gradient(circle, rgba(109,40,217,0.1) 0%, transparent 70%);
    border-radius: 50%;
  }
  .cover-logo {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 24px;
  }
  .cover-logo-mark {
    width: 32px;
    height: 32px;
    background: var(--violet);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #fff;
    font-weight: 700;
    font-size: 14pt;
  }
  .cover-logo-text {
    font-family: 'JetBrains Mono', monospace;
    color: var(--text-muted);
    font-size: 9pt;
    letter-spacing: 2px;
  }
  .cover-line {
    width: 60px;
    height: 2px;
    background: var(--violet);
    margin-bottom: 20px;
  }
  .cover-title {
    font-size: 36pt;
    font-weight: 700;
    color: #f0f0f0;
    line-height: 1.1;
    margin-bottom: 20px;
    max-width: 480px;
  }
  .cover-subtitle {
    font-size: 14pt;
    font-weight: 300;
    color: #9ca3af;
    line-height: 1.4;
    max-width: 420px;
    margin-bottom: 32px;
  }
  .cover-pill {
    display: inline-block;
    background: var(--violet);
    color: #fff;
    font-family: 'JetBrains Mono', monospace;
    font-size: 8pt;
    letter-spacing: 1px;
    padding: 6px 20px;
    border-radius: 3px;
  }
  .cover-bottom {
    margin-top: auto;
    position: relative;
    z-index: 1;
  }
  .cover-bottom-url {
    font-family: 'JetBrains Mono', monospace;
    color: var(--text-muted);
    font-size: 8pt;
    margin-bottom: 6px;
  }
  .cover-bottom-legal {
    color: #4b5563;
    font-size: 6pt;
    line-height: 1.6;
  }

  /* ── Inner Title Page ────────────────────── */
  .inner-title {
    width: 8.5in;
    height: 11in;
    padding: 80px 54px;
    page-break-after: always;
    display: flex;
    flex-direction: column;
  }
  .inner-line {
    width: 48px;
    height: 2px;
    background: var(--violet);
    margin-bottom: 14px;
  }
  .inner-title h1 {
    font-size: 24pt;
    font-weight: 700;
    color: var(--text);
    margin-bottom: 10px;
  }
  .inner-title .sub {
    font-size: 11pt;
    color: var(--text-muted);
    margin-bottom: 28px;
  }
  .inner-title hr {
    border: none;
    border-top: 1px solid var(--border);
    margin-bottom: 28px;
  }
  .inner-title .meta {
    font-size: 8pt;
    color: var(--text-muted);
    line-height: 1.8;
  }

  /* ── Content Pages ───────────────────────── */
  .content {
    padding: 48px 54px 44px;
  }

  /* Header/Footer via running headers */
  .page-header {
    position: running(pageHeader);
  }
  .page-footer {
    position: running(pageFooter);
  }

  @page content {
    margin: 40px 54px 40px;

    @top-left {
      content: 'LUNEVARA';
      font-family: 'JetBrains Mono', monospace;
      font-size: 6pt;
      color: var(--text-muted);
    }
    @top-right {
      content: 'lunevara.com';
      font-family: 'JetBrains Mono', monospace;
      font-size: 6pt;
      color: var(--text-muted);
    }
    @bottom-center {
      content: counter(page);
      font-family: 'JetBrains Mono', monospace;
      font-size: 6pt;
      color: var(--text-muted);
    }
    @bottom-left {
      content: '© 2026 LUNEVARA';
      font-family: 'JetBrains Mono', monospace;
      font-size: 5pt;
      color: var(--text-muted);
    }
    @bottom-right {
      content: 'Tools for the Bold';
      font-family: 'JetBrains Mono', monospace;
      font-size: 5pt;
      color: var(--text-muted);
    }
  }

  .content-body {
    page: content;
  }

  /* ── Typography ──────────────────────────── */

  /* CRITICAL: Keep headings with their following content */
  .content-body h1, .content-body h2, .content-body h3, .content-body h4 {
    page-break-after: avoid;
    break-after: avoid;
    page-break-inside: avoid;
    break-inside: avoid;
  }

  /* Keep heading + next 2 siblings together */
  .content-body h1 + *, .content-body h2 + *, .content-body h3 + *, .content-body h4 + * {
    page-break-before: avoid;
    break-before: avoid;
  }

  .content-body h1 {
    font-size: 15pt;
    font-weight: 700;
    color: var(--text);
    margin-top: 20px;
    margin-bottom: 6px;
    padding-top: 8px;
  }
  .content-body h1::before {
    content: '';
    display: block;
    width: 36px;
    height: 2px;
    background: var(--violet);
    margin-bottom: 8px;
  }

  .content-body h2 {
    font-size: 12pt;
    font-weight: 600;
    color: var(--text);
    margin-top: 14px;
    margin-bottom: 4px;
    padding-left: 12px;
    border-left: 3px solid var(--violet);
  }

  .content-body h3 {
    font-size: 10pt;
    font-weight: 600;
    color: var(--violet-dark);
    margin-top: 10px;
    margin-bottom: 3px;
  }

  .content-body h4 {
    font-size: 9pt;
    font-weight: 600;
    color: var(--text);
    margin-top: 8px;
    margin-bottom: 2px;
  }

  .content-body p {
    margin-bottom: 5px;
    orphans: 4;
    widows: 4;
  }

  .content-body strong {
    font-weight: 600;
    color: var(--text);
  }

  .content-body em {
    font-style: italic;
    color: var(--text-light);
  }

  .content-body code {
    font-family: 'JetBrains Mono', monospace;
    font-size: 8pt;
    background: var(--violet-bg);
    color: var(--violet-dark);
    padding: 1px 4px;
    border-radius: 3px;
  }

  .content-body hr {
    border: none;
    border-top: 1px solid var(--border);
    margin: 10px 0;
    page-break-after: avoid;
    break-after: avoid;
  }

  /* ── Lists ─────────────────────────────────── */
  .content-body ul, .content-body ol {
    margin-left: 0;
    padding-left: 18px;
    margin-bottom: 5px;
    page-break-before: avoid;
    break-before: avoid;
  }

  .content-body ul {
    list-style: none;
    padding-left: 0;
  }

  .content-body ul li {
    padding-left: 14px;
    position: relative;
    margin-bottom: 2px;
    page-break-inside: avoid;
    break-inside: avoid;
  }

  .content-body ul li::before {
    content: '';
    position: absolute;
    left: 2px;
    top: 6px;
    width: 4px;
    height: 4px;
    border-radius: 50%;
    background: var(--violet);
  }

  .content-body ol li {
    padding-left: 4px;
    margin-bottom: 2px;
    page-break-inside: avoid;
    break-inside: avoid;
  }

  .content-body ol li::marker {
    color: var(--violet);
    font-weight: 600;
    font-family: 'JetBrains Mono', monospace;
    font-size: 8pt;
  }

  /* ── Blockquotes ───────────────────────────── */
  .content-body blockquote {
    margin: 6px 0;
    padding: 8px 12px;
    border-left: 3px solid var(--violet);
    background: var(--violet-bg);
    border-radius: 0 4px 4px 0;
    font-style: italic;
    color: var(--violet-dark);
    page-break-inside: avoid;
    break-inside: avoid;
  }
  .content-body blockquote br:last-child {
    display: none;
  }

  /* ── Tables ────────────────────────────────── */
  .content-body table {
    width: 100%;
    border-collapse: collapse;
    margin: 6px 0;
    font-size: 8pt;
    page-break-inside: avoid;
    break-inside: avoid;
  }
  .content-body thead {
    display: table-header-group;
  }
  .content-body th {
    background: var(--violet-bg);
    color: var(--violet-dark);
    font-weight: 600;
    text-align: left;
    padding: 4px 8px;
    border-bottom: 1px solid var(--border);
  }
  .content-body td {
    padding: 3px 8px;
    border-bottom: 1px solid #f3f4f6;
    vertical-align: top;
  }
  .content-body tr {
    page-break-inside: avoid;
    break-inside: avoid;
  }
  .content-body tr:nth-child(even) td {
    background: var(--bg-alt);
  }

  .content-body a {
    color: var(--violet);
    text-decoration: none;
  }

  /* ── Prevent splits on grouped content ─────── */
  .content-body p + ul, .content-body p + ol {
    page-break-before: avoid;
    break-before: avoid;
  }

  /* Keep heading + first few items of its content together */
  .content-body section.keep-together {
    page-break-inside: auto;
    break-inside: auto;
  }

  /* Force heading + at least the first child to stay together */
  .content-body section.keep-together > h1:first-child,
  .content-body section.keep-together > h2:first-child,
  .content-body section.keep-together > h3:first-child,
  .content-body section.keep-together > h4:first-child {
    page-break-after: avoid;
    break-after: avoid;
  }

  /* Never break inside a blockquote or table */
  .content-body blockquote,
  .content-body table {
    page-break-inside: avoid;
    break-inside: avoid;
  }

  /* Never leave just 1-2 lines at top/bottom of page */
  .content-body p, .content-body li {
    orphans: 4;
    widows: 4;
  }

  /* If a heading would appear at the very bottom of a page, push it to next */
  .content-body h1, .content-body h2, .content-body h3, .content-body h4 {
    page-break-before: auto;
    page-break-after: avoid;
    break-after: avoid;
  }

  /* ── Back Cover ──────────────────────────── */
  .back-cover {
    width: 8.5in;
    height: 11in;
    background: #0a0a0e;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    page-break-before: always;
  }
  .back-logo-mark {
    width: 40px;
    height: 40px;
    background: var(--violet);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #fff;
    font-weight: 700;
    font-size: 18pt;
    margin-bottom: 16px;
  }
  .back-name {
    font-size: 18pt;
    font-weight: 700;
    color: #f0f0f0;
    margin-bottom: 8px;
  }
  .back-tagline {
    font-size: 10pt;
    color: #9ca3af;
    margin-bottom: 8px;
  }
  .back-url {
    font-family: 'JetBrains Mono', monospace;
    font-size: 8pt;
    color: var(--violet-light);
    margin-bottom: 40px;
  }
  .back-legal {
    font-size: 6pt;
    color: #6b7280;
    position: absolute;
    bottom: 40px;
  }
</style>
</head>
<body>

<!-- Cover -->
<div class="cover">
  <div class="cover-logo">
    <div class="cover-logo-mark">L</div>
    <div class="cover-logo-text">LUNEVARA</div>
  </div>
  <div class="cover-line"></div>
  <div class="cover-title">${product.title}</div>
  <div class="cover-subtitle">${product.subtitle}</div>
  <div class="cover-pill">COMPLETE EDITION — 2026</div>
  <div class="cover-bottom">
    <div class="cover-bottom-url">lunevara.com</div>
    <div class="cover-bottom-legal">© 2026 Lunevara. All rights reserved. Personal use only. Redistribution prohibited.</div>
  </div>
</div>

<!-- Inner Title -->
<div class="inner-title">
  <div class="inner-line"></div>
  <h1>${product.title}</h1>
  <div class="sub">${product.subtitle}</div>
  <hr>
  <div class="meta">
    Published by Lunevara<br>
    lunevara.com<br>
    Complete Edition — 2026<br><br>
    This publication is protected by copyright. No part of this document may be<br>
    reproduced, distributed, or transmitted in any form without prior written permission.
  </div>
</div>

<!-- Content -->
<div class="content-body">
${contentHtml}
</div>

<!-- Back Cover -->
<div class="back-cover">
  <div class="back-logo-mark">L</div>
  <div class="back-name">LUNEVARA</div>
  <div class="back-tagline">Tools for the Bold</div>
  <div class="back-url">lunevara.com</div>
  <div class="back-legal">© 2026 Lunevara. All rights reserved.</div>
</div>

</body>
</html>`;
}

// ─── Main ─────────────────────────────────────────────────────
async function main() {
  const productsDir = path.join(__dirname, '..', 'products');
  const outputDir = path.join(__dirname, '..', 'uploads', 'products');

  console.log('Launching browser...');
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  for (const product of PRODUCTS) {
    console.log(`\nGenerating: ${product.output}`);

    const md = fs.readFileSync(path.join(productsDir, product.dir, 'content.md'), 'utf-8');
    const contentHtml = mdToHtml(md);
    const fullHtml = buildHtml(product, contentHtml);

    const page = await browser.newPage();
    await page.setContent(fullHtml, { waitUntil: 'networkidle0', timeout: 60000 });

    // Wait for fonts to load
    await page.evaluate(() => document.fonts.ready);

    // FORCE-FIX: Only push headings that have NO following content on the same page
    const fixed = await page.evaluate(() => {
      const PAGE_HEIGHT = 11 * 96; // 11 inches at 96dpi
      const MARGIN_BOTTOM = 40;
      let fixCount = 0;

      const headings = document.querySelectorAll('.content-body h1, .content-body h2, .content-body h3, .content-body h4');

      headings.forEach(h => {
        const rect = h.getBoundingClientRect();
        const headingBottom = rect.bottom;
        const pageBottom = (Math.floor(rect.top / PAGE_HEIGHT) + 1) * PAGE_HEIGHT - MARGIN_BOTTOM;
        const spaceAfterHeading = pageBottom - headingBottom;

        // Only push if there's literally less than 1 line of text space after the heading
        // (about 18px = one line at 9pt + line gap)
        if (spaceAfterHeading < 18 && spaceAfterHeading >= 0) {
          h.style.pageBreakBefore = 'always';
          h.style.breakBefore = 'page';
          h.style.marginTop = '0';
          fixCount++;
        }
      });

      return fixCount;
    });
    console.log(`  Fixed ${fixed} orphaned headings`);

    const outputPath = path.join(outputDir, product.output);
    await page.pdf({
      path: outputPath,
      format: 'letter',
      printBackground: true,
      preferCSSPageSize: false,
      margin: { top: 0, right: 0, bottom: 0, left: 0 },
    });

    await page.close();

    const stats = fs.statSync(outputPath);
    console.log(`  ✅ ${product.output} — ${(stats.size / 1024).toFixed(0)} KB`);
  }

  await browser.close();
  console.log('\nDone!\n');
}

main().catch(e => { console.error(e); process.exit(1); });
