import { randomBytes } from "crypto";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { hashPassword } from "@/lib/auth";
import { createSessionToken, SESSION_COOKIE_NAME } from "@/lib/session";
import { GOOGLE_OAUTH_STATE_COOKIE } from "../route";

interface GoogleTokenResponse {
  access_token?: string;
  error?: string;
}

interface GoogleUserInfo {
  email?: string;
  name?: string;
  verified_email?: boolean;
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const origin = process.env.NEXT_PUBLIC_APP_URL || url.origin;
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const oauthError = url.searchParams.get("error");

  const redirectWithError = (message: string) => {
    const res = NextResponse.redirect(
      `${origin}/login?error=${encodeURIComponent(message)}`
    );
    res.cookies.delete(GOOGLE_OAUTH_STATE_COOKIE);
    return res;
  };

  if (oauthError) {
    return redirectWithError("Google sign-in was cancelled or denied.");
  }

  const cookieStore = await cookies();
  const storedState = cookieStore.get(GOOGLE_OAUTH_STATE_COOKIE)?.value;

  if (!code || !state || !storedState || state !== storedState) {
    return redirectWithError("Invalid Google OAuth state. Please try again.");
  }

  const clientId = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
  if (!clientId || !clientSecret) {
    return redirectWithError("Google OAuth is not configured.");
  }

  try {
    const redirectUri = `${origin}/api/auth/google/callback`;
    const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        code,
        client_id: clientId,
        client_secret: clientSecret,
        redirect_uri: redirectUri,
        grant_type: "authorization_code",
      }),
    });

    const tokenData = (await tokenRes.json()) as GoogleTokenResponse;
    if (!tokenRes.ok || !tokenData.access_token) {
      return redirectWithError("Failed to exchange Google authorization code.");
    }

    const userInfoRes = await fetch("https://www.googleapis.com/oauth2/v2/userinfo", {
      headers: { Authorization: `Bearer ${tokenData.access_token}` },
    });

    const userInfo = (await userInfoRes.json()) as GoogleUserInfo;
    if (!userInfoRes.ok || !userInfo.email) {
      return redirectWithError("Unable to retrieve your Google account email.");
    }

    const email = userInfo.email.toLowerCase();
    const fullName = userInfo.name?.trim() || email.split("@")[0];

    let user = await prisma.user.findUnique({
      where: { email },
      select: { id: true, email: true, fullName: true },
    });

    if (!user) {
      const randomPasswordHash = await hashPassword(randomBytes(32).toString("hex"));
      user = await prisma.user.create({
        data: {
          email,
          fullName,
          passwordHash: randomPasswordHash,
        },
        select: { id: true, email: true, fullName: true },
      });
    }

    const sessionUser = {
      id: String(user.id),
      email: user.email,
      fullName: user.fullName,
    };

    const token = createSessionToken(sessionUser, true);
    const response = NextResponse.redirect(`${origin}/`);
    response.cookies.delete(GOOGLE_OAUTH_STATE_COOKIE);
    response.cookies.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 30,
    });

    return response;
  } catch (error) {
    console.error("Google OAuth callback error:", error);
    return redirectWithError("Unable to sign in with Google. Please try again.");
  }
}
