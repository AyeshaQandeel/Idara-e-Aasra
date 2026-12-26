import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface CtaBannerProps {
  urduTitle: string;
  subtitle: string;
  buttonText?: string;
}

export function CtaBanner({
  urduTitle,
  subtitle,
  buttonText = "Start a donation",
}: CtaBannerProps) {
  return (
    <section className="max-w-5xl mx-auto px-6 py-16">
      <div className="bg-[#EFE6D8] rounded-3xl px-8 py-10 md:px-12 md:py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <h3
            className="font-urdu text-2xl md:text-3xl font-bold text-[#23533A]"
            dir="rtl"
          >
            {urduTitle}
          </h3>
          <p className="text-sm text-[#5C665E] mt-2">{subtitle}</p>
        </div>
        <Link
          href="/sign-in"
          className="inline-flex items-center gap-2 bg-[#23533A] hover:bg-[#1B422E] text-white text-sm font-semibold px-6 py-3 rounded-full transition-all shrink-0 shadow-sm"
        >
          {buttonText}
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}
