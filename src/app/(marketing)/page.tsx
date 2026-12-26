import Link from "next/link";
import { ArrowRight, ShieldCheck, Package, Truck, Sparkles } from "lucide-react";
import { LogoIcon } from "@/components/LogoIcon";
import { CtaBanner } from "@/components/CtaBanner";

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="hero-triangle-pattern border-b border-[#EFE9DC]">
        <div className="max-w-6xl mx-auto px-6 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 bg-[#F5EBDC] text-[#A96F24] text-[11px] font-bold tracking-[0.12em] uppercase px-3.5 py-1.5 rounded-full">
              <Sparkles className="w-3.5 h-3.5" />
              A WARMER WAY TO GIVE
            </div>

            <h1
              className="font-urdu text-4xl sm:text-5xl font-bold text-[#23533A] leading-[1.85]"
              dir="rtl"
            >
              آپ کے گھر کی اضافی چیز،{" "}
              <span className="text-[#C88A36] block mt-1">کسی کے لیے سہارا۔</span>
            </h1>

            <p className="text-base text-[#5C665E] leading-relaxed max-w-md pt-2">
              Donate useful, unused items from home. We arrange a careful pickup, keep you
              informed, and help your things reach a family or community with dignity.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/sign-in"
                className="inline-flex items-center gap-2 bg-[#23533A] hover:bg-[#1B422E] text-white text-sm font-semibold px-6 py-3.5 rounded-full transition-all shadow-sm"
              >
                Give an item
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/how-it-works"
                className="inline-flex items-center justify-center bg-white hover:bg-[#F5F1E8] text-[#23533A] border border-[#E2DDD2] text-sm font-semibold px-6 py-3.5 rounded-full transition-colors"
              >
                See how it works
              </Link>
            </div>

            <div className="flex items-center gap-2 text-xs text-[#6A756E] pt-2">
              <ShieldCheck className="w-4 h-4 text-[#23533A]" />
              <span>Every donation is reviewed for safety and usefulness</span>
            </div>
          </div>

          {/* Right Column: Phone Journey Card Mockup */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="w-full max-w-[380px] bg-[#23533A] p-4 rounded-[36px] shadow-2xl">
              <div className="bg-[#FAF7F0] rounded-[26px] p-7 space-y-6">
                {/* Card Header */}
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] font-bold tracking-[0.18em] text-[#C88A36] uppercase">
                      AASRA / 01
                    </span>
                    <h2
                      className="font-urdu text-2xl font-bold text-[#23533A] mt-1"
                      dir="rtl"
                    >
                      نیکی کا سفر
                    </h2>
                    <p className="text-xs text-[#6A756E] mt-1">
                      A good thing, on its way.
                    </p>
                  </div>
                  <LogoIcon className="w-10 h-10" />
                </div>

                <hr className="border-[#EAE3D5]" />

                {/* Journey Steps */}
                <div className="space-y-5 relative">
                  <div className="flex items-start gap-3.5">
                    <span className="w-7 h-7 rounded-full bg-[#23533A] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      01
                    </span>
                    <div>
                      <h4 className="text-xs font-bold text-[#1D3B2A]">
                        You choose to pass it on
                      </h4>
                      <p className="text-[11px] text-[#6A756E] mt-0.5 leading-relaxed">
                        A shawl, a book, a utensil — something useful.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="w-7 h-7 rounded-full bg-[#EFECE4] text-[#5C665E] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      02
                    </span>
                    <div>
                      <h4 className="text-xs font-bold text-[#1D3B2A]">
                        We carry it with care
                      </h4>
                      <p className="text-[11px] text-[#6A756E] mt-0.5 leading-relaxed">
                        Pickup, sorting and a clear journey you can follow.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="w-7 h-7 rounded-full bg-[#EFECE4] text-[#5C665E] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      03
                    </span>
                    <div>
                      <h4 className="text-xs font-bold text-[#1D3B2A]">
                        It becomes practical support
                      </h4>
                      <p className="text-[11px] text-[#6A756E] mt-0.5 leading-relaxed">
                        Distributed through trusted community partners.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Bottom Urdu Pill */}
                <div className="bg-[#EFE9DC] rounded-2xl py-3.5 px-4 text-center">
                  <p className="font-urdu text-sm font-semibold text-[#23533A]" dir="rtl">
                    مل کر، کسی کا کل آسان بنائیں۔
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Good Homes Section */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-4">
            <span className="text-[11px] font-bold tracking-[0.18em] text-[#C88A36] uppercase">
              A LITTLE GOES A LONG WAY
            </span>
            <h2 className="text-3xl font-extrabold text-[#23533A] mt-2 leading-tight">
              Good homes have more to share.
            </h2>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-white border border-[#EAE4D7] rounded-2xl p-7 shadow-xs">
              <div className="w-9 h-9 rounded-lg bg-[#FDF6EA] text-[#C88A36] flex items-center justify-center mb-4">
                <Package className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-[#23533A]">Useful over perfect</h3>
              <p className="text-xs text-[#646E66] mt-2 leading-relaxed">
                We welcome clean, working things that can make daily life lighter.
              </p>
            </div>

            <div className="bg-white border border-[#EAE4D7] rounded-2xl p-7 shadow-xs">
              <div className="w-9 h-9 rounded-lg bg-[#FDF6EA] text-[#C88A36] flex items-center justify-center mb-4">
                <Truck className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-[#23533A]">Pickup from your door</h3>
              <p className="text-xs text-[#646E66] mt-2 leading-relaxed">
                Choose a convenient time and follow your donation&apos;s journey.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Green Community Record Section */}
      <section className="bg-[#23533A] text-white py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-white/15">
            <div>
              <span className="text-[11px] font-bold tracking-[0.18em] text-[#E5B567] uppercase">
                A COMMUNITY RECORD
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold mt-2">
                From spare to shared.
              </h2>
              <p className="text-xs md:text-sm text-white/80 mt-3 max-w-xl leading-relaxed">
                Our work is measured in practical moments: a child opening a school bag, a
                family receiving warm bedding, a kitchen made ready again.
              </p>
            </div>

            <Link
              href="/about"
              className="inline-flex items-center gap-2 border border-white/25 hover:bg-white/10 text-[#E5B567] text-xs font-semibold px-5 py-2.5 rounded-full transition-colors self-start md:self-auto"
            >
              Our approach
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-10">
            <div>
              <div className="text-3xl md:text-4xl font-extrabold text-[#E5B567]">
                5,980
              </div>
              <div className="text-xs text-white/80 mt-1">items distributed</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-extrabold text-[#E5B567]">721</div>
              <div className="text-xs text-white/80 mt-1">donations carried with care</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-extrabold text-[#E5B567]">14</div>
              <div className="text-xs text-white/80 mt-1">active local couriers</div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <CtaBanner
        urduTitle="آپ کی نیکی، کسی کی آسانی۔"
        subtitle="Keep the things that matter moving. Start with one useful item today."
      />
    </div>
  );
}
