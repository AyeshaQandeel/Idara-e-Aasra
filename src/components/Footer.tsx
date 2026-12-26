import Link from "next/link";
import { LogoIcon } from "./LogoIcon";

export function Footer() {
  return (
    <footer className="bg-[#ECE8DF] border-t border-[#E0DACD] text-[#5C665E]">
      <div className="max-w-6xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <LogoIcon />
            <div className="flex flex-col">
              <span
                className="font-urdu text-xs text-[#23533A] font-semibold leading-none"
                dir="rtl"
              >
                ادارۂ آسرا
              </span>
              <span className="text-[10px] font-bold tracking-[0.2em] text-[#6A756E] uppercase mt-1">
                IDAARAY-E-AASRA
              </span>
            </div>
          </div>
          <p className="text-xs leading-relaxed max-w-xs text-[#646E66]">
            Useful things, thoughtfully passed on. A dignified bridge from generous homes to
            families and communities who need support.
          </p>
          <p className="font-urdu text-sm text-[#4A5850] pt-1" dir="rtl">
            چیزیں نہیں، آسرا بانٹیں۔
          </p>
        </div>

        <div>
          <h4 className="text-[11px] font-bold tracking-[0.15em] text-[#23533A] uppercase mb-4">
            EXPLORE
          </h4>
          <ul className="space-y-2.5 text-xs font-medium">
            <li>
              <Link href="/how-it-works" className="hover:text-[#23533A] transition-colors">
                How it works
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-[#23533A] transition-colors">
                Our foundation
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-[#23533A] transition-colors">
                Contact us
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-[11px] font-bold tracking-[0.15em] text-[#23533A] uppercase mb-4">
            TRUST &amp; CARE
          </h4>
          <ul className="space-y-2.5 text-xs font-medium">
            <li>
              <Link href="/about" className="hover:text-[#23533A] transition-colors">
                Privacy
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-[#23533A] transition-colors">
                Terms of giving
              </Link>
            </li>
            <li className="pt-2 text-[11px] text-[#7A847C] leading-relaxed">
              Lahore, Pakistan
              <br />
              Foundation details are being finalised.
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#E0DACD] py-5 text-center text-[11px] text-[#7A847C]">
        © 2025 Idaaray-e-Aasra · <span className="font-urdu">ادارۂ آسرا</span>
      </div>
    </footer>
  );
}
