import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function GET() {
  const posts = await prisma.blogPost.findMany({
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(posts);
}

export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { title, content, excerpt, metaTitle, metaDescription, keywords, coverImage, status } =
    await request.json();

  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

  const existing = await prisma.blogPost.findUnique({ where: { slug } });
  const finalSlug = existing ? `${slug}-${Date.now()}` : slug;

  const post = await prisma.blogPost.create({
    data: {
      title,
      slug: finalSlug,
      content,
      excerpt: excerpt || null,
      metaTitle: metaTitle || title,
      metaDescription: metaDescription || excerpt || null,
      keywords: keywords || null,
      coverImage: coverImage || null,
      status: status || "draft",
      publishedAt: status === "published" ? new Date() : null,
    },
  });

  return NextResponse.json(post, { status: 201 });
}
