"use client";

import React, { useEffect } from "react";
import { CheckCircle2, XCircle, X } from "lucide-react";

export interface ToastNotificationData {
  id: number;
  type: "success" | "error";
  title: string;
  message: string;
}

interface ToastNotificationProps {
  notification: ToastNotificationData | null;
  onClose: () => void;
  durationMs?: number;
}

export function ToastNotification({
  notification,
  onClose,
  durationMs = 4500,
}: ToastNotificationProps) {
  useEffect(() => {
    if (!notification) return;
    const timer = setTimeout(onClose, durationMs);
    return () => clearTimeout(timer);
  }, [notification, onClose, durationMs]);

  if (!notification) return null;

  const isSuccess = notification.type === "success";

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 right-6 z-50 w-full max-w-sm animate-in fade-in slide-in-from-bottom-4 duration-200"
    >
      <div
        className={`flex items-start gap-3.5 rounded-xl border bg-[#FCF9F5] p-4 shadow-lg backdrop-blur-sm ${
          isSuccess ? "border-[#163829]/25" : "border-[#BA172B]/30"
        }`}
      >
        <div
          className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
            isSuccess
              ? "bg-[#163829]/10 text-[#163829]"
              : "bg-[#BA172B]/10 text-[#BA172B]"
          }`}
        >
          {isSuccess ? (
            <CheckCircle2 className="h-4.5 w-4.5" />
          ) : (
            <XCircle className="h-4.5 w-4.5" />
          )}
        </div>

        <div className="min-w-0 flex-1">
          <p
            className={`text-xs font-semibold uppercase tracking-wider ${
              isSuccess ? "text-[#163829]" : "text-[#BA172B]"
            }`}
          >
            {notification.title}
          </p>
          <p className="mt-1 text-sm text-[#1C1C1A] leading-snug">
            {notification.message}
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close notification"
          className="rounded-md p-1 text-[#6E726E] transition-colors hover:bg-[#1C1C1A]/5 hover:text-[#1C1C1A] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
