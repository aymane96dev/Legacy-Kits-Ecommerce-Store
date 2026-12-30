"use client";

import { GoogleAuthButton } from "@/components/auth/google-auth-button";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  ShieldCheck,
} from "lucide-react";
import { useAuth } from "@/context/auth-context";

export default function LoginPage() {
  const router = useRouter();
  const { refreshSession } = useAuth();

  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "error" | "success";
    message: string;
  } | null>(null);

  const isIdentifierValid = useMemo(() => {
    const val = identifier.trim();
    return (
      val.length >= 3 &&
      (!val.includes("@") || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val))
    );
  }, [identifier]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const idVal = identifier.trim();

    if (!idVal || password.length < 6) {
      setFeedback({
        type: "error",
        message:
          "Please enter your email or username and password (min. 6 characters).",
      });
      return;
    }

    setIsSubmitting(true);
    setFeedback(null);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          identifier: idVal,
          password,
          remember,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setFeedback({
          type: "error",
          message: data.error || "Invalid email/username or password.",
        });
        return;
      }

      await refreshSession();
      setFeedback({
        type: "success",
        message: "Signed in. Redirecting to your Legacy Kits archive.",
      });
      const params = new URLSearchParams(window.location.search);
      const redirectTo = params.get("redirect");
      const safeRedirect = redirectTo && redirectTo.startsWith("/") ? redirectTo : "/";
      router.push(safeRedirect);
      router.refresh();
    } catch {
      setFeedback({
        type: "error",
        message: "Network error. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-12 md:py-20 px-6 bg-background min-h-[75vh] flex items-center justify-center">
      <div className="w-full max-w-[480px] bg-[#FCF9F5] border border-[#DCDAD6] rounded-xl shadow-[0_18px_45px_-18px_rgba(20,55,40,0.18)] overflow-hidden">
        {/* Top Heritage Pitch Accent Strip */}
        <div className="h-1.5 w-full bg-[#143728]" />

        <div className="p-8 sm:p-10">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-1.5 border border-[#B4995E]/60 bg-[#F7F4EF] px-3.5 py-1 rounded-full mb-4">
              <ShieldCheck className="w-3.5 h-3.5 text-[#5E4200]" />
              <span className="font-sans text-[10.5px] font-semibold tracking-[0.2em] uppercase text-[#5E4200]">
                MEMBER ACCESS
              </span>
            </div>

            <h1 className="font-heading text-3xl sm:text-[34px] font-semibold tracking-[0.04em] uppercase text-[#1C1C1A] leading-none mb-2.5">
              SIGN IN
            </h1>

            <p className="font-serif italic text-[15.5px] text-[#414844] leading-relaxed max-w-xs mx-auto">
              Welcome back to the Legacy Kits archive. Access your orders and saved shirts.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
            {/* Email or Username */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="login-identifier"
                  className="font-sans text-[11px] font-semibold tracking-[0.12em] uppercase text-[#1C1C1A]"
                >
                  EMAIL OR USERNAME
                </label>
                {isIdentifierValid && (
                  <span className="text-[11px] font-medium text-[#163829]">
                    Looks good
                  </span>
                )}
              </div>
              <div className="group relative flex items-center px-3.5 bg-[#F7F4EF] border border-[#DCDAD6] rounded-lg transition-colors focus-within:bg-white focus-within:border-[#163829] focus-within:ring-2 focus-within:ring-[#163829]/15">
                <Mail className="w-[18px] h-[18px] text-[#6E726E] group-focus-within:text-[#163829] shrink-0 transition-colors" />
                <input
                  id="login-identifier"
                  name="identifier"
                  type="text"
                  required
                  autoComplete="username"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="you@example.com or username"
                  className="w-full bg-transparent border-0 text-[14px] text-[#1C1C1A] placeholder-[#6E726E]/70 px-2.5 py-3 focus:ring-0 focus:outline-none"
                />
                {isIdentifierValid && (
                  <CheckCircle2 className="w-[18px] h-[18px] text-[#163829] shrink-0" />
                )}
              </div>
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="login-password"
                  className="font-sans text-[11px] font-semibold tracking-[0.12em] uppercase text-[#1C1C1A]"
                >
                  PASSWORD
                </label>
              </div>
              <div className="group relative flex items-center px-3.5 bg-[#F7F4EF] border border-[#DCDAD6] rounded-lg transition-colors focus-within:bg-white focus-within:border-[#163829] focus-within:ring-2 focus-within:ring-[#163829]/15">
                <Lock className="w-[18px] h-[18px] text-[#6E726E] group-focus-within:text-[#163829] shrink-0 transition-colors" />
                <input
                  id="login-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full bg-transparent border-0 text-[14px] text-[#1C1C1A] placeholder-[#6E726E]/70 px-2.5 py-3 focus:ring-0 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="p-1 text-[#6E726E] hover:text-[#1C1C1A] rounded transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#163829]"
                >
                  {showPassword ? (
                    <EyeOff className="w-[18px] h-[18px]" />
                  ) : (
                    <Eye className="w-[18px] h-[18px]" />
                  )}
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center justify-between pt-0.5">
              <label
                htmlFor="remember-me"
                className="inline-flex items-center gap-2.5 cursor-pointer select-none"
              >
                <input
                  id="remember-me"
                  name="remember"
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="h-4 w-4 rounded border-[#DCDAD6] bg-[#F7F4EF] text-[#163829] focus:ring-[#163829] focus:ring-offset-[#FCF9F5]"
                />
                <span className="text-[13px] text-[#414844]">
                  Keep me signed in for 30 days
                </span>
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-1 w-full bg-[#BA172B] hover:bg-[#93001B] disabled:opacity-60 active:scale-[0.995] text-white font-sans text-xs font-semibold tracking-[0.18em] uppercase py-3.5 px-6 rounded-lg shadow-sm transition-all flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-[#BA172B] focus:ring-offset-2 focus:ring-offset-[#FCF9F5]"
            >
              <span>{isSubmitting ? "SIGNING IN..." : "SIGN IN"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {/* Form Feedback Banner */}
            {feedback && (
              <div
                className={`flex items-center gap-2.5 rounded-lg border px-4 py-3 text-[13px] font-medium ${feedback.type === "error"
                  ? "bg-[#BA172B]/10 border-[#BA172B]/30 text-[#BA172B]"
                  : "bg-[#DDE4DE]/60 border-[#163829]/30 text-[#163829]"
                  }`}
              >
                {feedback.type === "error" ? (
                  <AlertCircle className="w-[18px] h-[18px] shrink-0" />
                ) : (
                  <CheckCircle2 className="w-[18px] h-[18px] shrink-0" />
                )}
                <span>{feedback.message}</span>
              </div>
            )}
          </form>

          <GoogleAuthButton mode="signin" />

          {/* Card Footer */}
          <div className="mt-7 pt-5 border-t border-[#DCDAD6] flex flex-col sm:flex-row items-center justify-between gap-2 text-[12.5px] text-[#414844]">
            <Link
              href="/forgot-password"
              className="text-[11.5px] font-semibold text-[#163829] hover:text-[#002114] underline underline-offset-4 decoration-[#B4995E]/70 transition-colors"
            >
              Forgot password?
            </Link>
            <Link
              href="/signup"
              className="font-semibold text-[#163829] hover:text-[#002114] underline underline-offset-4 decoration-[#B4995E] transition-colors"
            >
              Create an account
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
