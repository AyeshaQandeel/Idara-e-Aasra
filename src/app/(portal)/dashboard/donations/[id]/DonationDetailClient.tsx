// // 

// "use client";

// import { useEffect, useState } from "react";
// import Link from "next/link";
// import { useParams } from "next/navigation";
// import { ArrowLeft, Check, ShieldCheck } from "lucide-react";
// import {
//   getDonationById,
//   getDonations,
//   DonationItem,
// } from "@/lib/portalData";

// export default function DonationDetailPage() {
//   const params = useParams();
//   const id = typeof params?.id === "string" ? params.id : "";
//   const [donation, setDonation] = useState<DonationItem | null>(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     let active = true;

//     async function loadDonation() {
//       setLoading(true);
//       const item = id ? await getDonationById(id) : null;
//       if (item) {
//         if (active) {
//           setDonation(item);
//           setLoading(false);
//         }
//         return;
//       }

//       const all = await getDonations();
//       if (active) {
//         setDonation(all.find((d) => d.id === id) || all[0] || null);
//         setLoading(false);
//       }
//     }

//     loadDonation();
//     return () => {
//       active = false;
//     };
//   }, [id]);

//   if (loading) {
//     return (
//       <div className="max-w-3xl mx-auto space-y-6">
//         <Link
//           href="/dashboard/donations"
//           className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5C665E] hover:text-[#23533A]"
//         >
//           <ArrowLeft className="w-3.5 h-3.5" />
//           <span>Back to donations</span>
//         </Link>
//         <div className="bg-white border border-[#EAE4D7] rounded-3xl p-10 text-center text-xs text-[#6A756E]">
//           Loading donation details...
//         </div>
//       </div>
//     );
//   }

//   if (!donation) {
//     return (
//       <div className="max-w-3xl mx-auto space-y-6">
//         <Link
//           href="/dashboard/donations"
//           className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5C665E] hover:text-[#23533A]"
//         >
//           <ArrowLeft className="w-3.5 h-3.5" />
//           <span>Back to donations</span>
//         </Link>
//         <div className="bg-white border border-[#EAE4D7] rounded-3xl p-10 text-center space-y-2">
//           <p className="text-sm font-bold text-[#1D3B2A]">Donation not found</p>
//           <p className="text-xs text-[#6A756E]">
//             This record may have been removed or hasn&apos;t been created yet.
//           </p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="max-w-3xl mx-auto space-y-6">
//       <Link
//         href="/dashboard/donations"
//         className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5C665E] hover:text-[#23533A]"
//       >
//         <ArrowLeft className="w-3.5 h-3.5" />
//         <span>Back to donations</span>
//       </Link>

//       <div className="flex flex-wrap items-start justify-between gap-4">
//         <div>
//           <div className="text-[11px] font-bold tracking-[0.16em] text-[#C88A36] uppercase">
//             {donation.id}
//           </div>
//           <h1 className="text-3xl font-extrabold text-[#1D3B2A] mt-1">
//             {donation.title}
//           </h1>
//           <p className="text-xs text-[#6A756E] mt-1">
//             {donation.category} · {donation.quantity} items · {donation.city}
//           </p>
//         </div>

//         <span
//           className={`inline-flex items-center gap-1.5 text-[11px] font-bold px-3 py-1.5 rounded-full ${
//             donation.status === "Distributed"
//               ? "bg-[#E7F3EC] text-[#23533A]"
//               : "bg-[#FDF6EA] text-[#B77924]"
//           }`}
//         >
//           <span
//             className={`w-1.5 h-1.5 rounded-full ${
//               donation.status === "Distributed" ? "bg-[#23533A]" : "bg-[#C88A36]"
//             }`}
//           />
//           {donation.status}
//         </span>
//       </div>

