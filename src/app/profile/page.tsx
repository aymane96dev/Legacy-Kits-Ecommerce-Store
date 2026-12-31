"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  ChevronRight,
  Heart,
  MapPin,
  Pencil,
  Receipt,
  Ruler,
  Shirt,
  Store,
  User as UserIcon,
  X,
  XCircle,
} from "lucide-react";
import { useAuth } from "@/context/auth-context";
import { useFavorites } from "@/context/favorites-context";

type UnitType = "in" | "cm";
type SizeType = "S" | "M" | "L" | "XL";
type EraCutType = "Player Slim" | "Classic 90s" | "Relaxed";

const SIZE_CHART: Record<SizeType, Record<UnitType, [string, string]>> = {
  S: { in: ["19.5 in", "27.5 in"], cm: ["49.5 cm", "70.0 cm"] },
  M: { in: ["20.5 in", "28.2 in"], cm: ["52.0 cm", "71.5 cm"] },
  L: { in: ["21.5 in", "29.0 in"], cm: ["54.5 cm", "73.5 cm"] },
  XL: { in: ["22.8 in", "30.0 in"], cm: ["58.0 cm", "76.0 cm"] },
};

export default function ProfilePage() {
  const router = useRouter();
  const { user, isLoading: authLoading } = useAuth();
  const { totalCount: favCount } = useFavorites();

  const [loadingData, setLoadingData] = useState(true);
  const [memberSince, setMemberSince] = useState(2026);
  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [email, setEmail] = useState("");
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileSaved, setProfileSaved] = useState(false);

  const [shippingAddress, setShippingAddress] = useState("");
  const [addressDraft, setAddressDraft] = useState("");
  const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);

  const [unit, setUnit] = useState<UnitType>("in");
  const [preferredSize, setPreferredSize] = useState<SizeType>("L");
  const [eraCut, setEraCut] = useState<EraCutType>("Classic 90s");
  const [notifySerieA, setNotifySerieA] = useState(true);
  const [notifyLongSleeve, setNotifyLongSleeve] = useState(true);
  const [notifyDeadstock, setNotifyDeadstock] = useState(false);
  const [savingSizing, setSavingSizing] = useState(false);
  const [sizingSaved, setSizingSaved] = useState(false);
  const [toast, setToast] = useState<{
    type: "success" | "error";
    title: string;
    message: string;
  } | null>(null);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    if (!authLoading && !user) {
      router.replace("/login?redirect=/profile");
    }
  }, [authLoading, user, router]);

  useEffect(() => {
    if (user) {
      setFullName((prev) => prev || user.fullName || "");
      setEmail((prev) => prev || user.email || "");
    }
  }, [user]);

  useEffect(() => {
    if (authLoading || !user) return;
    let cancelled = false;

    fetch("/api/profile")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled || !data) return;
        if (data.profile) {
          setFullName(data.profile.fullName ?? "");
          setPhoneNumber(data.profile.phoneNumber ?? "");
          setEmail(data.profile.email ?? "");
          setMemberSince(data.profile.memberSince ?? 2026);
        }
        if (data.sizing) {
          setUnit(data.sizing.unit === "cm" ? "cm" : "in");
          if (["S", "M", "L", "XL"].includes(data.sizing.preferredSize)) {
            setPreferredSize(data.sizing.preferredSize);
          }
          if (["Player Slim", "Classic 90s", "Relaxed"].includes(data.sizing.eraCut)) {
            setEraCut(data.sizing.eraCut);
          }
          setNotifySerieA(Boolean(data.sizing.notifySerieA));
          setNotifyLongSleeve(Boolean(data.sizing.notifyLongSleeve));
          setNotifyDeadstock(Boolean(data.sizing.notifyDeadstock));
        }
      })
      .finally(() => {
        if (!cancelled) setLoadingData(false);
      });

    return () => {
      cancelled = true;
    };
  }, [authLoading, user]);

  if (authLoading || !user) {
    return (
      <div className="min-h-screen bg-[#F1EDE9] flex items-center justify-center p-6">
        <p className="text-sm text-[#414844]">Verifying session...</p>
      </div>
    );
  }

  const initials = (fullName || user.fullName || "LK")
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const [chestMeas, lengthMeas] = SIZE_CHART[preferredSize][unit];

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);
    setProfileSaved(false);
    try {
      const res = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "profile",
          fullName,
          phoneNumber,
          email,
        }),
      });
      if (res.ok) {
        setProfileSaved(true);
        setToast({
          type: "success",
          title: "Profile Updated",
          message: "Your collector identity has been saved.",
        });
      } else {
        const data = await res.json().catch(() => ({}));
        setToast({
          type: "error",
          title: "Operation Failed",
          message: data.error || "Unable to update profile details.",
        });
      }
    } catch {
      setToast({
        type: "error",
        title: "Operation Failed",
        message: "Network error while saving profile details.",
      });
    } finally {
      setSavingProfile(false);
    }
  };

  const handleSaveSizing = async () => {
    setSavingSizing(true);
    setSizingSaved(false);
    try {
      const res = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "sizing",
          unit,
          preferredSize,
          eraCut,
          notifySerieA,
          notifyLongSleeve,
          notifyDeadstock,
        }),
      });
      if (res.ok) {
        setSizingSaved(true);
        setToast({
          type: "success",
          title: "Sizing Passport Saved",
          message: "Your archival fit measurements have been updated.",
        });
      } else {
        const data = await res.json().catch(() => ({}));
        setToast({
          type: "error",
          title: "Operation Failed",
          message: data.error || "Unable to update sizing passport.",
        });
      }
    } catch {
      setToast({
        type: "error",
        title: "Operation Failed",
        message: "Network error while saving sizing passport.",
      });
    } finally {
      setSavingSizing(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F1EDE9] text-[#1C1C1A] font-sans antialiased">
      <main className="flex-1 w-full max-w-7xl mx-auto px-6 lg:px-8 py-8 lg:py-10 flex flex-col gap-7">
        {/* Breadcrumb, Title & Account Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="flex flex-col gap-2">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[12px] text-[#414844]">
              <Link href="/" className="hover:text-[#143728] transition-colors">
                Archive Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-[#414844]" />
              <span>{fullName || user.fullName}</span>
              <ChevronRight className="w-3.5 h-3.5 text-[#414844]" />
              <span className="font-semibold text-[#1C1C1A]">My Profile &amp; Sizing</span>
            </nav>

            <p className="text-[11px] font-semibold tracking-widest uppercase text-[#5E4200] mt-1">
              VAULT COLLECTOR ACCOUNT • MEMBER SINCE {memberSince}
            </p>
            <h1 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight uppercase text-[#1C1C1A] leading-none">
              MY PROFILE &amp; SIZING
            </h1>
            <p className="text-[14px] text-[#414844] max-w-xl">
              Manage your collector identity, saved dispatch details, and vintage jersey fit measurements across eras.
            </p>
          </div>

          {/* Account Sub-Navigation */}
          <nav aria-label="Account sections" className="flex flex-wrap items-center gap-2 shrink-0">
            <span className="px-4 py-2 rounded-lg bg-[#143728] text-[#FCF9F5] text-[12px] font-semibold tracking-wider uppercase inline-flex items-center gap-1.5">
              <UserIcon className="w-3.5 h-3.5 text-[#ECC070]" />
              <span>Profile &amp; Sizing</span>
            </span>
            <Link
              href="/orders"
              className="px-4 py-2 rounded-lg border border-[#DCDAD6] bg-[#FCF9F5] hover:bg-[#F7F4EF] text-[#1C1C1A] text-[12px] font-semibold tracking-wider uppercase inline-flex items-center gap-1.5 transition-colors"
            >
              <Receipt className="w-3.5 h-3.5 text-[#414844]" />
              <span>Orders History</span>
            </Link>
            <Link
              href="/favorites"
              className="px-4 py-2 rounded-lg border border-[#DCDAD6] bg-[#FCF9F5] hover:bg-[#F7F4EF] text-[#1C1C1A] text-[12px] font-semibold tracking-wider uppercase inline-flex items-center gap-1.5 transition-colors"
            >
              <Heart className="w-3.5 h-3.5 text-[#BA172B]" />
              <span>Favorites ({favCount})</span>
            </Link>
          </nav>
        </div>

        {/* 2-Column Profile & Sizing Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-7 items-start">
          {/* LEFT COLUMN: Identity & Dispatch Address */}
          <div className="flex flex-col gap-6">
            {/* Card 1: Collector Identity */}
            <section className="bg-[#FCF9F5] border border-[#DCDAD6] rounded-xl overflow-hidden shadow-sm">
              <div className="h-1 w-full bg-[#143728]" />
              <div className="p-6 sm:p-7 flex flex-col gap-5">
                {/* Collector Banner */}
                <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#DCDAD6]">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full bg-[#143728] text-[#FCF9F5] font-heading text-xl font-bold flex items-center justify-center border-2 border-[#B4995E]/70 shadow-sm">
                      {initials}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h2 className="font-heading text-xl font-bold uppercase text-[#1C1C1A]">
                          {fullName || user.fullName}
                        </h2>
                        <span className="px-2.5 py-0.5 rounded-full bg-[#F7F4EF] border border-[#B4995E]/60 text-[10px] font-semibold tracking-widest uppercase text-[#5E4200]">
                          Vault Gold
                        </span>
                      </div>
                      <p className="text-[13px] text-[#414844] mt-0.5">
                        Collector ID #{String(user.id).padStart(4, "0")} • Milan &amp; London Vaults
                      </p>
                    </div>
                  </div>
                </div>

                {/* Profile Form Fields */}
                <form onSubmit={handleSaveProfile} className="flex flex-col gap-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="full-name" className="block text-[11px] font-semibold tracking-wider uppercase text-[#414844] mb-1.5">
                        Full Name
                      </label>
                      <input
                        id="full-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        disabled={loadingData}
                        className="w-full bg-[#F7F4EF] border border-[#DCDAD6] rounded-lg text-[13.5px] text-[#1C1C1A] px-3.5 py-2.5 focus:bg-[#FCF9F5] focus:border-[#143728] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-[11px] font-semibold tracking-wider uppercase text-[#414844] mb-1.5">
                        Phone Number
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        disabled={loadingData}
                        className="w-full bg-[#F7F4EF] border border-[#DCDAD6] rounded-lg text-[13.5px] text-[#1C1C1A] px-3.5 py-2.5 tabular-nums focus:bg-[#FCF9F5] focus:border-[#143728] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-[11px] font-semibold tracking-wider uppercase text-[#414844] mb-1.5">
                      Email Address
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      disabled={loadingData}
                      className="w-full bg-[#F7F4EF] border border-[#DCDAD6] rounded-lg text-[13.5px] text-[#1C1C1A] px-3.5 py-2.5 focus:bg-[#FCF9F5] focus:border-[#143728] focus:outline-none"
                    />
                  </div>

                  <div className="flex items-center justify-between gap-4 pt-2">
                    {profileSaved ? (
                      <span className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#143728]">
                        <CheckCircle2 className="w-4 h-4" />
                        Profile details updated
                      </span>
                    ) : (
                      <span />
                    )}
                    <button
                      type="submit"
                      disabled={savingProfile || loadingData}
                      className="ml-auto px-5 py-2.5 rounded-lg bg-[#143728] hover:bg-[#002114] disabled:opacity-50 text-[#FCF9F5] text-[12px] font-semibold tracking-wider uppercase transition-colors shadow-sm cursor-pointer"
                    >
                      {savingProfile ? "Saving..." : "Save Profile"}
                    </button>
                  </div>
                </form>
              </div>
            </section>

            {/* Card 2: Saved Dispatch Address */}
            <section className="bg-[#FCF9F5] border border-[#DCDAD6] rounded-xl p-6 sm:p-7 flex flex-col gap-4 shadow-sm">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-[10.5px] font-semibold tracking-widest uppercase text-[#5E4200]">
                    Insured Courier Destination
                  </p>
                  <h2 className="font-heading text-xl font-bold uppercase text-[#1C1C1A] mt-0.5">
                    SAVED DISPATCH DETAILS
                  </h2>
                </div>
              </div>

              <div className="bg-[#F7F4EF] border border-[#DCDAD6] rounded-lg p-4 flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#163829] mt-0.5 shrink-0" />
                  <div className="text-[13.5px] leading-relaxed">
                    <p className="font-semibold text-[#1C1C1A]">
                      {fullName || user.fullName}
                      <span className="ml-1.5 text-[10px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded-full bg-[#FCF9F5] border border-[#B4995E]/60 text-[#5E4200]">
                        Default
                      </span>
                    </p>
                    <p className={shippingAddress ? "text-[#414844]" : "text-[#BA172B] font-medium"}>
                      {shippingAddress || "No shipping address entered — click Edit to add"}
                    </p>
                    <p className="text-[#414844] text-[12.5px] mt-0.5">
                      {phoneNumber || "No phone saved"} • {email || user.email}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setAddressDraft(shippingAddress);
                    setIsAddressModalOpen(true);
                  }}
                  aria-label="Edit shipping address"
                  title="Edit shipping address"
                  className="group w-8 h-8 rounded-md bg-[#FCF9F5] border border-[#DCDAD6] text-[#163829] hover:bg-[#143728] hover:text-[#FCF9F5] hover:border-[#143728] transition-all duration-200 shadow-sm flex items-center justify-center shrink-0 cursor-pointer"
                >
                  <Pencil className="w-4 h-4 transition-transform duration-200 group-hover:-rotate-12" />
                </button>
              </div>

              <div className="flex items-center justify-between gap-3 pt-1 text-[12.5px] text-[#414844]">
                <span className="inline-flex items-center gap-1.5">
                  <Store className="w-4 h-4 text-[#5E4200]" />
                  Preferred Vault Gallery: <strong className="text-[#1C1C1A] font-semibold">Milan Brera</strong>
                </span>
                <span className="text-[#163829] font-medium">Signature Required</span>
              </div>
            </section>
          </div>

          {/* RIGHT COLUMN: Vintage Fit & Sizing Passport */}
          <section className="bg-[#FCF9F5] border border-[#DCDAD6] rounded-xl overflow-hidden shadow-sm">
            <div className="h-1 w-full bg-[#143728]" />
            <div className="p-6 sm:p-7 flex flex-col gap-5">
              {/* Header + Unit Toggle */}
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-[10.5px] font-semibold tracking-widest uppercase text-[#5E4200]">
                    Tailored Era Calibration
                  </p>
                  <h2 className="font-heading text-2xl font-bold uppercase text-[#1C1C1A] mt-0.5">
                    ARCHIVAL SIZING PASSPORT
                  </h2>
                </div>

                <div className="inline-flex rounded-lg bg-[#F7F4EF] border border-[#DCDAD6] p-1" role="group" aria-label="Measurement unit">
                  {(["in", "cm"] as const).map((u) => (
                    <button
                      key={u}
                      type="button"
                      onClick={() => setUnit(u)}
                      className={`px-2.5 py-1 rounded-md text-[11px] font-semibold uppercase cursor-pointer ${
                        unit === u
                          ? "bg-[#FCF9F5] border border-[#DCDAD6] shadow-sm text-[#1C1C1A]"
                          : "text-[#414844] hover:text-[#1C1C1A]"
                      }`}
                    >
                      {u}
                    </button>
                  ))}
                </div>
              </div>

              {/* Primary Kit Size */}
              <div className="flex flex-col gap-2">
                <label className="text-[11px] font-semibold tracking-wider uppercase text-[#414844]">
                  Preferred Match-Issue Size
                </label>
                <div className="grid grid-cols-4 gap-2.5" role="radiogroup" aria-label="Preferred kit size">
                  {(["S", "M", "L", "XL"] as const).map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setPreferredSize(sz)}
                      className={`py-2.5 rounded-lg text-[13px] font-semibold transition-colors cursor-pointer ${
                        preferredSize === sz
                          ? "border-2 border-[#143728] bg-[#143728] text-[#FCF9F5]"
                          : "border border-[#DCDAD6] bg-[#FCF9F5] hover:bg-[#F7F4EF] text-[#1C1C1A]"
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>

              {/* Fit Silhouette */}
              <div className="flex flex-col gap-2">
                <label className="text-[11px] font-semibold tracking-wider uppercase text-[#414844]">
                  Preferred Era Cut
                </label>
                <div className="grid grid-cols-3 gap-2.5">
                  {(["Player Slim", "Classic 90s", "Relaxed"] as const).map((cut) => (
                    <button
                      key={cut}
                      type="button"
                      onClick={() => setEraCut(cut)}
                      className={`py-2.5 px-3 rounded-lg text-[12px] font-semibold transition-colors cursor-pointer ${
                        eraCut === cut
                          ? "border-2 border-[#143728] bg-[#143728] text-[#FCF9F5]"
                          : "border border-[#DCDAD6] bg-[#FCF9F5] hover:bg-[#F7F4EF] text-[#1C1C1A]"
                      }`}
                    >
                      {cut}
                    </button>
                  ))}
                </div>
              </div>

              {/* Garment & Body Measurements */}
              <div className="grid grid-cols-2 gap-3.5 pt-1">
                <div className="bg-[#F7F4EF] border border-[#DCDAD6] rounded-lg p-3.5">
                  <p className="text-[10.5px] font-semibold uppercase tracking-wider text-[#414844]">
                    Pit-to-Pit Width
                  </p>
                  <p className="font-heading text-2xl font-bold text-[#1C1C1A] tabular-nums mt-1">
                    {chestMeas}
                  </p>
                  <p className="text-[11.5px] text-[#414844] mt-0.5">Flat garment chest</p>
                </div>
                <div className="bg-[#F7F4EF] border border-[#DCDAD6] rounded-lg p-3.5">
                  <p className="text-[10.5px] font-semibold uppercase tracking-wider text-[#414844]">
                    Collar-to-Hem
                  </p>
                  <p className="font-heading text-2xl font-bold text-[#1C1C1A] tabular-nums mt-1">
                    {lengthMeas}
                  </p>
                  <p className="text-[11.5px] text-[#414844] mt-0.5">Back vertical length</p>
                </div>
              </div>

              {/* Era Calibration Note */}
              <div className="bg-[#F7F4EF] border border-[#DCDAD6] rounded-xl p-4 flex items-start gap-3">
                <Ruler className="w-4 h-4 text-[#5E4200] shrink-0 mt-0.5" />
                <div className="text-[12.5px] leading-relaxed text-[#414844]">
                  <p className="font-semibold text-[#1C1C1A]">Era Fit Guidance</p>
                  <p className="mt-0.5">
                    Early-90s Umbro &amp; Lotto kits run wider across the shoulders; late-90s Adidas Equipment templates fit true-to-size.
                  </p>
                </div>
              </div>

              {/* Era Drop Alerts */}
              <div className="flex flex-col gap-2.5 border-t border-[#DCDAD6] pt-4">
                <p className="text-[11px] font-semibold tracking-wider uppercase text-[#414844]">
                  Notify Me When Vault Acquires Size {preferredSize} In:
                </p>
                <label className="flex items-center gap-2.5 text-[13px] text-[#1C1C1A] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notifySerieA}
                    onChange={(e) => setNotifySerieA(e.target.checked)}
                    className="rounded border-[#DCDAD6] text-[#143728] focus:ring-[#143728]"
                  />
                  <span>1990s Serie A &amp; World Cup Match-Issue Kits</span>
                </label>
                <label className="flex items-center gap-2.5 text-[13px] text-[#1C1C1A] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notifyLongSleeve}
                    onChange={(e) => setNotifyLongSleeve(e.target.checked)}
                    className="rounded border-[#DCDAD6] text-[#143728] focus:ring-[#143728]"
                  />
                  <span>Long-Sleeve Player-Issue Archive Releases</span>
                </label>
                <label className="flex items-center gap-2.5 text-[13px] text-[#1C1C1A] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notifyDeadstock}
                    onChange={(e) => setNotifyDeadstock(e.target.checked)}
                    className="rounded border-[#DCDAD6] text-[#143728] focus:ring-[#143728]"
                  />
                  <span>1970s–1980s Cotton-Blend Deadstock</span>
                </label>
              </div>

              {/* Save Sizing CTA */}
              <div className="flex items-center justify-between gap-4 pt-2">
                {sizingSaved ? (
                  <span className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#143728]">
                    <CheckCircle2 className="w-4 h-4" />
                    Sizing passport saved
                  </span>
                ) : (
                  <span />
                )}
                <button
                  type="button"
                  disabled={savingSizing || loadingData}
                  onClick={handleSaveSizing}
                  className="ml-auto px-5 py-3 rounded-lg bg-[#0E0E0C] hover:bg-[#143728] disabled:opacity-50 text-[#FCF9F5] text-[12px] font-semibold tracking-wider uppercase transition-colors shadow-sm inline-flex items-center gap-2 cursor-pointer"
                >
                  <Shirt className="w-4 h-4 text-[#ECC070]" />
                  <span>{savingSizing ? "Saving..." : "Update Sizing Passport"}</span>
                </button>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Edit Shipping Address Modal */}
      {isAddressModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="edit-address-title"
        >
          <div className="w-full max-w-md rounded-xl border border-[#DCDAD6] bg-[#FCF9F5] p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h3 id="edit-address-title" className="font-heading text-xl font-semibold uppercase text-[#1C1C1A]">
                Edit Shipping Address
              </h3>
              <button
                type="button"
                onClick={() => setIsAddressModalOpen(false)}
                className="p-1.5 rounded-lg text-[#414844] hover:bg-[#F7F4EF] cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <label htmlFor="profile-shipping-address" className="block text-[11px] font-semibold tracking-wider uppercase text-[#414844] mb-1.5">
              Full Delivery Address
            </label>
            <textarea
              id="profile-shipping-address"
              rows={3}
              value={addressDraft}
              onChange={(e) => setAddressDraft(e.target.value)}
              placeholder="Street, postal code, city, country"
              className="w-full rounded-lg border border-[#DCDAD6] bg-[#F7F4EF] px-3.5 py-2.5 text-[13.5px] text-[#1C1C1A] focus:bg-[#FCF9F5] focus:border-[#143728] focus:outline-none mb-4"
            />
            <div className="flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setIsAddressModalOpen(false)}
                className="px-4 py-2 rounded-lg border border-[#DCDAD6] text-xs font-semibold uppercase tracking-wider text-[#414844] hover:bg-[#F7F4EF] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  setShippingAddress(addressDraft.trim());
                  setIsAddressModalOpen(false);
                }}
                className="px-4 py-2 rounded-lg bg-[#143728] hover:bg-[#002114] text-[#FCF9F5] text-xs font-semibold uppercase tracking-wider cursor-pointer"
              >
                Save Address
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Bottom-Right Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed bottom-6 right-6 z-50 max-w-sm w-full rounded-xl border bg-[#FCF9F5] p-4 shadow-xl flex items-start gap-3 transition-all ${
            toast.type === "success"
              ? "border-[#143728]/30"
              : "border-[#BA172B]/40"
          }`}
        >
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
              toast.type === "success"
                ? "bg-[#DDE4DE] text-[#143728]"
                : "bg-[#BA172B]/10 text-[#BA172B]"
            }`}
          >
            {toast.type === "success" ? (
              <CheckCircle2 className="w-4 h-4" />
            ) : (
              <XCircle className="w-4 h-4" />
            )}
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-heading text-sm font-bold uppercase tracking-wide text-[#1C1C1A]">
              {toast.title}
            </p>
            <p className="text-xs text-[#414844] mt-0.5">{toast.message}</p>
          </div>
          <button
            type="button"
            onClick={() => setToast(null)}
            className="p-1 rounded-lg text-[#414844] hover:bg-[#F7F4EF] cursor-pointer"
            aria-label="Dismiss notification"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
