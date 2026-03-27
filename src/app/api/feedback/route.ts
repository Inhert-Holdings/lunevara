import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { sendEmail } from "@/lib/email";
import {
  feedbackThankYouEmail,
  feedbackAdminNotificationEmail,
} from "@/lib/email-templates";
import { getServerSession } from "next-auth";

// POST — public: submit feedback
export async function POST(request: NextRequest) {
  try {
    const { name, email, type, message, page } = await request.json();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required" },
        { status: 400 }
      );
    }

    // Create feedback record
    const feedback = await prisma.feedback.create({
      data: {
        name,
        email,
        type: type || "general",
        message,
        page: page || null,
        status: "new",
      },
    });

    // Send thank-you email to user (from support@)
    try {
      const thankYou = feedbackThankYouEmail({
        name,
        feedbackType: type || "general",
        ticketId: feedback.id,
      });
      await sendEmail({
        to: email,
        subject: thankYou.subject,
        html: thankYou.html,
        from: "support",
      });
    } catch (e) {
      console.error("Failed to send thank-you email:", e);
    }

    // Send notification to admin (from support@ to support@)
    try {
      const notification = feedbackAdminNotificationEmail({
        name,
        email,
        type: type || "general",
        message,
        page,
        ticketId: feedback.id,
      });
      await sendEmail({
        to: "support@lunevara.com",
        subject: notification.subject,
        html: notification.html,
        from: "support",
      });
    } catch (e) {
      console.error("Failed to send admin notification:", e);
    }

    return NextResponse.json({
      success: true,
      ticketId: feedback.id,
      message: "Thank you for your feedback!",
    });
  } catch (error) {
    console.error("Feedback error:", error);
    return NextResponse.json(
      { error: "Failed to submit feedback" },
      { status: 500 }
    );
  }
}

// GET — admin: list all feedback
export async function GET() {
  const session = await getServerSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const feedback = await prisma.feedback.findMany({
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(feedback);
}
