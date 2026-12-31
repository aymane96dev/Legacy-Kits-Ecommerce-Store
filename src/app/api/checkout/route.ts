import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/db";
import { getStripe } from "@/lib/stripe";
import { SESSION_COOKIE_NAME, verifySessionToken } from "@/lib/session";

interface CheckoutItemInput {
  productId: number | string;
  quantity: number;
}

interface CheckoutRequestBody {
  items?: CheckoutItemInput[];
  shippingMethod?: "express" | "pickup";
  shippingAddress?: Prisma.InputJsonValue;
  promoCode?: string;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as CheckoutRequestBody;
    const rawItems = Array.isArray(body.items) ? body.items : [];

    if (rawItems.length === 0) {
      return NextResponse.json(
        { error: "Your bag is empty." },
        { status: 400 }
      );
    }

    const normalizedItems = rawItems
      .map((item) => ({
        rawId: String(item.productId ?? "").trim(),
        numericId: Number(item.productId),
        quantity: Math.floor(Number(item.quantity)),
      }))
      .filter(
        (item) =>
          item.rawId.length > 0 &&
          Number.isInteger(item.quantity) &&
          item.quantity > 0
      );

    if (normalizedItems.length === 0) {
      return NextResponse.json(
        { error: "Invalid cart items." },
        { status: 400 }
      );
    }

    // Read authenticated user if available
    const cookieStore = await cookies();
    const sessionToken = cookieStore.get(SESSION_COOKIE_NAME)?.value;
    const sessionUser = sessionToken ? verifySessionToken(sessionToken) : null;
    const userId =
      sessionUser && Number.isInteger(Number(sessionUser.id))
        ? Number(sessionUser.id)
        : null;

    // Fetch authoritative product prices and stock from the database
    const numericIds = [
      ...new Set(
        normalizedItems
          .map((i) => i.numericId)
          .filter((id) => Number.isInteger(id) && id > 0)
      ),
    ];
    const slugs = [...new Set(normalizedItems.map((i) => i.rawId))];

    const products = await prisma.product.findMany({
      where: {
        OR: [
          ...(numericIds.length > 0 ? [{ id: { in: numericIds } }] : []),
          ...(slugs.length > 0 ? [{ slug: { in: slugs } }] : []),
        ],
      },
    });

    const productById = new Map(products.map((p) => [String(p.id), p]));
    const productBySlug = new Map(products.map((p) => [p.slug, p]));

    let subtotalGbp = 0;
    const orderItemsData: {
      productId: number;
      quantity: number;
      unitPriceGbp: Prisma.Decimal;
    }[] = [];

    const lineItems: {
      price_data: {
        currency: string;
        product_data: { name: string; description?: string };
        unit_amount: number;
      };
      quantity: number;
    }[] = [];

    for (const item of normalizedItems) {
      const product =
        productById.get(item.rawId) ?? productBySlug.get(item.rawId);
      if (!product) {
        return NextResponse.json(
          { error: `Product "${item.rawId}" was not found.` },
          { status: 404 }
        );
      }

      if (product.stock < item.quantity) {
        return NextResponse.json(
          { error: `Insufficient stock for ${product.club} (${product.season}).` },
          { status: 400 }
        );
      }

      const unitPrice = Number(product.priceGbp);
      subtotalGbp += unitPrice * item.quantity;

      orderItemsData.push({
        productId: product.id,
        quantity: item.quantity,
        unitPriceGbp: product.priceGbp,
      });

      lineItems.push({
        price_data: {
          currency: "gbp",
          product_data: {
            name: `${product.club} ${product.season} (${product.type})`,
            description: `Condition: ${product.condition}`,
          },
          unit_amount: Math.round(unitPrice * 100),
        },
        quantity: item.quantity,
      });
    }

    const shippingMethod = body.shippingMethod === "pickup" ? "pickup" : "express";
    const shippingGbp = shippingMethod === "express" ? 18 : 0;

    if (shippingGbp > 0) {
      lineItems.push({
        price_data: {
          currency: "gbp",
          product_data: {
            name: "Express Insured Shipping",
          },
          unit_amount: shippingGbp * 100,
        },
        quantity: 1,
      });
    }

    const totalGbp = Number((subtotalGbp + shippingGbp).toFixed(2));

    // Create pending order in PostgreSQL
    const order = await prisma.order.create({
      data: {
        userId,
        status: "pending",
        totalGbp: new Prisma.Decimal(totalGbp),
        currency: "GBP",
        shippingAddress: body.shippingAddress ?? {},
        items: {
          create: orderItemsData,
        },
      },
    });

    const origin =
      req.headers.get("origin") ||
      process.env.NEXT_PUBLIC_APP_URL ||
      "http://localhost:3000";

    const stripe = getStripe();
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: lineItems,
      customer_email: sessionUser?.email,
      success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/checkout`,
      metadata: {
        orderId: String(order.id),
      },
    });

    await prisma.order.update({
      where: { id: order.id },
      data: { stripeSessionId: session.id },
    });

    return NextResponse.json({
      url: session.url,
      sessionId: session.id,
      orderId: order.id,
    });
  } catch (error) {
    console.error("Checkout session error:", error);
    return NextResponse.json(
      { error: "Unable to create checkout session." },
      { status: 500 }
    );
  }
}
