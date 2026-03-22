const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

const products = [
  {
    id: 'clun6m42bxpleki',
    title: 'The Ultimate AI Prompt Toolkit',
    subtitle: 'Master ChatGPT, Claude & Beyond',
    accent: '#8b5cf6',
    icon: '✨',
  },
  {
    id: 'clunk99owvlwtm8',
    title: 'The Midjourney Prompt Bible',
    subtitle: 'Generate Perfect AI Images',
    accent: '#a78bfa',
    icon: '🎨',
  },
  {
    id: 'clunzw4jdy94v48',
    title: 'The Business Startup Toolkit',
    subtitle: 'Launch & Scale Your Business',
    accent: '#7c3aed',
    icon: '🚀',
  },
  {
    id: 'clune6sxv6471dh',
    title: 'The Freelancer Business Bundle',
    subtitle: 'Escape Hourly Rates, Build Freedom',
    accent: '#6d28d9',
    icon: '💼',
  },
  {
    id: 'clunqkut3dbnge',
    title: 'The Social Media Marketing Playbook',
    subtitle: 'Convert Followers Into Customers',
    accent: '#c084fc',
    icon: '📱',
  },
];

const generateHTML = (product) => `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    * { margin: 0; padding: 0; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      background: #050507;
      display: flex;
      align-items: center;
      justify-content: center;
      height: 100vh;
    }
    .container {
      width: 1200px;
      height: 1600px;
      background: linear-gradient(135deg, #050507 0%, #1a0f2e 100%);
      position: relative;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 80px;
      box-sizing: border-box;
    }

    /* Animated background elements */
    .blob {
      position: absolute;
      border-radius: 50%;
      opacity: 0.1;
    }
    .blob-1 {
      width: 500px;
      height: 500px;
      background: ${product.accent};
      top: -200px;
      right: -200px;
      filter: blur(80px);
    }
    .blob-2 {
      width: 400px;
      height: 400px;
      background: #7c3aed;
      bottom: -150px;
      left: -150px;
      filter: blur(80px);
    }

    .content {
      position: relative;
      z-index: 10;
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 40px;
    }

    .icon-circle {
      width: 280px;
      height: 280px;
      background: linear-gradient(135deg, ${product.accent}20, ${product.accent}10);
      border: 2px solid ${product.accent}40;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 120px;
      backdrop-filter: blur(10px);
    }

    h1 {
      font-size: 72px;
      font-weight: 700;
      color: #ffffff;
      line-height: 1.2;
      letter-spacing: -0.02em;
      max-width: 800px;
    }

    .subtitle {
      font-size: 32px;
      color: ${product.accent};
      font-weight: 400;
      letter-spacing: -0.01em;
    }

    .badge {
      display: inline-block;
      padding: 12px 32px;
      background: linear-gradient(135deg, ${product.accent}, ${product.accent}dd);
      color: white;
      border-radius: 50px;
      font-size: 16px;
      font-weight: 600;
      margin-top: 20px;
      letter-spacing: 0.05em;
    }

    .footer {
      position: absolute;
      bottom: 60px;
      width: 100%;
      text-align: center;
      z-index: 20;
    }

    .logo {
      font-size: 24px;
      font-weight: 300;
      letter-spacing: -0.02em;
      color: ${product.accent};
    }

    .divider {
      width: 80px;
      height: 1px;
      background: ${product.accent}40;
      margin: 30px auto;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="blob blob-1"></div>
    <div class="blob blob-2"></div>

    <div class="content">
      <div class="icon-circle">${product.icon}</div>
      <div>
        <h1>${product.title}</h1>
        <div class="subtitle">${product.subtitle}</div>
        <div class="badge">PREMIUM DIGITAL PRODUCT</div>
      </div>
    </div>

    <div class="footer">
      <div class="logo">L Lunevara</div>
      <div class="divider"></div>
    </div>
  </div>
</body>
</html>
`;

async function generateCovers() {
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox'],
  });

  for (const product of products) {
    const page = await browser.newPage();
    await page.setViewport({ width: 1200, height: 1600 });

    const html = generateHTML(product);
    await page.setContent(html);

    const imagePath = path.join(
      __dirname,
      '../uploads/products',
      `${product.id}-cover.png`
    );

    // Ensure directory exists
    const dir = path.dirname(imagePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    await page.screenshot({ path: imagePath, type: 'png' });
    console.log('✓', product.title);
    await page.close();
  }

  await browser.close();
  console.log('\n✓ All covers generated');
}

generateCovers().catch(console.error);
