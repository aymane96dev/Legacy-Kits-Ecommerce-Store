import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(req: NextRequest) {
  const sessionId = req.nextUrl.searchParams.get("session_id")?.trim();
  if (!sessionId) {
    return NextResponse.json(
      { error: "Missing session_id parameter." },
      { status: 400 }
    );
  }

  try {
    const order = await prisma.order.findUnique({
      where: { stripeSessionId: sessionId },
      include: {
        items: {
          include: {
            product: {
              select: {
                club: true,
                season: true,
                type: true,
              },
            },
          },
        },
      },
    });

    if (!order) {
      return NextResponse.json(
        { error: "Order not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      orderId: order.id,
      status: order.status,
      totalGbp: Number(order.totalGbp),
      currency: order.currency,
      items: order.items.map((item) => ({
        club: item.product.club,
        season: item.product.season,
        type: item.product.type,
        quantity: item.quantity,
        unitPriceGbp: Number(item.unitPriceGbp),
      })),
    });
  } catch (error) {
    console.error("Failed to fetch checkout session order:", error);
    return NextResponse.json(
      { error: "Unable to load order details." },
      { status: 500 }
    );
  }
}