//       <div className="bg-white border border-[#EAE4D7] rounded-3xl p-7 md:p-9 space-y-8 shadow-2xs">
//         <div className="bg-[#EFE6D8] rounded-2xl px-6 py-4">
//           <p className="font-urdu text-lg font-bold text-[#23533A]" dir="rtl">
//             آپ کی نیکی سفر میں ہے۔
//           </p>
//           <p className="text-xs text-[#5C665E] mt-1">
//             We&apos;ll keep this page updated as your donation moves forward.
//           </p>
//         </div>

//         <div className="relative pl-2">
//           {donation.timeline.map((step, index) => {
//             const isLast = index === donation.timeline.length - 1;
//             const isCompleted = step.state === "completed";
//             const isCurrent = step.state === "current";

//             return (
//               <div key={step.title} className="relative flex gap-4 pb-7 last:pb-0">
//                 {!isLast && (
//                   <div
//                     className={`absolute left-[13px] top-7 bottom-0 w-[2px] ${
//                       isCompleted ? "bg-[#C88A36]" : "bg-[#E5DEC9]"
//                     }`}
//                   />
//                 )}

//                 {isCompleted || isCurrent ? (
//                   <div className="w-7 h-7 rounded-full bg-[#C88A36] text-white flex items-center justify-center shrink-0 z-10 shadow-2xs">
//                     <Check className="w-3.5 h-3.5 stroke-[2.5]" />
//                   </div>
//                 ) : (
//                   <div className="w-7 h-7 rounded-full bg-white border-2 border-[#E5DEC9] text-[#8A948D] text-[11px] font-bold flex items-center justify-center shrink-0 z-10">
//                     {index + 1}
//                   </div>
//                 )}

//                 <div className="pt-0.5">
//                   <div className="flex items-center gap-2">
//                     <h3
//                       className={`text-xs font-bold ${
//                         step.state === "upcoming"
//                           ? "text-[#8A948D]"
//                           : "text-[#1D3B2A]"
//                       }`}
//                     >
//                       {step.title}
//                     </h3>
//                     {isCurrent && (
//                       <span className="text-[9px] font-extrabold tracking-[0.14em] text-[#C88A36] uppercase">
//                         CURRENT
//                       </span>
//                     )}
//                   </div>
//                   <p className="text-[11px] text-[#6A756E] mt-0.5">
//                     {step.subtitle}
//                   </p>
//                   {step.date && (
//                     <p className="text-[10px] text-[#8A948D] mt-1">{step.date}</p>
//                   )}
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       </div>

//       <div className="bg-[#F3EFE6] border border-[#E6DFD1] rounded-2xl px-5 py-3.5 flex items-center gap-3 text-xs text-[#5C665E]">
//         <ShieldCheck className="w-4 h-4 text-[#23533A] shrink-0" />
//         <span>
//           Your personal pickup details remain private. This tracking view only shows the
//           donation&apos;s progress.
//         </span>
//       </div>
//     </div>
//   );
// }

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Check, ShieldCheck } from "lucide-react";
import {
  getDonationById,
  getDonations,
  DonationItem,
} from "@/lib/portalData";

