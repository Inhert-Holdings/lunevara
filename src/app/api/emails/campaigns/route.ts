import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { sendEmail } from "@/lib/email";

export async function GET() {
  const campaigns = await prisma.emailCampaign.findMany({
    orderBy: { createdAt: "desc" },
    include: { template: true },
  });
  return NextResponse.json(campaigns);
}

export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { name, templateId, action } = await request.json();

  const campaign = await prisma.emailCampaign.create({
    data: {
      name,
      templateId,
      status: action === "send" ? "sent" : "draft",
      sentAt: action === "send" ? new Date() : null,
    },
  });

  // If sending, email all active subscribers
  if (action === "send") {
    const template = await prisma.emailTemplate.findUnique({
      where: { id: templateId },
    });
    const subscribers = await prisma.subscriber.findMany({
      where: { status: "active" },
    });

    let sentCount = 0;
    for (const sub of subscribers) {
      try {
        await sendEmail({
          to: sub.email,
          subject: template!.subject,
          html: template!.body,
        });
        sentCount++;
      } catch (e) {
        console.error(`Failed to send to ${sub.email}:`, e);
      }
    }

    await prisma.emailCampaign.update({
      where: { id: campaign.id },
      data: { sentCount },
    });
  }

  return NextResponse.json(campaign, { status: 201 });
}
