// // "use client";

// // import { useEffect, useState } from "react";
// // import Link from "next/link";
// // import { Plus, Package, ArrowRight } from "lucide-react";
// // import {
// //   getDonations,
// //   INITIAL_DONATIONS,
// //   DonationItem,
// //   DonationStatus,
// // } from "@/lib/portalData";

// // const tabs: ("All" | DonationStatus)[] = [
// //   "All",
// //   "Scheduled",
// //   "Collected",
// //   "Distributed",
// // ];

// // export default function MyDonationsPage() {
// //   const [donations, setDonations] = useState<DonationItem[]>(INITIAL_DONATIONS);
// //   const [filter, setFilter] = useState<"All" | DonationStatus>("All");

// //   useEffect(() => {
// //     setDonations(getDonations());
// //   }, []);

// //   const filtered =
// //     filter === "All"
// //       ? donations
// //       : donations.filter((item) => item.status === filter);

// //   return (
// //     <div className="space-y-6">
// //       <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
// //         <div>
// //           <p className="font-urdu text-base text-[#C88A36] font-semibold" dir="rtl">
// //             آپ کی سخاوت
// //           </p>
// //           <h1 className="text-3xl font-extrabold text-[#1D3B2A] mt-1">
// //             My donations
// //           </h1>
// //           <p className="text-xs text-[#6A756E] mt-1">
// //             A private record of every item you have shared.
// //           </p>
// //         </div>

// //         <Link
// //           href="/dashboard/give"
// //           className="inline-flex items-center gap-2 bg-[#23533A] hover:bg-[#1B422E] text-white text-xs font-semibold px-5 py-3 rounded-full transition-colors self-start sm:self-auto shadow-xs"
// //         >
// //           <Plus className="w-4 h-4" />
// //           <span>New donation</span>
// //         </Link>
// //       </div>

// //       <div className="flex flex-wrap items-center gap-2">
// //         {tabs.map((tab) => {
// //           const active = filter === tab;
// //           return (
// //             <button
// //               key={tab}
// //               type="button"
// //               onClick={() => setFilter(tab)}
// //               className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
// //                 active
// //                   ? "bg-[#23533A] text-white"
// //                   : "bg-white border border-[#E5DEC9] text-[#5C665E] hover:bg-[#F5F1E8]"
// //               }`}
// //             >
// //               {tab}
// //             </button>
// //           );
// //         })}
// //       </div>

// //       <div className="space-y-3.5">
// //         {filtered.length === 0 ? (
// //           <div className="bg-white border border-[#EAE4D7] rounded-2xl p-10 text-center text-xs text-[#6A756E]">
// //             No donations under &ldquo;{filter}&rdquo; yet.
// //           </div>
// //         ) : (
// //           filtered.map((item) => (
// //             <Link
// //               key={item.id}
// //               href={`/dashboard/donations/${item.id}`}
// //               className="bg-white border border-[#EAE4D7] hover:border-[#C88A36]/60 rounded-2xl p-5 flex items-center justify-between gap-4 transition-all shadow-2xs"
// //             >
// //               <div className="flex items-center gap-4">
// //                 <div className="w-10 h-10 rounded-xl bg-[#EFE6D8] text-[#23533A] flex items-center justify-center shrink-0">
// //                   <Package className="w-5 h-5" />
// //                 </div>
// //                 <div>
// //                   <h3 className="text-sm font-bold text-[#1D3B2A]">
// //                     {item.title}
// //                   </h3>
// //                   <p className="text-[11px] text-[#6A756E] mt-0.5">
// //                     {item.id} · {item.category} · {item.quantity} items
// //                   </p>
// //                   <p className="text-[11px] text-[#8A948D] mt-0.5">
// //                     Pickup {item.pickupDate} · {item.city}
// //                   </p>
// //                 </div>
// //               </div>

// //               <div className="flex items-center gap-3">
// //                 <span
// //                   className={`inline-flex items-center gap-1.5 text-[10px] font-bold px-3 py-1 rounded-full ${
// //                     item.status === "Distributed"
// //                       ? "bg-[#E7F3EC] text-[#23533A]"
// //                       : "bg-[#FDF6EA] text-[#B77924]"
// //                   }`}
// //                 >
// //                   <span
// //                     className={`w-1.5 h-1.5 rounded-full ${
// //                       item.status === "Distributed"
// //                         ? "bg-[#23533A]"
// //                         : "bg-[#C88A36]"
// //                     }`}
// //                   />
// //                   {item.status}
// //                 </span>
// //                 <ArrowRight className="w-4 h-4 text-[#8A948D]" />
// //               </div>
// //             </Link>
// //           ))
// //         )}
// //       </div>
// //     </div>
// //   );
// // }

// "use client";

