"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  ShieldCheck,
} from "lucide-react";

interface FormErrors {
  oldPassword?: string;
  newPassword?: string;
  confirmNewPassword?: string;
}

export default function ForgotPasswordPage() {
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");

  const [showOld, setShowOld] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [errors, setErrors] = useState<FormErrors>({});
  const [serverError, setServerError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const passwordStrength = useMemo(() => {
    if (!newPassword) {
      return { level: 0, label: "Min. 6 characters", colorClass: "text-[#6E726E]" };
    }
    let score = 0;
    if (newPassword.length >= 6) score++;
    if (newPassword.length >= 10 && /[A-Z]/.test(newPassword)) score++;
    if (/[0-9]/.test(newPassword) || /[^A-Za-z0-9]/.test(newPassword)) score++;

    if (score <= 1) {
      return { level: 1, label: "Weak", colorClass: "text-[#BA172B]" };
    }
    if (score === 2) {
      return { level: 2, label: "Good", colorClass: "text-[#5E4200]" };
    }
    return { level: 3, label: "Strong", colorClass: "text-emerald-600" };
  }, [newPassword]);

  const passwordsMatch =
    confirmNewPassword.length > 0 && newPassword === confirmNewPassword;

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};

    if (!oldPassword) {
      nextErrors.oldPassword = "Please enter your old password.";
    }
    if (!newPassword || newPassword.length < 6) {
      nextErrors.newPassword = "New password must be at least 6 characters.";
    }
    if (confirmNewPassword !== newPassword) {
      nextErrors.confirmNewPassword = "New passwords do not match.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError("");

    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          oldPassword,
          newPassword,
          confirmNewPassword,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setServerError(data.error || "Unable to reset password.");
        return;
      }

      setIsSuccess(true);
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
          {isSuccess ? (
            <div className="text-center space-y-6 py-4">
              <div className="mx-auto w-14 h-14 rounded-full bg-[#DDE4DE] flex items-center justify-center text-[#163829]">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div className="space-y-2">
                <h1 className="font-heading text-3xl sm:text-[34px] font-semibold tracking-[0.04em] uppercase text-[#1C1C1A] leading-none">
                  Password Reset
                </h1>
                <p className="font-serif italic text-[15.5px] text-[#414844] leading-relaxed max-w-xs mx-auto">
                  Your password has been updated and encrypted. You can now sign in with your new password.
                </p>
              </div>
              <div className="pt-2">
                <Link
                  href="/login"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#BA172B] hover:bg-[#93001B] text-white font-sans text-xs font-semibold tracking-[0.14em] uppercase shadow-sm transition-colors"
                >
                  <span>Go to Login</span>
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
                    PASSWORD RESET
                  </span>
                </div>

                <h1 className="font-heading text-3xl sm:text-[34px] font-semibold tracking-[0.04em] uppercase text-[#1C1C1A] leading-none mb-2.5">
                  RESET PASSWORD
                </h1>

                <p className="font-serif italic text-[15.5px] text-[#414844] leading-relaxed max-w-xs mx-auto">
                  Enter your current password and choose a new encrypted password for your account.
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                {/* Old Password */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="old-password"
                    className="font-sans text-[11px] font-semibold tracking-[0.12em] uppercase text-[#1C1C1A]"
                  >
                    OLD PASSWORD
                  </label>
                  <div className="group relative flex items-center px-3.5 bg-[#F7F4EF] border border-[#DCDAD6] rounded-lg transition-colors focus-within:bg-white focus-within:border-[#163829] focus-within:ring-2 focus-within:ring-[#163829]/15">
                    <Lock className="w-[18px] h-[18px] text-[#6E726E] group-focus-within:text-[#163829] shrink-0 transition-colors" />
                    <input
                      id="old-password"
                      name="oldPassword"
                      type={showOld ? "text" : "password"}
                      required
                      autoComplete="current-password"
                      value={oldPassword}
                      onChange={(e) => setOldPassword(e.target.value)}
                      placeholder="Enter your old password"
                      className="w-full bg-transparent border-0 text-[14px] text-[#1C1C1A] placeholder-[#6E726E]/70 px-2.5 py-3 focus:ring-0 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowOld((prev) => !prev)}
                      aria-label={showOld ? "Hide old password" : "Show old password"}
                      className="p-1 text-[#6E726E] hover:text-[#1C1C1A] rounded transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#163829]"
                    >
                      {showOld ? (
                        <EyeOff className="w-[18px] h-[18px]" />
                      ) : (
                        <Eye className="w-[18px] h-[18px]" />
                      )}
                    </button>
                  </div>
                  {errors.oldPassword && (
                    <p className="text-xs font-sans text-[#BA172B]">{errors.oldPassword}</p>
                  )}
                </div>

                {/* New Password */}
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="new-password"
                      className="font-sans text-[11px] font-semibold tracking-[0.12em] uppercase text-[#1C1C1A]"
                    >
                      NEW PASSWORD
                    </label>
                    <span className={`text-[11px] font-medium ${passwordStrength.colorClass}`}>
                      {passwordStrength.label}
                    </span>
                  </div>
                  <div className="group relative flex items-center px-3.5 bg-[#F7F4EF] border border-[#DCDAD6] rounded-lg transition-colors focus-within:bg-white focus-within:border-[#163829] focus-within:ring-2 focus-within:ring-[#163829]/15">
                    <Lock className="w-[18px] h-[18px] text-[#6E726E] group-focus-within:text-[#163829] shrink-0 transition-colors" />
                    <input
                      id="new-password"
                      name="newPassword"
                      type={showNew ? "text" : "password"}
                      required
                      minLength={6}
                      autoComplete="new-password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="At least 6 characters"
                      className="w-full bg-transparent border-0 text-[14px] text-[#1C1C1A] placeholder-[#6E726E]/70 px-2.5 py-3 focus:ring-0 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowNew((prev) => !prev)}
                      aria-label={showNew ? "Hide new password" : "Show new password"}
                      className="p-1 text-[#6E726E] hover:text-[#1C1C1A] rounded transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#163829]"
                    >
                      {showNew ? (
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
                  {errors.newPassword && (
                    <p className="text-xs font-sans text-[#BA172B]">{errors.newPassword}</p>
                  )}
                </div>

                {/* Confirm New Password */}
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="confirm-new-password"
                      className="font-sans text-[11px] font-semibold tracking-[0.12em] uppercase text-[#1C1C1A]"
                    >
                      CONFIRM NEW PASSWORD
                    </label>
                    {confirmNewPassword.length > 0 && (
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
                      id="confirm-new-password"
                      name="confirmNewPassword"
                      type={showConfirm ? "text" : "password"}
                      required
                      autoComplete="new-password"
                      value={confirmNewPassword}
                      onChange={(e) => setConfirmNewPassword(e.target.value)}
                      placeholder="Re-enter your new password"
                      className="w-full bg-transparent border-0 text-[14px] text-[#1C1C1A] placeholder-[#6E726E]/70 px-2.5 py-3 focus:ring-0 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirm((prev) => !prev)}
                      aria-label={
                        showConfirm
                          ? "Hide confirm new password"
                          : "Show confirm new password"
                      }
                      className="p-1 text-[#6E726E] hover:text-[#1C1C1A] rounded transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#163829]"
                    >
                      {showConfirm ? (
                        <EyeOff className="w-[18px] h-[18px]" />
                      ) : (
                        <Eye className="w-[18px] h-[18px]" />
                      )}
                    </button>
                  </div>
                  {errors.confirmNewPassword && (
                    <p className="text-xs font-sans text-[#BA172B]">
                      {errors.confirmNewPassword}
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="mt-2 w-full bg-[#BA172B] hover:bg-[#93001B] disabled:opacity-60 active:scale-[0.995] text-white font-sans text-xs font-semibold tracking-[0.18em] uppercase py-3.5 px-6 rounded-lg shadow-sm transition-all flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-[#BA172B] focus:ring-offset-2 focus:ring-offset-[#FCF9F5]"
                >
                  <span>{isSubmitting ? "UPDATING..." : "RESET PASSWORD"}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                {serverError && (
                  <div className="flex items-center gap-2.5 rounded-lg border border-[#BA172B]/30 bg-[#BA172B]/10 px-4 py-3 text-[13px] font-medium text-[#BA172B]">
                    <AlertCircle className="w-[18px] h-[18px] shrink-0" />
                    <span>{serverError}</span>
                  </div>
                )}
              </form>

              {/* Card Footer */}
              <div className="mt-7 pt-5 border-t border-[#DCDAD6] flex flex-col sm:flex-row items-center justify-between gap-2 text-[12.5px] text-[#414844]">
                <span>Remembered your password?</span>
                <Link
                  href="/login"
                  className="font-semibold text-[#163829] hover:text-[#002114] underline underline-offset-4 decoration-[#B4995E] transition-colors"
                >
                  Back to Sign In
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
