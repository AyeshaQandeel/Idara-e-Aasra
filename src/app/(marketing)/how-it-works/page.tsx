import { CtaBanner } from "@/components/CtaBanner";

const steps = [
  {
    num: "01",
    title: "Choose what to share",
    desc: "Look around your home for clean, working items someone else could use.",
  },
  {
    num: "02",
    title: "Tell us the details",
    desc: "Describe your items, choose a pickup time and share a safe contact point.",
  },
  {
    num: "03",
    title: "We collect with care",
    desc: "A verified courier comes to your door and your donation gets a clear tracking ID.",
  },
  {
    num: "04",
    title: "Follow its journey",
    desc: "We sort and distribute through community connections, keeping you informed.",
  },
];

export default function HowItWorksPage() {
  return (
    <div className="pt-14 pb-6">
      <section className="max-w-5xl mx-auto px-6">
        <p className="font-urdu text-lg text-[#C88A36] font-semibold" dir="rtl">
          طریقہ آسان ہے
        </p>
        <h1 className="text-4xl md:text-5xl font-extrabold text-[#23533A] mt-2 max-w-xl leading-tight">
          A thoughtful handoff, in four steps.
        </h1>
        <p className="text-sm md:text-base text-[#5C665E] mt-4">
          The useful things around you can travel further than you think.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
          {steps.map((step) => (
            <div
              key={step.num}
              className="bg-white border border-[#EAE4D7] rounded-2xl p-8 shadow-xs"
            >
              <div className="text-2xl font-extrabold text-[#C88A36]">{step.num}</div>
              <h3 className="text-base font-bold text-[#23533A] mt-4">{step.title}</h3>
              <p className="text-xs md:text-sm text-[#646E66] mt-2 leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      <CtaBanner
        urduTitle="مل کر، کسی کا کل آسان بنائیں۔"
        subtitle="One useful thing is a small act. Together, it becomes a local safety net."
      />
    </div>
  );
}
