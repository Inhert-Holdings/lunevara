import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { prisma } from "@/lib/db";
import { sendEmail } from "@/lib/email";
import { orderConfirmationEmail } from "@/lib/email-templates";
import { v4 as uuidv4 } from "uuid";

export async function POST(request: NextRequest) {
  const body = await request.text();
  const signature = request.headers.get("stripe-signature");

  if (!signature || !process.env.STRIPE_WEBHOOK_SECRET) {
    return NextResponse.json({ error: "Missing signature" }, { status: 400 });
  }

  let event;
  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    const { productId, customerEmail, customerName } =
      session.metadata || {};

    if (!productId || !customerEmail) {
      return NextResponse.json({ error: "Missing metadata" }, { status: 400 });
    }

    const product = await prisma.product.findUnique({
      where: { id: productId },
    });

    if (!product) {
      return NextResponse.json(
        { error: "Product not found" },
        { status: 404 }
      );
    }

    // Create order
    const order = await prisma.order.create({
      data: {
        customerEmail,
        customerName: customerName || null,
        productId,
        amount: Number(product.price),
        stripePaymentId: session.payment_intent as string,
        status: "completed",
      },
    });

    // Create download token
    const token = uuidv4();
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 30);

    await prisma.download.create({
      data: {
        orderId: order.id,
        token,
        expiresAt,
      },
    });

    // Track analytics event
    await prisma.analyticsEvent.create({
      data: {
        type: "purchase",
        data: JSON.stringify({
          productId,
          amount: Number(product.price),
          email: customerEmail,
        }),
      },
    });

    // Add subscriber
    await prisma.subscriber.upsert({
      where: { email: customerEmail },
      update: {},
      create: {
        email: customerEmail,
        name: customerName || null,
      },
    });

    // Send branded order confirmation email from info@lunevara.com
    const siteUrl =
      process.env.NEXT_PUBLIC_SITE_URL || "https://lunevara.com";
    const downloadUrl = `${siteUrl}/download/${token}`;

    try {
      const emailContent = orderConfirmationEmail({
        customerName: customerName || undefined,
        productTitle: product.title,
        amount: Number(product.price),
        downloadUrl,
      });

      await sendEmail({
        to: customerEmail,
        subject: emailContent.subject,
        html: emailContent.html,
        from: "info",
      });
    } catch (e) {
      console.error("Failed to send order confirmation email:", e);
    }
  }

  return NextResponse.json({ received: true });
}
