import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LogoIcon } from "./LogoIcon";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 w-full bg-[#FBF9F4]/95 backdrop-blur-md border-b border-[#EAE4D7]/70">
      <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <LogoIcon />
          <div className="flex flex-col">
            <span
              className="font-urdu text-xs text-[#23533A] leading-none font-semibold"
              dir="rtl"
            >
              ادارۂ آسرا
            </span>
            <span className="text-[10px] font-bold tracking-[0.2em] text-[#6A756E] uppercase mt-1">
              IDAARAY-E-AASRA
            </span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#4A5850]">
          <Link href="/how-it-works" className="hover:text-[#23533A] transition-colors">
            How it works
          </Link>
          <Link href="/about" className="hover:text-[#23533A] transition-colors">
            About us
          </Link>
          <Link href="/contact" className="hover:text-[#23533A] transition-colors">
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-5">
          <Link
            href="/sign-in"
            className="text-sm font-semibold text-[#23533A] hover:opacity-80 transition-opacity"
          >
            Sign in
          </Link>
          <Link
            href="/sign-up"
            className="inline-flex items-center gap-2 bg-[#23533A] hover:bg-[#1B422E] text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-all shadow-sm"
          >
            Create account
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </header>
  );
}
