export interface PendingRegistration {
  email: string;
  fullName: string;
  passwordHash: string;
  code: string;
  expiresAt: number;
}

const globalForStore = globalThis as unknown as {
  pendingRegistrations?: Map<string, PendingRegistration>;
};

const store =
  globalForStore.pendingRegistrations ?? new Map<string, PendingRegistration>();

if (process.env.NODE_ENV !== "production") {
  globalForStore.pendingRegistrations = store;
}

const CODE_TTL_MS = 10 * 60 * 1000; // 10 minutes

export function savePendingRegistration(
  data: Omit<PendingRegistration, "expiresAt">
): void {
  store.set(data.email.toLowerCase(), {
    ...data,
    email: data.email.toLowerCase(),
    expiresAt: Date.now() + CODE_TTL_MS,
  });
}

export function getPendingRegistration(
  email: string
): PendingRegistration | undefined {
  const key = email.toLowerCase();
  const entry = store.get(key);
  if (!entry) return undefined;
  if (Date.now() > entry.expiresAt) {
    store.delete(key);
    return undefined;
  }
  return entry;
}

export function deletePendingRegistration(email: string): void {
  store.delete(email.toLowerCase());
}
