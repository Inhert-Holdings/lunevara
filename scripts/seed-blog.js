const mariadb = require("mariadb");

const posts = [
  {
    title: "How to Write Better AI Prompts: A Complete Guide",
    slug: "how-to-write-better-ai-prompts",
    excerpt:
      "Master the art of prompt engineering. Learn proven techniques to get better results from ChatGPT, Claude, and other AI tools.",
    content: `# How to Write Better AI Prompts

AI tools like ChatGPT and Claude are incredibly powerful, but they're only as good as the prompts you give them...`,
    metaTitle: "How to Write Better AI Prompts | Lunevara",
    metaDescription:
      "Master prompt engineering with proven techniques to get better results.",
    keywords: "AI prompts, prompt engineering, ChatGPT tips",
    status: "published",
    publishedAt: new Date("2026-03-28"),
  },
  {
    title: "The AI Prompt Toolkit Every Marketer Needs",
    slug: "ai-prompt-toolkit-for-marketers",
    excerpt:
      "Discover essential prompts that top marketers use to create campaigns 10x faster.",
    content: `# The AI Prompt Toolkit Every Marketer Needs

If you're a marketer in 2026 without AI prompts, you're competing with one hand tied...`,
    metaTitle: "AI Prompts for Marketers | Templates & Examples | Lunevara",
    metaDescription:
      "Essential AI prompts for email, social media, ads, and content marketing.",
    keywords: "marketing prompts, AI marketing, ChatGPT marketing",
    status: "published",
    publishedAt: new Date("2026-03-21"),
  },
  {
    title: "Building a Profitable Freelance Business in 2026",
    slug: "profitable-freelance-business-2026",
    excerpt:
      "The complete playbook to escape hourly rates, build recurring revenue, and scale to 6 figures.",
    content: `# Building a Profitable Freelance Business in 2026

The most successful freelancers aren't trading hours for dollars anymore...`,
    metaTitle: "Profitable Freelance Business 2026 | Complete Guide | Lunevara",
    metaDescription:
      "Escape hourly rates and build recurring revenue as a freelancer.",
    keywords: "freelance business, freelance pricing, recurring revenue",
    status: "published",
    publishedAt: new Date("2026-03-14"),
  },
  {
    title: "Social Media Strategy That Actually Converts",
    slug: "social-media-strategy-that-converts",
    excerpt:
      "Stop chasing likes and followers. Build a social media strategy that drives real business results.",
    content: `# Social Media Strategy That Actually Converts

Most brands chase vanity metrics while their business doesn't move...`,
    metaTitle: "Social Media Strategy That Converts | Lunevara",
    metaDescription:
      "Stop chasing vanity metrics. Build a strategy that drives sales.",
    keywords: "social media strategy, social media marketing, Twitter marketing",
    status: "published",
    publishedAt: new Date("2026-03-07"),
  },
];

async function seed() {
  let conn;
  try {
    conn = await mariadb.createConnection({
      host: "mysql-200-139.mysql.prositehosting.net",
      port: 3306,
      user: "lunevara_admin",
      password: "!tmBB3F6P!C3ct8",
      database: "Lunevara",
    });

    for (const post of posts) {
      const existing = await conn.query(
        "SELECT id FROM blog_posts WHERE slug = ?",
        [post.slug]
      );

      if (existing.length === 0) {
        await conn.query(
          `INSERT INTO blog_posts (id, title, slug, content, excerpt, meta_title, meta_description, keywords, status, published_at, created_at, updated_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())`,
          [
            Date.now().toString(36) + Math.random().toString(36).substr(2),
            post.title,
            post.slug,
            post.content,
            post.excerpt,
            post.metaTitle,
            post.metaDescription,
            post.keywords,
            post.status,
            post.publishedAt,
          ]
        );
        console.log("✓", post.title);
      } else {
        console.log("- Exists:", post.title);
      }
    }

    console.log("\n✓ Blog seeded successfully");
  } catch (err) {
    console.error("Error:", err.message);
  } finally {
    if (conn) await conn.end();
    process.exit(0);
  }
}

seed();
