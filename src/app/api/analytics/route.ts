import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import crypto from "crypto";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { page, referrer, utmSource, utmMedium, utmCampaign } = body;

    const userAgent = request.headers.get("user-agent") || "";
    const forwarded = request.headers.get("x-forwarded-for") || "unknown";
    const ip = forwarded.split(",")[0].trim();
    const ipHash = crypto.createHash("sha256").update(ip).digest("hex").slice(0, 16);

    // Respond immediately — don't make the browser wait for the DB write
    // Run the insert in background with a 3s timeout to avoid exhausting
    // Fasthosts MySQL's low connection limit under serverless concurrency
    const writePromise = Promise.race([
      prisma.pageView.create({
        data: {
          page: page || "/",
          referrer: referrer || null,
          userAgent,
          ipHash,
          utmSource: utmSource || null,
          utmMedium: utmMedium || null,
          utmCampaign: utmCampaign || null,
        },
      }),
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error("analytics_db_timeout")), 3000)
      ),
    ]);

    // Fire and forget — don't await
    writePromise.catch(() => {});
  } catch {
    // Swallow all errors — analytics must never break the user experience
  }

  return new NextResponse(null, { status: 204 });
}
