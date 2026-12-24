import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { hashPassword, verifyPassword } from "@/lib/auth";
import { SESSION_COOKIE_NAME, verifySessionToken } from "@/lib/session";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const oldPassword =
      typeof body.oldPassword === "string" ? body.oldPassword : "";
    const newPassword =
      typeof body.newPassword === "string" ? body.newPassword : "";
    const confirmNewPassword =
      typeof body.confirmNewPassword === "string" ? body.confirmNewPassword : "";

    if (!oldPassword) {
      return NextResponse.json(
        { error: "Please enter your old password." },
        { status: 400 }
      );
    }

    if (!newPassword || newPassword.length < 6) {
      return NextResponse.json(
        { error: "New password must be at least 6 characters long." },
        { status: 400 }
      );
    }

    if (newPassword !== confirmNewPassword) {
      return NextResponse.json(
        { error: "New passwords do not match." },
        { status: 400 }
      );
    }

    const cookieStore = await cookies();
    const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
    const sessionUser = token ? verifySessionToken(token) : null;

    let targetUserId: string | null = null;

    if (sessionUser) {
      const user = await prisma.user.findUnique({
        where: { id: sessionUser.id },
        select: { id: true, passwordHash: true },
      });
      if (user && (await verifyPassword(oldPassword, user.passwordHash))) {
        targetUserId = user.id;
      }
    } else {
      const users = await prisma.user.findMany({
        select: { id: true, passwordHash: true },
      });
      for (const user of users) {
        if (await verifyPassword(oldPassword, user.passwordHash)) {
          targetUserId = user.id;
          break;
        }
      }
    }

    if (!targetUserId) {
      return NextResponse.json(
        { error: "Old password is incorrect." },
        { status: 401 }
      );
    }

    const newPasswordHash = await hashPassword(newPassword);

    await prisma.user.update({
      where: { id: targetUserId },
      data: { passwordHash: newPasswordHash },
    });

    return NextResponse.json(
      { message: "Your password has been reset successfully." },
      { status: 200 }
    );
  } catch (error) {
    console.error("Reset password error:", error);
    return NextResponse.json(
      { error: "Unable to reset password. Please try again." },
      { status: 500 }
    );
  }
}
