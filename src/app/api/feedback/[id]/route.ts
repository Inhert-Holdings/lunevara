import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { sendEmail } from "@/lib/email";
import { feedbackReplyEmail } from "@/lib/email-templates";
import { getServerSession } from "next-auth";

// PATCH — admin: reply to feedback / update status
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getServerSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const { reply, status } = await request.json();

  const feedback = await prisma.feedback.findUnique({ where: { id } });
  if (!feedback) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const updateData: Record<string, unknown> = {};
  if (status) updateData.status = status;
  if (reply) {
    updateData.reply = reply;
    updateData.repliedAt = new Date();
    updateData.status = "replied";
  }

  const updated = await prisma.feedback.update({
    where: { id },
    data: updateData,
  });

  // Send reply email to user
  if (reply) {
    try {
      const replyEmail = feedbackReplyEmail({
        name: feedback.name,
        originalMessage: feedback.message,
        reply,
        ticketId: feedback.id,
      });
      await sendEmail({
        to: feedback.email,
        subject: replyEmail.subject,
        html: replyEmail.html,
        from: "support",
        replyTo: "support@lunevara.com",
      });
    } catch (e) {
      console.error("Failed to send reply email:", e);
    }
  }

  return NextResponse.json(updated);
}

// DELETE — admin: delete feedback
export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getServerSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  await prisma.feedback.delete({ where: { id } });
  return NextResponse.json({ success: true });
}
