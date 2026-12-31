import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { prisma } from "@/lib/db";
import { SESSION_COOKIE_NAME, verifySessionToken } from "@/lib/session";

export async function GET() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
    const sessionUser = token ? verifySessionToken(token) : null;

    if (!sessionUser || !Number.isInteger(Number(sessionUser.id))) {
      return NextResponse.json(
        { error: "Authentication required." },
        { status: 401 }
      );
    }

    const userId = Number(sessionUser.id);

    const orders = await prisma.order.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      include: {
        shippings: {
          orderBy: { createdAt: "desc" },
          take: 1,
        },
        items: {
          include: {
            product: {
              select: {
                id: true,
                slug: true,
                club: true,
                season: true,
                type: true,
                era: true,
                condition: true,
                imageUrl: true,
              },
            },
          },
        },
      },
    });

    return NextResponse.json({
      orders: orders.map((order) => ({
        id: order.id,
        status: order.status,
        totalGbp: Number(order.totalGbp),
        currency: order.currency,
        shippingAddress: order.shippingAddress,
        paidAt: order.paidAt ? order.paidAt.toISOString() : null,
        createdAt: order.createdAt.toISOString(),
        shipping: order.shippings[0]
          ? {
              id: order.shippings[0].id,
              status: order.shippings[0].status,
              carrier: order.shippings[0].carrier,
              trackingNumber: order.shippings[0].trackingNumber,
              trackingUrl: order.shippings[0].trackingUrl,
              shippedAt: order.shippings[0].shippedAt
                ? order.shippings[0].shippedAt.toISOString()
                : null,
              deliveredAt: order.shippings[0].deliveredAt
                ? order.shippings[0].deliveredAt.toISOString()
                : null,
            }
          : null,
        items: order.items.map((item) => ({
          id: item.id,
          quantity: item.quantity,
          unitPriceGbp: Number(item.unitPriceGbp),
          product: item.product,
        })),
      })),
    });
  } catch (error) {
    console.error("Failed to load orders:", error);
    return NextResponse.json(
      { error: "Unable to load orders history." },
      { status: 500 }
    );
  }
}
