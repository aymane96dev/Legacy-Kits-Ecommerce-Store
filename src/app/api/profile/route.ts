import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { prisma } from "@/lib/db";
import { SESSION_COOKIE_NAME, verifySessionToken } from "@/lib/session";

async function getAuthenticatedUserId(): Promise<number | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  const sessionUser = token ? verifySessionToken(token) : null;
  if (!sessionUser || !Number.isInteger(Number(sessionUser.id))) {
    return null;
  }
  return Number(sessionUser.id);
}

export async function GET() {
  try {
    const userId = await getAuthenticatedUserId();
    if (!userId) {
      return NextResponse.json({ error: "Authentication required." }, { status: 401 });
    }

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        fullName: true,
        phoneNumber: true,
        createdAt: true,
        sizingPassport: true,
      },
    });

    if (!user) {
      return NextResponse.json({ error: "User not found." }, { status: 404 });
    }

    return NextResponse.json({
      profile: {
        id: user.id,
        email: user.email,
        fullName: user.fullName,
        phoneNumber: user.phoneNumber ?? "",
        memberSince: user.createdAt.getFullYear(),
      },
      sizing: user.sizingPassport
        ? {
            unit: user.sizingPassport.unit,
            preferredSize: user.sizingPassport.preferredSize,
            eraCut: user.sizingPassport.eraCut,
            notifySerieA: user.sizingPassport.notifySerieA,
            notifyLongSleeve: user.sizingPassport.notifyLongSleeve,
            notifyDeadstock: user.sizingPassport.notifyDeadstock,
          }
        : {
            unit: "in",
            preferredSize: "L",
            eraCut: "Classic 90s",
            notifySerieA: true,
            notifyLongSleeve: true,
            notifyDeadstock: false,
          },
    });
  } catch (error) {
    console.error("Failed to fetch profile:", error);
    return NextResponse.json({ error: "Unable to load profile." }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const userId = await getAuthenticatedUserId();
    if (!userId) {
      return NextResponse.json({ error: "Authentication required." }, { status: 401 });
    }

    const body = await req.json();

    if (body.type === "profile") {
      const fullName = String(body.fullName ?? "").trim();
      const phoneNumber = String(body.phoneNumber ?? "").trim();
      const email = String(body.email ?? "").trim().toLowerCase();

      if (!fullName || !email) {
        return NextResponse.json(
          { error: "Full name and email are required." },
          { status: 400 }
        );
      }

      const updated = await prisma.user.update({
        where: { id: userId },
        data: {
          fullName,
          phoneNumber: phoneNumber || null,
          email,
        },
        select: {
          id: true,
          email: true,
          fullName: true,
          phoneNumber: true,
        },
      });

      return NextResponse.json({ profile: updated });
    }

    if (body.type === "sizing") {
      const unit = body.unit === "cm" ? "cm" : "in";
      const preferredSize = ["S", "M", "L", "XL"].includes(body.preferredSize)
        ? body.preferredSize
        : "L";
      const eraCut = ["Player Slim", "Classic 90s", "Relaxed"].includes(body.eraCut)
        ? body.eraCut
        : "Classic 90s";

      const sizing = await prisma.sizingPassport.upsert({
        where: { userId },
        create: {
          userId,
          unit,
          preferredSize,
          eraCut,
          notifySerieA: Boolean(body.notifySerieA),
          notifyLongSleeve: Boolean(body.notifyLongSleeve),
          notifyDeadstock: Boolean(body.notifyDeadstock),
        },
        update: {
          unit,
          preferredSize,
          eraCut,
          notifySerieA: Boolean(body.notifySerieA),
          notifyLongSleeve: Boolean(body.notifyLongSleeve),
          notifyDeadstock: Boolean(body.notifyDeadstock),
        },
      });

      return NextResponse.json({ sizing });
    }

    return NextResponse.json({ error: "Invalid update type." }, { status: 400 });
  } catch (error) {
    console.error("Failed to update profile:", error);
    return NextResponse.json({ error: "Unable to save changes." }, { status: 500 });
  }
}
