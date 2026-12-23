import { createHmac, timingSafeEqual } from "crypto";

export const SESSION_COOKIE_NAME = "legacy_kits_session";

export interface SessionUser {
  id: string;
  email: string;
  fullName: string;
}

interface SessionPayload extends SessionUser {
  exp: number;
}

function getSecret(): string {
  return process.env.AUTH_SECRET || "legacy-kits-dev-secret-change-in-prod";
}

function sign(data: string): string {
  return createHmac("sha256", getSecret()).update(data).digest("base64url");
}

export function createSessionToken(user: SessionUser, remember = false): string {
  const ttlSeconds = remember ? 60 * 60 * 24 * 30 : 60 * 60 * 24;
  const payload: SessionPayload = {
    ...user,
    exp: Math.floor(Date.now() / 1000) + ttlSeconds,
  };
  const encoded = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const signature = sign(encoded);
  return `${encoded}.${signature}`;
}

export function verifySessionToken(token: string): SessionUser | null {
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [encoded, providedSig] = parts;
  if (!encoded || !providedSig) return null;

  const expectedSig = sign(encoded);
  const a = Buffer.from(providedSig);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;

  try {
    const payload = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8")
    ) as SessionPayload;
    if (!payload.id || !payload.email || !payload.fullName) return null;
    if (payload.exp < Math.floor(Date.now() / 1000)) return null;
    return { id: payload.id, email: payload.email, fullName: payload.fullName };
  } catch {
    return null;
  }
}
