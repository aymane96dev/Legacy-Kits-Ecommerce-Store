"use client";

import { GoogleAuthButton } from "@/components/auth/google-auth-button";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Home,
  Lock,
  Mail,
  ShieldCheck,
  User,
} from "lucide-react";

type Step = "signup" | "verify" | "success";

interface FormErrors {
  email?: string;
  username?: string;
  password?: string;
  confirmPassword?: string;
  code?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function SignUpPage() {
  const [step, setStep] = useState<Step>("signup");
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [code, setCode] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [serverError, setServerError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isEmailValid = useMemo(() => EMAIL_REGEX.test(email.trim()), [email]);

  const passwordStrength = useMemo(() => {
    if (!password) {
      return { level: 0, label: "Min. 6 characters", colorClass: "text-[#6E726E]" };
    }
    let score = 0;
    if (password.length >= 6) score++;
    if (password.length >= 10 && /[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password) || /[^A-Za-z0-9]/.test(password)) score++;

    if (score <= 1) {
      return { level: 1, label: "Weak", colorClass: "text-[#BA172B]" };
    }
    if (score === 2) {
      return { level: 2, label: "Good", colorClass: "text-[#5E4200]" };
    }
    return { level: 3, label: "Strong", colorClass: "text-emerald-600" };
  }, [password]);

  const passwordsMatch = confirmPassword.length > 0 && password === confirmPassword;

  const validateSignUp = (): boolean => {
    const nextErrors: FormErrors = {};

    if (!email.trim() || !EMAIL_REGEX.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!username.trim() || username.trim().length < 2) {
      nextErrors.username = "Username must be at least 2 characters.";
    }
    if (!password || password.length < 6) {
      nextErrors.password = "Password must be at least 6 characters.";
    }
    if (confirmPassword !== password) {
      nextErrors.confirmPassword = "Passwords do not match.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSignUpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError("");

    if (!validateSignUp()) return;

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          username: username.trim(),
          password,
          confirmPassword,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setServerError(data.error || "Sign up failed. Please try again.");
        return;
      }

      setStep("verify");
    } catch {
      setServerError("Network error. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleVerifySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError("");

    if (!/^\d{4}$/.test(code.trim())) {
      setErrors({ code: "Please enter the 4-digit code sent to your email." });
      return;
    }

    setErrors({});
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/auth/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          code: code.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setServerError(data.error || "Verification failed. Please try again.");
        return;
      }

      setStep("success");
    } catch {
      setServerError("Network error. Please try again.");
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
          {step === "success" ? (
            <div className="text-center space-y-6 py-4">
              <div className="mx-auto w-14 h-14 rounded-full bg-[#DDE4DE] flex items-center justify-center text-[#163829]">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div className="space-y-2">
                <h1 className="font-heading text-3xl sm:text-[34px] font-semibold tracking-[0.04em] uppercase text-[#1C1C1A] leading-none">
                  Registration Done
                </h1>
                <p className="font-serif italic text-[15.5px] text-[#414844] leading-relaxed max-w-xs mx-auto">
                  Your account for <span className="font-sans not-italic font-medium text-[#1C1C1A]">{email}</span> has
                  been verified and created. Welcome to Legacy Kits.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <Link
                  href="/"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-[#DCDAD6] bg-[#F7F4EF] hover:bg-white text-[#1C1C1A] font-sans text-xs font-semibold tracking-[0.14em] uppercase transition-colors"
                >
                  <Home className="w-4 h-4" />
                  Return to Home
                </Link>
                <Link
                  href="/login"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#BA172B] hover:bg-[#93001B] text-white font-sans text-xs font-semibold tracking-[0.14em] uppercase shadow-sm transition-colors"
                >
                  Go to Login
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ) : (
            <>
              {/* Header */}
              <div className="text-center mb-8">
                <div className="inline-flex items-center gap-1.5 border border-[#B4995E]/60 bg-[#F7F4EF] px-3.5 py-1 rounded-full mb-4">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#5E4200]" />
                  <span className="font-sans text-[10.5px] font-semibold tracking-[0.2em] uppercase text-[#5E4200]">
                    {step === "signup" ? "CUSTOMER REGISTRATION" : "EMAIL VERIFICATION"}
                  </span>
                </div>

                <h1 className="font-heading text-3xl sm:text-[34px] font-semibold tracking-[0.04em] uppercase text-[#1C1C1A] leading-none mb-2.5">
                  {step === "signup" ? "CREATE ACCOUNT" : "ENTER 4-DIGIT CODE"}
                </h1>

                <p className="font-serif italic text-[15.5px] text-[#414844] leading-relaxed max-w-xs mx-auto">
                  {step === "signup"
                    ? "Join the Legacy Kits archive to track orders and save your favourite shirts."
                    : `We sent a 4-digit verification code to ${email}.`}
                </p>
              </div>

              {step === "signup" ? (
                <>
                <form onSubmit={handleSignUpSubmit} noValidate className="flex flex-col gap-5">
                  {/* Email */}
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="email"
                        className="font-sans text-[11px] font-semibold tracking-[0.12em] uppercase text-[#1C1C1A]"
                      >
                        EMAIL
                      </label>
                      {isEmailValid && (
                        <span className="text-[11px] font-medium text-[#163829]">
                          Valid email
                        </span>
                      )}
                    </div>
                    <div className="group relative flex items-center px-3.5 bg-[#F7F4EF] border border-[#DCDAD6] rounded-lg transition-colors focus-within:bg-white focus-within:border-[#163829] focus-within:ring-2 focus-within:ring-[#163829]/15">
                      <Mail className="w-[18px] h-[18px] text-[#6E726E] group-focus-within:text-[#163829] shrink-0 transition-colors" />
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full bg-transparent border-0 text-[14px] text-[#1C1C1A] placeholder-[#6E726E]/70 px-2.5 py-3 focus:ring-0 focus:outline-none"
                      />
                      {isEmailValid && (
                        <CheckCircle2 className="w-[18px] h-[18px] text-[#163829] shrink-0" />
                      )}
                    </div>
                    {errors.email && (
                      <p className="text-xs font-sans text-[#BA172B]">{errors.email}</p>
                    )}
                  </div>

                  {/* Username */}
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="username"
                      className="font-sans text-[11px] font-semibold tracking-[0.12em] uppercase text-[#1C1C1A]"
                    >
                      USERNAME
                    </label>
                    <div className="group relative flex items-center px-3.5 bg-[#F7F4EF] border border-[#DCDAD6] rounded-lg transition-colors focus-within:bg-white focus-within:border-[#163829] focus-within:ring-2 focus-within:ring-[#163829]/15">
                      <User className="w-[18px] h-[18px] text-[#6E726E] group-focus-within:text-[#163829] shrink-0 transition-colors" />
                      <input
                        id="username"
                        name="username"
                        type="text"
                        required
                        autoComplete="username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="Your username"
                        className="w-full bg-transparent border-0 text-[14px] text-[#1C1C1A] placeholder-[#6E726E]/70 px-2.5 py-3 focus:ring-0 focus:outline-none"
                      />
                    </div>
                    {errors.username && (
                      <p className="text-xs font-sans text-[#BA172B]">{errors.username}</p>
                    )}
                  </div>

                  {/* Password */}
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="password"
                        className="font-sans text-[11px] font-semibold tracking-[0.12em] uppercase text-[#1C1C1A]"
                      >
                        PASSWORD
                      </label>
                      <span className={`text-[11px] font-medium ${passwordStrength.colorClass}`}>
                        {passwordStrength.label}
                      </span>
                    </div>
                    <div className="group relative flex items-center px-3.5 bg-[#F7F4EF] border border-[#DCDAD6] rounded-lg transition-colors focus-within:bg-white focus-within:border-[#163829] focus-within:ring-2 focus-within:ring-[#163829]/15">
                      <Lock className="w-[18px] h-[18px] text-[#6E726E] group-focus-within:text-[#163829] shrink-0 transition-colors" />
                      <input
                        id="password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        required
                        minLength={6}
                        autoComplete="new-password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="At least 6 characters"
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

                    {/* 3-Segment Strength Meter */}
                    <div className="grid grid-cols-3 gap-1.5 pt-1" aria-hidden="true">
                      <div
                        className={`h-1 rounded-full transition-colors ${
                          passwordStrength.level === 1
                            ? "bg-[#BA172B]"
                            : passwordStrength.level === 2
                              ? "bg-[#B4995E]"
                              : passwordStrength.level === 3
                                ? "bg-emerald-600"
                                : "bg-[#DCDAD6]"
                        }`}
                      />
                      <div
                        className={`h-1 rounded-full transition-colors ${
                          passwordStrength.level === 2
                            ? "bg-[#B4995E]"
                            : passwordStrength.level === 3
                              ? "bg-emerald-600"
                              : "bg-[#DCDAD6]"
                        }`}
                      />
                      <div
                        className={`h-1 rounded-full transition-colors ${
                          passwordStrength.level === 3 ? "bg-emerald-600" : "bg-[#DCDAD6]"
                        }`}
                      />
                    </div>
                    {errors.password && (
                      <p className="text-xs font-sans text-[#BA172B]">{errors.password}</p>
                    )}
                  </div>

                  {/* Confirm Password */}
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="confirm-password"
                        className="font-sans text-[11px] font-semibold tracking-[0.12em] uppercase text-[#1C1C1A]"
                      >
                        CONFIRM PASSWORD
                      </label>
                      {confirmPassword.length > 0 && (
                        <span
                          className={`text-[11px] font-medium ${
                            passwordsMatch ? "text-[#163829]" : "text-[#BA172B]"
                          }`}
                        >
                          {passwordsMatch ? "Passwords match" : "Does not match"}
                        </span>
                      )}
                    </div>
                    <div className="group relative flex items-center px-3.5 bg-[#F7F4EF] border border-[#DCDAD6] rounded-lg transition-colors focus-within:bg-white focus-within:border-[#163829] focus-within:ring-2 focus-within:ring-[#163829]/15">
                      <Lock className="w-[18px] h-[18px] text-[#6E726E] group-focus-within:text-[#163829] shrink-0 transition-colors" />
                      <input
                        id="confirm-password"
                        name="confirm-password"
                        type={showConfirmPassword ? "text" : "password"}
                        required
                        autoComplete="new-password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Re-enter your password"
                        className="w-full bg-transparent border-0 text-[14px] text-[#1C1C1A] placeholder-[#6E726E]/70 px-2.5 py-3 focus:ring-0 focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword((prev) => !prev)}
                        aria-label={
                          showConfirmPassword ? "Hide confirm password" : "Show confirm password"
                        }
                        className="p-1 text-[#6E726E] hover:text-[#1C1C1A] rounded transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#163829]"
                      >
                        {showConfirmPassword ? (
                          <EyeOff className="w-[18px] h-[18px]" />
                        ) : (
                          <Eye className="w-[18px] h-[18px]" />
                        )}
                      </button>
                    </div>
                    {errors.confirmPassword && (
                      <p className="text-xs font-sans text-[#BA172B]">
                        {errors.confirmPassword}
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="mt-2 w-full bg-[#BA172B] hover:bg-[#93001B] disabled:opacity-60 active:scale-[0.995] text-white font-sans text-xs font-semibold tracking-[0.18em] uppercase py-3.5 px-6 rounded-lg shadow-sm transition-all flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-[#BA172B] focus:ring-offset-2 focus:ring-offset-[#FCF9F5]"
                  >
                    <span>{isSubmitting ? "SENDING CODE..." : "SIGN UP"}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  {serverError && (
                    <div className="flex items-center gap-2.5 rounded-lg border border-[#BA172B]/30 bg-[#BA172B]/10 px-4 py-3 text-[13px] font-medium text-[#BA172B]">
                      <AlertCircle className="w-[18px] h-[18px] shrink-0" />
                      <span>{serverError}</span>
                    </div>
                  )}
                </form>
                <GoogleAuthButton mode="signup" />
                </>
              ) : (
                <form onSubmit={handleVerifySubmit} noValidate className="flex flex-col gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="code"
                      className="font-sans text-[11px] font-semibold tracking-[0.12em] uppercase text-[#1C1C1A]"
                    >
                      4-DIGIT VERIFICATION CODE
                    </label>
                    <input
                      id="code"
                      name="code"
                      type="text"
                      inputMode="numeric"
                      maxLength={4}
                      value={code}
                      onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 4))}
                      placeholder="1234"
                      className="w-full px-3.5 py-3 text-center text-lg tracking-[0.5em] font-mono bg-[#F7F4EF] border border-[#DCDAD6] rounded-lg text-[#1C1C1A] focus:bg-white focus:border-[#163829] focus:outline-none focus:ring-2 focus:ring-[#163829]/15"
                    />
                    {errors.code && (
                      <p className="text-xs font-sans text-[#BA172B]">{errors.code}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#BA172B] hover:bg-[#93001B] disabled:opacity-60 active:scale-[0.995] text-white font-sans text-xs font-semibold tracking-[0.18em] uppercase py-3.5 px-6 rounded-lg shadow-sm transition-all flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-[#BA172B] focus:ring-offset-2 focus:ring-offset-[#FCF9F5]"
                  >
                    <span>{isSubmitting ? "VERIFYING..." : "CONFIRM REGISTRATION"}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  {serverError && (
                    <div className="flex items-center gap-2.5 rounded-lg border border-[#BA172B]/30 bg-[#BA172B]/10 px-4 py-3 text-[13px] font-medium text-[#BA172B]">
                      <AlertCircle className="w-[18px] h-[18px] shrink-0" />
                      <span>{serverError}</span>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      setStep("signup");
                      setServerError("");
                      setErrors({});
                    }}
                    className="w-full text-xs font-sans text-[#414844] hover:text-[#1C1C1A] underline underline-offset-4 decoration-[#B4995E]"
                  >
                    Back to Sign Up
                  </button>
                </form>
              )}

              {/* Card Footer */}
              <div className="mt-7 pt-5 border-t border-[#DCDAD6] flex flex-col sm:flex-row items-center justify-between gap-2 text-[12.5px] text-[#414844]">
                <span>Already in the archive?</span>
                <Link
                  href="/login"
                  className="font-semibold text-[#163829] hover:text-[#002114] underline underline-offset-4 decoration-[#B4995E] transition-colors"
                >
                  Sign in to your account
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
