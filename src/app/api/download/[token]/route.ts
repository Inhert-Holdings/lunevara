import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function POST(
  _request: NextRequest,
  { params }: { params: Promise<{ token: string }> }
) {
  const { token } = await params;

  const download = await prisma.download.findUnique({ where: { token } });
  if (!download) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  if (new Date() > download.expiresAt || download.downloadCount >= 5) {
    return NextResponse.json({ error: "Expired or maxed" }, { status: 403 });
  }

  await prisma.download.update({
    where: { token },
    data: {
      downloadCount: { increment: 1 },
      downloadedAt: new Date(),
    },
  });

  return NextResponse.json({ success: true });
}
