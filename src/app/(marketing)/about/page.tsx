import { HeartHandshake, ShieldCheck } from "lucide-react";
import { CtaBanner } from "@/components/CtaBanner";

export default function AboutPage() {
  return (
    <div className="pt-14 pb-6">
      <section className="max-w-5xl mx-auto px-6">
        <p className="font-urdu text-lg text-[#C88A36] font-semibold" dir="rtl">
          ایک باوقار رشتہ
        </p>
        <h1 className="text-4xl md:text-5xl font-extrabold text-[#23533A] mt-2 max-w-xl leading-tight">
          We believe support should feel human.
        </h1>
        <p className="text-sm md:text-base text-[#5C665E] mt-4 max-w-2xl leading-relaxed">
          Idaaray-e-Aasra is a Pakistani foundation-in-progress built around a simple idea:
          useful things deserve a useful next chapter.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mt-12">
          <div className="md:col-span-7 bg-[#23533A] text-white rounded-3xl p-8 md:p-10 flex flex-col justify-between">
            <div className="w-10 h-10 rounded-xl bg-white/10 text-[#E5B567] flex items-center justify-center mb-6">
              <HeartHandshake className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold">A bridge, not a warehouse.</h2>
              <p className="text-xs md:text-sm text-white/85 mt-3 leading-relaxed">
                We connect generous households with local partners who understand what a
                family, school or neighbourhood actually needs. Care is in the details:
                useful condition, clear records and respectful distribution.
              </p>
            </div>
          </div>

          <div className="md:col-span-5 bg-[#EFE6D8] rounded-3xl p-8 md:p-10 flex flex-col justify-between">
            <div className="w-10 h-10 rounded-xl bg-[#23533A]/10 text-[#23533A] flex items-center justify-center mb-6">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#23533A]">Trust by design</h2>
              <p className="text-xs md:text-sm text-[#5C665E] mt-3 leading-relaxed">
                Private details stay private. Every item is reviewed for safety and
                usefulness.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        urduTitle="مل کر، کسی کا کل آسان بنائیں۔"
        subtitle="One useful thing is a small act. Together, it becomes a local safety net."
      />
    </div>
  );
}
