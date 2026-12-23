import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import {
  deletePendingRegistration,
  getPendingRegistration,
} from "@/lib/verification-store";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    const code = typeof body.code === "string" ? body.code.trim() : "";

    if (!email || !/^\d{4}$/.test(code)) {
      return NextResponse.json(
        { error: "Please enter a valid 4-digit verification code." },
        { status: 400 }
      );
    }

    const pending = getPendingRegistration(email);
    if (!pending) {
      return NextResponse.json(
        { error: "Verification session expired or not found. Please sign up again." },
        { status: 400 }
      );
    }

    if (pending.code !== code) {
      return NextResponse.json(
        { error: "Invalid verification code. Please check your email and try again." },
        { status: 400 }
      );
    }

    const existingUser = await prisma.user.findUnique({
      where: { email: pending.email },
      select: { id: true },
    });

    if (existingUser) {
      deletePendingRegistration(pending.email);
      return NextResponse.json(
        { error: "An account with this email already exists." },
        { status: 409 }
      );
    }

    const user = await prisma.user.create({
      data: {
        email: pending.email,
        fullName: pending.fullName,
        passwordHash: pending.passwordHash,
      },
      select: {
        id: true,
        email: true,
        fullName: true,
        createdAt: true,
      },
    });

    deletePendingRegistration(pending.email);

    return NextResponse.json(
      { message: "Registration completed successfully.", user },
      { status: 201 }
    );
  } catch (error) {
    console.error("Verification error:", error);
    return NextResponse.json(
      { error: "Unable to complete registration. Please try again." },
      { status: 500 }
    );
  }
}