// import React, { useEffect, useState } from "react";
// import Link from "next/link";
// import { Plus, Package, ArrowRight, Trash2, RotateCcw } from "lucide-react";
// import {
//   getDonations,
//   saveDonations,
//   deleteDonation,
//   INITIAL_DONATIONS,
//   DonationItem,
//   DonationStatus,
// } from "@/lib/portalData";

// const tabs: ("All" | DonationStatus)[] = [
//   "All",
//   "Scheduled",
//   "Collected",
//   "Distributed",
// ];

// export default function MyDonationsPage() {
//   const [donations, setDonations] = useState<DonationItem[]>(INITIAL_DONATIONS);
//   const [filter, setFilter] = useState<"All" | DonationStatus>("All");

//   useEffect(() => {
//     setDonations(getDonations());
//   }, []);

//   const handleDelete = (e: React.MouseEvent<HTMLButtonElement>, id: string) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setDonations(deleteDonation(id));
//   };

//   const handleResetSamples = () => {
//     saveDonations(INITIAL_DONATIONS);
//     setDonations(INITIAL_DONATIONS);
//     setFilter("All");
//   };

//   const filtered =
//     filter === "All"
//       ? donations
//       : donations.filter((item) => item.status === filter);

//   return (
//     <div className="space-y-6">
//       <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
//         <div>
//           <p className="font-urdu text-base text-[#C88A36] font-semibold" dir="rtl">
//             آپ کی سخاوت
//           </p>
//           <h1 className="text-3xl font-extrabold text-[#1D3B2A] mt-1">
//             My donations
//           </h1>
//           <p className="text-xs text-[#6A756E] mt-1">
//             A private record of every item you have shared.
//           </p>
//         </div>

//         <Link
//           href="/dashboard/give"
//           className="inline-flex items-center gap-2 bg-[#23533A] hover:bg-[#1B422E] text-white text-xs font-semibold px-5 py-3 rounded-full transition-colors self-start sm:self-auto shadow-xs"
//         >
//           <Plus className="w-4 h-4" />
//           <span>New donation</span>
//         </Link>
//       </div>

//       <div className="flex flex-wrap items-center gap-2">
//         {tabs.map((tab) => {
//           const active = filter === tab;
//           return (
//             <button
//               key={tab}
//               type="button"
//               onClick={() => setFilter(tab)}
//               className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
//                 active
//                   ? "bg-[#23533A] text-white"
//                   : "bg-white border border-[#E5DEC9] text-[#5C665E] hover:bg-[#F5F1E8]"
//               }`}
//             >
//               {tab}
//             </button>
//           );
//         })}
//       </div>

//       <div className="space-y-3.5">
//         {filtered.length === 0 ? (
//           <div className="bg-white border border-[#EAE4D7] rounded-2xl p-10 text-center space-y-3">
//             <p className="text-xs text-[#6A756E]">
//               No donations under &ldquo;{filter}&rdquo; yet.
//             </p>
//             <button
//               type="button"
//               onClick={handleResetSamples}
//               className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#E5DEC9] text-xs font-semibold text-[#23533A] hover:bg-[#F5F1E8] transition-colors cursor-pointer"
//             >
//               <RotateCcw className="w-3.5 h-3.5" />
//               <span>Restore sample donations</span>
//             </button>
//           </div>
//         ) : (
//           filtered.map((item) => (
//             <Link
//               key={item.id}
//               href={`/dashboard/donations/${item.id}`}
//               className="bg-white border border-[#EAE4D7] hover:border-[#C88A36]/60 rounded-2xl p-5 flex items-center justify-between gap-4 transition-all shadow-2xs"
//             >
//               <div className="flex items-center gap-4">
//                 <div className="w-10 h-10 rounded-xl bg-[#EFE6D8] text-[#23533A] flex items-center justify-center shrink-0">
//                   <Package className="w-5 h-5" />
//                 </div>
//                 <div>
//                   <h3 className="text-sm font-bold text-[#1D3B2A]">
//                     {item.title}
//                   </h3>
//                   <p className="text-[11px] text-[#6A756E] mt-0.5">
//                     {item.id} · {item.category} · {item.quantity} items
//                   </p>
//                   <p className="text-[11px] text-[#8A948D] mt-0.5">
//                     Pickup {item.pickupDate} · {item.city}
//                   </p>
//                 </div>
//               </div>

