import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { prisma } from "@/lib/db";
import { getStripe } from "@/lib/stripe";

export async function POST(req: NextRequest) {
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!webhookSecret) {
    console.error("Missing STRIPE_WEBHOOK_SECRET environment variable.");
    return NextResponse.json(
      { error: "Webhook secret is not configured." },
      { status: 500 }
    );
  }

  const signature = req.headers.get("stripe-signature");
  if (!signature) {
    return NextResponse.json(
      { error: "Missing stripe-signature header." },
      { status: 400 }
    );
  }

  let event: Stripe.Event;
  try {
    const rawBody = await req.text();
    const stripe = getStripe();
    event = stripe.webhooks.constructEvent(rawBody, signature, webhookSecret);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Invalid signature";
    console.error("Stripe webhook signature verification failed:", message);
    return NextResponse.json(
      { error: `Webhook Error: ${message}` },
      { status: 400 }
    );
  }

  try {
    if (event.type === "checkout.session.completed") {
      const session = event.data.object as Stripe.Checkout.Session;
      const orderIdRaw = session.metadata?.orderId;
      const orderId = orderIdRaw ? Number(orderIdRaw) : NaN;

      if (!Number.isInteger(orderId) || orderId <= 0) {
        console.warn("Webhook missing valid orderId metadata:", session.id);
        return NextResponse.json({ received: true });
      }

      const existingOrder = await prisma.order.findUnique({
        where: { id: orderId },
        include: { items: true },
      });

      if (!existingOrder) {
        console.warn(`Order #${orderId} not found for session ${session.id}`);
        return NextResponse.json({ received: true });
      }

      // Idempotency check: skip if already marked paid
      if (existingOrder.status === "paid") {
        return NextResponse.json({ received: true });
      }

      const paymentIntentId =
        typeof session.payment_intent === "string"
          ? session.payment_intent
          : session.payment_intent?.id ?? null;

      await prisma.$transaction(async (tx) => {
        await tx.order.update({
          where: { id: orderId },
          data: {
            status: "paid",
            stripeSessionId: session.id,
            stripePaymentIntentId: paymentIntentId,
            paidAt: new Date(),
          },
        });

        await tx.payment.upsert({
          where: { stripeSessionId: session.id },
          update: {
            status: "paid",
            stripePaymentIntentId: paymentIntentId,
            paidAt: new Date(),
          },
          create: {
            orderId,
            status: "paid",
            provider: "stripe",
            amount: existingOrder.totalGbp,
            currency: existingOrder.currency,
            stripeSessionId: session.id,
            stripePaymentIntentId: paymentIntentId,
            paidAt: new Date(),
          },
        });

        for (const item of existingOrder.items) {
          await tx.product.update({
            where: { id: item.productId },
            data: {
              stock: {
                decrement: item.quantity,
              },
            },
          });
        }
      });
    } else if (event.type === "checkout.session.expired") {
      const session = event.data.object as Stripe.Checkout.Session;
      const orderIdRaw = session.metadata?.orderId;
      const orderId = orderIdRaw ? Number(orderIdRaw) : NaN;

      if (Number.isInteger(orderId) && orderId > 0) {
        await prisma.order.updateMany({
          where: { id: orderId, status: "pending" },
          data: { status: "expired" },
        });
        await prisma.payment.updateMany({
          where: { orderId, status: "pending" },
          data: { status: "expired" },
        });
      }
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("Stripe webhook processing error:", error);
    return NextResponse.json(
      { error: "Webhook handler failed." },
      { status: 500 }
    );
  }
}