export default function DonationDetailPage() {
  const params = useParams();
  const id = typeof params?.id === "string" ? params.id : "";
  const [donation, setDonation] = useState<DonationItem | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function loadDonation() {
      setLoading(true);
      const item = id ? await getDonationById(id) : null;
      if (item) {
        if (active) {
          setDonation(item);
          setLoading(false);
        }
        return;
      }

      const all = await getDonations();
      if (active) {
        setDonation(all.find((d) => d.id === id) || null);
        setLoading(false);
      }
    }

    loadDonation();
    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <Link
          href="/dashboard/donations"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5C665E] hover:text-[#23533A]"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to donations</span>
        </Link>
        <div className="bg-white border border-[#EAE4D7] rounded-3xl p-10 text-center text-xs text-[#6A756E]">
          Loading donation details...
        </div>
      </div>
    );
  }

  if (!donation) {
    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <Link
          href="/dashboard/donations"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5C665E] hover:text-[#23533A]"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to donations</span>
        </Link>
        <div className="bg-white border border-[#EAE4D7] rounded-3xl p-10 text-center space-y-2">
          <p className="text-sm font-bold text-[#1D3B2A]">Donation not found</p>
          <p className="text-xs text-[#6A756E]">
            This record may have been removed or hasn&apos;t been created yet.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <Link
        href="/dashboard/donations"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5C665E] hover:text-[#23533A]"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to donations</span>
      </Link>

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="text-[11px] font-bold tracking-[0.16em] text-[#C88A36] uppercase">
            {donation.id}
          </div>
          <h1 className="text-3xl font-extrabold text-[#1D3B2A] mt-1">
            {donation.title}
          </h1>
          <p className="text-xs text-[#6A756E] mt-1">
            {donation.category} · {donation.quantity} items · {donation.city}
          </p>
        </div>

        <span
          className={`inline-flex items-center gap-1.5 text-[11px] font-bold px-3 py-1.5 rounded-full ${
            donation.status === "Distributed"
              ? "bg-[#E7F3EC] text-[#23533A]"
              : "bg-[#FDF6EA] text-[#B77924]"
          }`}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              donation.status === "Distributed" ? "bg-[#23533A]" : "bg-[#C88A36]"
            }`}
          />
          {donation.status}
        </span>
      </div>

      <div className="bg-white border border-[#EAE4D7] rounded-3xl p-7 md:p-9 space-y-8 shadow-2xs">
        <div className="bg-[#EFE6D8] rounded-2xl px-6 py-4">
          <p className="font-urdu text-lg font-bold text-[#23533A]" dir="rtl">
            آپ کی نیکی سفر میں ہے۔
          </p>
          <p className="text-xs text-[#5C665E] mt-1">
            We&apos;ll keep this page updated as your donation moves forward.
          </p>
        </div>

        <div className="relative pl-2">
          {donation.timeline.map((step, index) => {
            const isLast = index === donation.timeline.length - 1;
            const isCompleted = step.state === "completed";
            const isCurrent = step.state === "current";

            return (
              <div key={step.title} className="relative flex gap-4 pb-7 last:pb-0">
                {!isLast && (
                  <div
                    className={`absolute left-[13px] top-7 bottom-0 w-[2px] ${
                      isCompleted ? "bg-[#C88A36]" : "bg-[#E5DEC9]"
                    }`}
                  />
                )}

                {isCompleted || isCurrent ? (
                  <div className="w-7 h-7 rounded-full bg-[#C88A36] text-white flex items-center justify-center shrink-0 z-10 shadow-2xs">
                    <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                  </div>
                ) : (
                  <div className="w-7 h-7 rounded-full bg-white border-2 border-[#E5DEC9] text-[#8A948D] text-[11px] font-bold flex items-center justify-center shrink-0 z-10">
                    {index + 1}
                  </div>
                )}

                <div className="pt-0.5">
                  <div className="flex items-center gap-2">
                    <h3
                      className={`text-xs font-bold ${
                        step.state === "upcoming"
                          ? "text-[#8A948D]"
                          : "text-[#1D3B2A]"
                      }`}
                    >
                      {step.title}
                    </h3>
                    {isCurrent && (
                      <span className="text-[9px] font-extrabold tracking-[0.14em] text-[#C88A36] uppercase">
                        CURRENT
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-[#6A756E] mt-0.5">
                    {step.subtitle}
                  </p>
                  {step.date && (
                    <p className="text-[10px] text-[#8A948D] mt-1">{step.date}</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-[#F3EFE6] border border-[#E6DFD1] rounded-2xl px-5 py-3.5 flex items-center gap-3 text-xs text-[#5C665E]">
        <ShieldCheck className="w-4 h-4 text-[#23533A] shrink-0" />
        <span>
          Your personal pickup details remain private. This tracking view only shows the
          donation&apos;s progress.
        </span>
      </div>
    </div>
  );
}