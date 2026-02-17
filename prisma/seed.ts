import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import bcrypt from "bcryptjs";
import fs from "fs";
import path from "path";

const adapter = new PrismaMariaDb(process.env.DATABASE_URL!);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("Seeding database...\n");

  // 1. Create admin user
  const hashedPassword = await bcrypt.hash("admin123", 12);
  await prisma.user.upsert({
    where: { email: "admin@launchkit.store" },
    update: {},
    create: {
      email: "admin@launchkit.store",
      password: hashedPassword,
      name: "Admin",
      role: "admin",
    },
  });
  console.log("✓ Admin user created (admin@launchkit.store / admin123)");

  // 2. Create default settings
  const settings = [
    { key: "site_name", value: "LaunchKit" },
    { key: "site_description", value: "Premium digital products for your success" },
    { key: "site_logo", value: "" },
    { key: "currency", value: "usd" },
  ];
  for (const s of settings) {
    await prisma.setting.upsert({
      where: { key: s.key },
      update: {},
      create: s,
    });
  }
  console.log("✓ Default settings created");

  // 3. Create products
  const catalogPath = path.join(process.cwd(), "products", "product-catalog.json");
  const products = JSON.parse(fs.readFileSync(catalogPath, "utf-8"));

  for (const product of products) {
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: {
        title: product.title,
        description: product.description,
        price: product.price,
        status: product.status,
        featured: product.featured,
        filePath: product.filePath,
      },
      create: {
        title: product.title,
        slug: product.slug,
        description: product.description,
        price: product.price,
        status: product.status,
        featured: product.featured,
        filePath: product.filePath,
      },
    });
    console.log(`✓ Product: ${product.title}`);
  }

  // 4. Create blog posts
  const blogPath = path.join(process.cwd(), "marketing", "blog-posts.json");
  const blogPosts = JSON.parse(fs.readFileSync(blogPath, "utf-8"));

  for (const post of blogPosts) {
    await prisma.blogPost.upsert({
      where: { slug: post.slug },
      update: {
        title: post.title,
        content: post.content,
        excerpt: post.excerpt,
        metaTitle: post.metaTitle,
        metaDescription: post.metaDescription,
        keywords: post.keywords,
        status: post.status,
        publishedAt: post.status === "published" ? new Date() : null,
      },
      create: {
        title: post.title,
        slug: post.slug,
        content: post.content,
        excerpt: post.excerpt || null,
        metaTitle: post.metaTitle || post.title,
        metaDescription: post.metaDescription || null,
        keywords: post.keywords || null,
        status: post.status,
        publishedAt: post.status === "published" ? new Date() : null,
      },
    });
    console.log(`✓ Blog: ${post.title}`);
  }

  // 5. Create default email templates
  const emailTemplates = [
    {
      name: "Purchase Confirmation",
      subject: "Your download is ready: {{product_title}}",
      type: "transactional",
      body: `<div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
  <h1 style="color: #1a1a1a;">Thank you for your purchase!</h1>
  <p>Hi {{customer_name}},</p>
  <p>Your order for <strong>{{product_title}}</strong> has been confirmed.</p>
  <p>
    <a href="{{download_url}}" style="display: inline-block; background: #2563eb; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: bold;">
      Download Your Product
    </a>
  </p>
  <p style="color: #666; font-size: 14px;">This download link expires in 30 days. You can download the file up to 5 times.</p>
  <hr style="border: none; border-top: 1px solid #eee; margin: 24px 0;" />
  <p style="color: #999; font-size: 12px;">LaunchKit — Premium digital products for your success.</p>
</div>`,
    },
    {
      name: "Welcome Email",
      subject: "Welcome to LaunchKit!",
      type: "automated",
      body: `<div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
  <h1 style="color: #1a1a1a;">Welcome to LaunchKit!</h1>
  <p>Thanks for joining our community. You now have access to premium digital products designed to accelerate your success.</p>
  <h2 style="color: #2563eb;">What we offer:</h2>
  <ul>
    <li><strong>AI Prompt Toolkits</strong> — Work smarter with expertly crafted prompts</li>
    <li><strong>Business Templates</strong> — Launch and grow with proven frameworks</li>
    <li><strong>Marketing Playbooks</strong> — Grow your audience with actionable strategies</li>
  </ul>
  <p>
    <a href="{{site_url}}/products" style="display: inline-block; background: #2563eb; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: bold;">
      Browse Products
    </a>
  </p>
  <p style="color: #999; font-size: 12px;">You're receiving this because you made a purchase or subscribed at LaunchKit.</p>
</div>`,
    },
  ];

  for (const template of emailTemplates) {
    const existing = await prisma.emailTemplate.findFirst({
      where: { name: template.name },
    });
    if (!existing) {
      await prisma.emailTemplate.create({ data: template });
      console.log(`✓ Email template: ${template.name}`);
    }
  }

  console.log("\n✅ Seed complete!");
  console.log("\nAdmin login: admin@launchkit.store / admin123");
  console.log("Products: 5 published");
  console.log("Blog posts: 5 published");
  console.log("Email templates: 2 created");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
