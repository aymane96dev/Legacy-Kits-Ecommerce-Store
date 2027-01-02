"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, Mail, User as UserIcon } from "lucide-react";
import { useAuth } from "@/context/auth-context";
import { ToastNotification, ToastNotificationData } from "@/components/ui/ToastNotification";

export default function AccountSettingsPage() {
  const router = useRouter();
  const { user, isLoading, refreshSession } = useAuth();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [profileStatus, setProfileStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);
  const [savingProfile, setSavingProfile] = useState(false);

  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordStatus, setPasswordStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);
  const [savingPassword, setSavingPassword] = useState(false);
  const [notification, setNotification] = useState<ToastNotificationData | null>(null);

  const showNotification = (type: "success" | "error", title: string, message: string) => {
    setNotification({ id: Date.now(), type, title, message });
  };

  useEffect(() => {
    if (!isLoading && !user) {
      router.replace("/login?redirect=/settings");
    }
  }, [isLoading, user, router]);

  useEffect(() => {
    if (user) {
      setFullName(user.fullName);
      setEmail(user.email);
    }
  }, [user]);

  if (isLoading || !user) {
    return (
      <div className="min-h-screen bg-[#F1EDE9] flex items-center justify-center p-6">
        <p className="text-sm font-sans text-[#414844]">Loading account settings...</p>
      </div>
    );
  }

  const handleProfileSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileStatus(null);
    setSavingProfile(true);
    try {
      const res = await fetch("/api/auth/account", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "profile", fullName, email }),
      });
      const data = await res.json();
      if (!res.ok) {
        const errorMsg = data.error ?? "Unable to update profile.";
        setProfileStatus({ type: "error", message: errorMsg });
        showNotification("error", "Operation Failed", errorMsg);
        return;
      }
      await refreshSession();
      setProfileStatus({ type: "success", message: "Profile updated successfully." });
      showNotification("success", "Profile Updated", "Your profile changes have been saved.");
    } catch {
      const errorMsg = "Network error. Please try again.";
      setProfileStatus({ type: "error", message: errorMsg });
      showNotification("error", "Operation Failed", errorMsg);
    } finally {
      setSavingProfile(false);
    }
  };

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordStatus(null);

    if (newPassword !== confirmPassword) {
      const errorMsg = "New password and confirmation do not match.";
      setPasswordStatus({ type: "error", message: errorMsg });
      showNotification("error", "Operation Failed", errorMsg);
      return;
    }

    setSavingPassword(true);
    try {
      const res = await fetch("/api/auth/account", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "password",
          oldPassword,
          newPassword,
          confirmPassword,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        const errorMsg = data.error ?? "Unable to update password.";
        setPasswordStatus({ type: "error", message: errorMsg });
        showNotification("error", "Operation Failed", errorMsg);
        return;
      }
      setOldPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setPasswordStatus({ type: "success", message: "Password updated successfully." });
      showNotification("success", "Password Updated", "Your password has been updated successfully.");
    } catch {
      const errorMsg = "Network error. Please try again.";
      setPasswordStatus({ type: "error", message: errorMsg });
      showNotification("error", "Operation Failed", errorMsg);
    } finally {
      setSavingPassword(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F1EDE9] text-[#1C1C1A] font-sans antialiased py-10 px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <p className="text-[11px] font-semibold tracking-widest uppercase text-[#5E4200] mb-1.5">
            COLLECTOR PROFILE
          </p>
          <h1 className="font-heading text-3xl sm:text-4xl font-semibold tracking-wide uppercase text-[#1C1C1A] leading-none">
            ACCOUNT SETTINGS
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {/* Left Form: Profile Details */}
          <section className="bg-[#FCF9F5] border border-[#DCDAD6] rounded-xl p-6 sm:p-7 shadow-sm">
            <h2 className="font-heading text-xl font-semibold tracking-wide uppercase text-[#1C1C1A] mb-5">
              Profile Information
            </h2>

            <form onSubmit={handleProfileSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="settings-username"
                  className="text-[11px] font-semibold tracking-wider uppercase text-[#1C1C1A]"
                >
                  Username
                </label>
                <div className="flex items-center px-3.5 bg-[#F7F4EF] border border-[#DCDAD6] rounded-lg focus-within:bg-white focus-within:border-[#163829]">
                  <UserIcon className="w-4 h-4 text-[#6E726E] shrink-0" />
                  <input
                    id="settings-username"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full bg-transparent border-0 text-[14px] text-[#1C1C1A] px-2.5 py-3 focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="settings-email"
                  className="text-[11px] font-semibold tracking-wider uppercase text-[#1C1C1A]"
                >
                  Email Address
                </label>
                <div className="flex items-center px-3.5 bg-[#F7F4EF] border border-[#DCDAD6] rounded-lg focus-within:bg-white focus-within:border-[#163829]">
                  <Mail className="w-4 h-4 text-[#6E726E] shrink-0" />
                  <input
                    id="settings-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-transparent border-0 text-[14px] text-[#1C1C1A] px-2.5 py-3 focus:outline-none"
                  />
                </div>
              </div>

              {profileStatus && (
                <p
                  className={`text-xs font-medium rounded-lg px-3 py-2 border ${
                    profileStatus.type === "success"
                      ? "bg-[#DDE4DE]/60 border-[#163829]/30 text-[#163829]"
                      : "bg-[#BA172B]/10 border-[#BA172B]/30 text-[#BA172B]"
                  }`}
                >
                  {profileStatus.message}
                </p>
              )}

              <button
                type="submit"
                disabled={savingProfile}
                className="mt-2 w-full bg-[#143728] hover:bg-[#002114] disabled:opacity-50 text-[#FCF9F5] text-xs font-semibold tracking-widest uppercase py-3.5 px-6 rounded-lg transition-colors cursor-pointer"
              >
                {savingProfile ? "Saving..." : "Save Profile Changes"}
              </button>
            </form>
          </section>

          {/* Right Form: Change Password */}
          <section className="bg-[#FCF9F5] border border-[#DCDAD6] rounded-xl p-6 sm:p-7 shadow-sm">
            <h2 className="font-heading text-xl font-semibold tracking-wide uppercase text-[#1C1C1A] mb-5">
              Change Password
            </h2>

            <form onSubmit={handlePasswordSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="old-password"
                  className="text-[11px] font-semibold tracking-wider uppercase text-[#1C1C1A]"
                >
                  Old Password
                </label>
                <div className="flex items-center px-3.5 bg-[#F7F4EF] border border-[#DCDAD6] rounded-lg focus-within:bg-white focus-within:border-[#163829]">
                  <Lock className="w-4 h-4 text-[#6E726E] shrink-0" />
                  <input
                    id="old-password"
                    type="password"
                    required
                    value={oldPassword}
                    onChange={(e) => setOldPassword(e.target.value)}
                    placeholder="Enter current password"
                    className="w-full bg-transparent border-0 text-[14px] text-[#1C1C1A] px-2.5 py-3 focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="new-password"
                  className="text-[11px] font-semibold tracking-wider uppercase text-[#1C1C1A]"
                >
                  New Password
                </label>
                <div className="flex items-center px-3.5 bg-[#F7F4EF] border border-[#DCDAD6] rounded-lg focus-within:bg-white focus-within:border-[#163829]">
                  <Lock className="w-4 h-4 text-[#6E726E] shrink-0" />
                  <input
                    id="new-password"
                    type="password"
                    required
                    minLength={8}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Minimum 8 characters"
                    className="w-full bg-transparent border-0 text-[14px] text-[#1C1C1A] px-2.5 py-3 focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="confirm-password"
                  className="text-[11px] font-semibold tracking-wider uppercase text-[#1C1C1A]"
                >
                  Confirm New Password
                </label>
                <div className="flex items-center px-3.5 bg-[#F7F4EF] border border-[#DCDAD6] rounded-lg focus-within:bg-white focus-within:border-[#163829]">
                  <Lock className="w-4 h-4 text-[#6E726E] shrink-0" />
                  <input
                    id="confirm-password"
                    type="password"
                    required
                    minLength={8}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter new password"
                    className="w-full bg-transparent border-0 text-[14px] text-[#1C1C1A] px-2.5 py-3 focus:outline-none"
                  />
                </div>
              </div>

              {passwordStatus && (
                <p
                  className={`text-xs font-medium rounded-lg px-3 py-2 border ${
                    passwordStatus.type === "success"
                      ? "bg-[#DDE4DE]/60 border-[#163829]/30 text-[#163829]"
                      : "bg-[#BA172B]/10 border-[#BA172B]/30 text-[#BA172B]"
                  }`}
                >
                  {passwordStatus.message}
                </p>
              )}

              <button
                type="submit"
                disabled={savingPassword}
                className="mt-2 w-full bg-[#BA172B] hover:bg-[#93001B] disabled:opacity-50 text-white text-xs font-semibold tracking-widest uppercase py-3.5 px-6 rounded-lg transition-colors cursor-pointer"
              >
                {savingPassword ? "Updating..." : "Update Password"}
              </button>
            </form>
          </section>
        </div>
      </div>

      <ToastNotification
        notification={notification}
        onClose={() => setNotification(null)}
      />
    </div>
  );
}
