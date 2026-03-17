import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function GET() {
  const posts = await prisma.socialPost.findMany({
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(posts);
}

export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { platform, content, imageUrl, scheduledAt, status } =
    await request.json();

  const post = await prisma.socialPost.create({
    data: {
      platform,
      content,
      imageUrl: imageUrl || null,
      scheduledAt: scheduledAt ? new Date(scheduledAt) : null,
      status: status || "draft",
    },
  });

  return NextResponse.json(post, { status: 201 });
}
