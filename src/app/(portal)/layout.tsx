"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutGrid,
  Heart,
  Plus,
  HelpCircle,
  User,
  LogOut,
  ArrowRight,
} from "lucide-react";
import { LogoIcon } from "@/components/LogoIcon";
import { getProfile } from "@/lib/portalData";

export default function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [donorName, setDonorName] = useState("");

  useEffect(() => {
    let active = true;

    try {
      const raw = localStorage.getItem("aasra_user");
      if (raw) {
        const parsed = JSON.parse(raw);
        if (active && parsed?.name) {
          setDonorName(parsed.name);
        }
      }
    } catch {
      // ignore storage read errors
    }

    getProfile().then((p) => {
      if (active && p?.name && p.name.trim() !== "") {
        setDonorName(p.name);
      }
    });

    return () => {
      active = false;
    };
  }, [pathname]);

  const safeName = (donorName || "Donor").trim();
  const firstName = safeName.split(" ")[0] || "Donor";
  const initials = safeName
    .split(" ")
    .filter(Boolean)
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const handleSignOut = () => {
    localStorage.removeItem("aasra_user");
    router.push("/");
  };

  const navItems = [
    { label: "Overview", href: "/dashboard", icon: LayoutGrid },
    { label: "My donations", href: "/dashboard/donations", icon: Heart },
    { label: "Give an item", href: "/dashboard/give", icon: Plus },
  ];

  const moreItems = [
    { label: "How it works", href: "/how-it-works", icon: HelpCircle },
    { label: "Profile & settings", href: "/dashboard/profile", icon: User },
  ];

  return (
    <div className="min-h-screen bg-[#FBF9F4] flex">
      {/* Left Sidebar */}
      <aside className="w-64 bg-[#F3EFE6] border-r border-[#E6DFD1] flex flex-col justify-between p-5 shrink-0">
        <div>
          {/* Brand Header */}
          <Link href="/" className="flex items-center gap-3 px-2 py-1">
            <LogoIcon className="w-9 h-9" />
            <div className="flex flex-col">
              <span
                className="font-urdu text-xs text-[#23533A] font-semibold leading-none"
                dir="rtl"
              >
                ادارۂ آسرا
              </span>
              <span className="text-[9px] font-bold tracking-[0.2em] text-[#6A756E] uppercase mt-1">
                IDAARAY-E-AASRA
              </span>
            </div>
          </Link>

          {/* YOUR GIVING */}
          <div className="mt-8">
            <div className="px-3 text-[10px] font-bold tracking-[0.16em] text-[#8A948D] uppercase mb-2">
              YOUR GIVING
            </div>
            <nav className="space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive =
                  item.href === "/dashboard"
                    ? pathname === "/dashboard"
                    : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                      isActive
                        ? "bg-[#23533A] text-white shadow-xs"
                        : "text-[#4A5850] hover:bg-[#E8E2D5]"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* MORE */}
          <div className="mt-7">
            <div className="px-3 text-[10px] font-bold tracking-[0.16em] text-[#8A948D] uppercase mb-2">
              MORE
            </div>
            <nav className="space-y-1">
              {moreItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                      isActive
                        ? "bg-[#23533A] text-white shadow-xs"
                        : "text-[#4A5850] hover:bg-[#E8E2D5]"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Bottom Dark Green Card */}
        <div className="bg-[#23533A] text-white rounded-2xl p-4 space-y-2.5">
          <p className="font-urdu text-sm font-semibold text-[#E5B567]" dir="rtl">
            آسرا بنتے رہیں
          </p>
          <p className="text-[11px] text-white/80 leading-relaxed">
            Every useful thing has another chapter.
          </p>
          <Link
            href="/dashboard/give"
            className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#E5B567] hover:underline pt-1"
          >
            Give an item <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="h-16 bg-[#FBF9F4] border-b border-[#EAE4D7] px-8 flex items-center justify-between shrink-0">
          <div>
            <div className="text-[9px] font-bold tracking-[0.18em] text-[#8A948D] uppercase">
              DONOR PORTAL
            </div>
            <div className="text-xs font-bold text-[#1D3B2A]">
              Welcome, {firstName}
            </div>
          </div>

          <div className="flex items-center gap-5">
            <Link
              href="/contact"
              className="text-xs font-medium text-[#5C665E] hover:text-[#23533A]"
            >
              Need help?
            </Link>
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5C665E] hover:text-[#23533A] cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign out</span>
            </button>
            <Link
              href="/dashboard/profile"
              className="w-8 h-8 rounded-full bg-[#EFE6D8] border border-[#DFD5C3] text-[#23533A] text-[11px] font-bold flex items-center justify-center"
            >
              {initials}
            </Link>
          </div>
        </header>

        {/* Page Body */}
        <main className="flex-1 p-8 md:p-10 max-w-5xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}

