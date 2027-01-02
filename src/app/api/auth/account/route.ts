import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { hashPassword, verifyPassword } from "@/lib/auth";
import { createSessionToken, SESSION_COOKIE_NAME, verifySessionToken } from "@/lib/session";

export async function PATCH(request: Request) {
  try {
    const cookieStore = await cookies();
    const existingToken = cookieStore.get(SESSION_COOKIE_NAME)?.value;
    const sessionUser = existingToken ? verifySessionToken(existingToken) : null;
    if (!sessionUser) {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
    }

    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
    }

    const userId = Number(sessionUser.id);

    if (body.action === "profile") {
      const fullName = typeof body.fullName === "string" ? body.fullName.trim() : "";
      const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";

      if (!fullName || !email) {
        return NextResponse.json(
          { error: "Username and email are required." },
          { status: 400 }
        );
      }

      if (email !== sessionUser.email) {
        const existing = await prisma.user.findUnique({ where: { email } });
        if (existing && existing.id !== userId) {
          return NextResponse.json(
            { error: "An account with this email already exists." },
            { status: 409 }
          );
        }
      }

      const updated = await prisma.user.update({
        where: { id: userId },
        data: { fullName, email },
        select: { id: true, email: true, fullName: true },
      });

      const token = createSessionToken({
        id: String(updated.id),
        email: updated.email,
        fullName: updated.fullName,
      });
      const response = NextResponse.json({ user: updated });
      response.cookies.set(SESSION_COOKIE_NAME, token, {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        path: "/",
        maxAge: 60 * 60 * 24,
      });

      return response;
    }

    if (body.action === "password") {
      const oldPassword = typeof body.oldPassword === "string" ? body.oldPassword : "";
      const newPassword = typeof body.newPassword === "string" ? body.newPassword : "";
      const confirmPassword = typeof body.confirmPassword === "string" ? body.confirmPassword : "";

      if (!oldPassword || !newPassword || !confirmPassword) {
        return NextResponse.json(
          { error: "All password fields are required." },
          { status: 400 }
        );
      }

      if (newPassword.length < 8) {
        return NextResponse.json(
          { error: "New password must be at least 8 characters." },
          { status: 400 }
        );
      }

      if (newPassword !== confirmPassword) {
        return NextResponse.json(
          { error: "New password and confirmation do not match." },
          { status: 400 }
        );
      }

      const user = await prisma.user.findUnique({ where: { id: userId } });
      if (!user) {
        return NextResponse.json({ error: "User not found." }, { status: 404 });
      }

      const isValid = await verifyPassword(oldPassword, user.passwordHash);
      if (!isValid) {
        return NextResponse.json(
          { error: "Current password is incorrect." },
          { status: 400 }
        );
      }

      const passwordHash = await hashPassword(newPassword);
      await prisma.user.update({
        where: { id: userId },
        data: { passwordHash },
      });

      return NextResponse.json({ message: "Password updated successfully." });
    }

    return NextResponse.json({ error: "Unsupported action." }, { status: 400 });
  } catch (error) {
    console.error("Account update error:", error);
    return NextResponse.json({ error: "Unable to update account." }, { status: 500 });
  }
}