//               <div className="flex items-center gap-3">
//                 <span
//                   className={`inline-flex items-center gap-1.5 text-[10px] font-bold px-3 py-1 rounded-full ${
//                     item.status === "Distributed"
//                       ? "bg-[#E7F3EC] text-[#23533A]"
//                       : "bg-[#FDF6EA] text-[#B77924]"
//                   }`}
//                 >
//                   <span
//                     className={`w-1.5 h-1.5 rounded-full ${
//                       item.status === "Distributed"
//                         ? "bg-[#23533A]"
//                         : "bg-[#C88A36]"
//                     }`}
//                   />
//                   {item.status}
//                 </span>
//                 <button
//                   type="button"
//                   onClick={(e) => handleDelete(e, item.id)}
//                   aria-label={`Delete ${item.title}`}
//                   className="p-2 rounded-lg text-[#8A948D] hover:text-red-700 hover:bg-red-50 transition-colors cursor-pointer"
//                 >
//                   <Trash2 className="w-4 h-4" />
//                 </button>
//                 <ArrowRight className="w-4 h-4 text-[#8A948D]" />
//               </div>
//             </Link>
//           ))
//         )}
//       </div>
//     </div>
//   );
// }
"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Plus, Package, ArrowRight, Trash2, RotateCcw } from "lucide-react";
import {
  getDonations,
  deleteDonation,
  seedSampleDonations,
  DonationItem,
  DonationStatus,
} from "@/lib/portalData";

const tabs: ("All" | DonationStatus)[] = [
  "All",
  "Scheduled",
  "Collected",
  "Distributed",
];

export default function MyDonationsPage() {
  const [donations, setDonations] = useState<DonationItem[]>([]);
  const [filter, setFilter] = useState<"All" | DonationStatus>("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDonations().then((data) => {
      setDonations(data);
      setLoading(false);
    });
  }, []);

  const handleDelete = async (
    e: React.MouseEvent<HTMLButtonElement>,
    id: string
  ) => {
    e.preventDefault();
    e.stopPropagation();
    const updated = await deleteDonation(id);
    setDonations(updated);
  };

  const handleResetSamples = async () => {
    setLoading(true);
    const seeded = await seedSampleDonations();
    setDonations(seeded);
    setFilter("All");
    setLoading(false);
  };

  const filtered =
    filter === "All"
      ? donations
      : donations.filter((item) => item.status === filter);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p
            className="font-urdu text-base text-[#C88A36] font-semibold"
            dir="rtl"
          >
            آپ کی سخاوت
          </p>
          <h1 className="text-3xl font-extrabold text-[#1D3B2A] mt-1">
            My donations
          </h1>
          <p className="text-xs text-[#6A756E] mt-1">
            A private record of every item you have shared.
          </p>
        </div>

        <Link
          href="/dashboard/give"
          className="inline-flex items-center gap-2 bg-[#23533A] hover:bg-[#1B422E] text-white text-xs font-semibold px-5 py-3 rounded-full transition-colors self-start sm:self-auto shadow-xs"
        >
          <Plus className="w-4 h-4" />
          <span>New donation</span>
        </Link>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {tabs.map((tab) => {
          const active = filter === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                active
                  ? "bg-[#23533A] text-white"
                  : "bg-white border border-[#E5DEC9] text-[#5C665E] hover:bg-[#F5F1E8]"
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      <div className="space-y-3.5">
        {loading ? (
          <div className="bg-white border border-[#EAE4D7] rounded-2xl p-10 text-center text-xs text-[#6A756E]">
            Loading donations...
          </div>
        ) : filtered.length === 0 ? (
          <div className="bg-white border border-[#EAE4D7] rounded-2xl p-10 text-center space-y-3">
            <p className="text-xs text-[#6A756E]">
              No donations under &ldquo;{filter}&rdquo; yet.
            </p>
            {donations.length === 0 && (
              <button
                type="button"
                onClick={handleResetSamples}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#E5DEC9] text-xs font-semibold text-[#23533A] hover:bg-[#F5F1E8] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Restore sample donations</span>
              </button>
            )}
          </div>
        ) : (
          filtered.map((item) => (
            <Link
              key={item.id}
              href={`/dashboard/donations/${item.id}`}
              className="bg-white border border-[#EAE4D7] hover:border-[#C88A36]/60 rounded-2xl p-5 flex items-center justify-between gap-4 transition-all shadow-2xs"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#EFE6D8] text-[#23533A] flex items-center justify-center shrink-0">
                  <Package className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#1D3B2A]">
                    {item.title}
                  </h3>
                  <p className="text-[11px] text-[#6A756E] mt-0.5">
                    {item.id} · {item.category} · {item.quantity} items
                  </p>
                  <p className="text-[11px] text-[#8A948D] mt-0.5">
                    Pickup {item.pickupDate} · {item.city}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span
                  className={`inline-flex items-center gap-1.5 text-[10px] font-bold px-3 py-1 rounded-full ${
                    item.status === "Distributed"
                      ? "bg-[#E7F3EC] text-[#23533A]"
                      : "bg-[#FDF6EA] text-[#B77924]"
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      item.status === "Distributed"
                        ? "bg-[#23533A]"
                        : "bg-[#C88A36]"
                    }`}
                  />
                  {item.status}
                </span>
                <button
                  type="button"
                  onClick={(e) => handleDelete(e, item.id)}
                  aria-label={`Delete ${item.title}`}
                  className="p-2 rounded-lg text-[#8A948D] hover:text-red-700 hover:bg-red-50 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <ArrowRight className="w-4 h-4 text-[#8A948D]" />
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}