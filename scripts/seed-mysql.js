const mariadb = require('mariadb');

const products = [
  { title: "The Ultimate AI Prompt Toolkit", slug: "ultimate-ai-prompt-toolkit", description: "Stop wasting time with weak prompts. This collection of 150+ expertly crafted prompts for ChatGPT, Claude, and other AI tools will 10x your productivity.", price: 19, file_path: "/uploads/products/The-Ultimate-AI-Prompt-Toolkit.pdf", status: "published", featured: true },
  { title: "The Midjourney Prompt Bible", slug: "midjourney-prompt-bible", description: "200+ copy-paste prompts for creating stunning AI-generated images with Midjourney. Organized by style and use case.", price: 14, file_path: "/uploads/products/The-Midjourney-Prompt-Bible.pdf", status: "published", featured: true },
  { title: "The Business Startup Toolkit", slug: "business-startup-toolkit", description: "Everything you need to launch your business — in one toolkit. Includes ready-to-use templates, worksheets, and frameworks.", price: 29, file_path: "/uploads/products/Business-Startup-Toolkit.pdf", status: "published", featured: true },
  { title: "The Freelancer Business Bundle", slug: "freelancer-business-bundle", description: "Run your freelance business like a pro with this complete template bundle. Proposals, contracts, invoices, and more.", price: 24, file_path: "/uploads/products/Freelancer-Business-Bundle.pdf", status: "published", featured: false },
  { title: "The Social Media Marketing Playbook", slug: "social-media-marketing-playbook", description: "A complete, no-fluff guide to growing your business on social media. Templates, strategies, and actionable playbooks.", price: 19, file_path: "/uploads/products/Social-Media-Marketing-Playbook.pdf", status: "published", featured: false },
];

async function main() {
  const pool = mariadb.createPool({
    host: 'mysql-200-139.mysql.prositehosting.net',
    user: 'lunevara_admin',
    password: '!tmBB3F6P!C3ct8',
    database: 'Lunevara',
    connectionLimit: 2
  });

  const conn = await pool.getConnection();
  
  // Clear existing products
  await conn.query('DELETE FROM products');
  console.log('Cleared existing products');

  // Insert products
  for (const p of products) {
    const id = 'clun' + Math.random().toString(36).slice(2, 14);
    await conn.query(
      'INSERT INTO products (id, title, slug, description, price, file_path, status, featured, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())',
      [id, p.title, p.slug, p.description, p.price, p.file_path, p.status, p.featured]
    );
    console.log(`  ✅ ${p.title}`);
  }

  // Create admin user (password: admin123)
  const bcrypt = require('bcryptjs');
  const hash = await bcrypt.hash('admin123', 10);
  const adminId = 'admin' + Math.random().toString(36).slice(2, 10);
  try {
    await conn.query(
      'INSERT INTO users (id, email, password, name, role, created_at, updated_at) VALUES (?, ?, ?, ?, ?, NOW(), NOW())',
      [adminId, 'admin@lunevara.com', hash, 'Admin', 'admin']
    );
    console.log('  ✅ Admin user created (admin@lunevara.com / admin123)');
  } catch(e) {
    console.log('  Admin user already exists');
  }

  await conn.release();
  await pool.end();
  console.log('\nDone! Database seeded.');
}

main().catch(e => { console.error(e); process.exit(1); });
