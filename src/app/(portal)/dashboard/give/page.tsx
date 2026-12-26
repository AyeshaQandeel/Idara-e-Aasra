

// "use client";

// import { useState } from "react";
// import { useRouter } from "next/navigation";
// import { ArrowRight, ShieldCheck, CheckCircle2 } from "lucide-react";
// import { addDonation, DonationItem } from "@/lib/portalData";

// export default function GiveAnItemPage() {
//   const router = useRouter();
//   const [step, setStep] = useState<1 | 2 | 3>(1);
//   const [submitting, setSubmitting] = useState(false);

//   const [title, setTitle] = useState("");
//   const [category, setCategory] = useState("Household");
//   const [condition, setCondition] = useState("Good");
//   const [quantity, setQuantity] = useState(1);
//   const [description, setDescription] = useState("");
  
//   const [pickupDate, setPickupDate] = useState("");
//   const [timeWindow, setTimeWindow] = useState("10:00 AM - 12:00 PM");
//   const [address, setAddress] = useState("");
//   const [area, setArea] = useState("");
//   const [city, setCity] = useState("Lahore");
//   const [province, setProvince] = useState("Punjab");
//   const [postalCode, setPostalCode] = useState("");
//   const [phone, setPhone] = useState("");

//   const handleSubmit = async () => {
//     if (submitting) return;
//     setSubmitting(true);

//     try {
//       const today = new Date().toISOString().split("T")[0];

//       const newDonation: DonationItem = {
//         id: "",
//         title: title.trim() || "Household bundle",
//         category,
//         quantity: Number(quantity) || 1,
//         condition,
//         city: city.trim() || "Lahore",
//         area: area.trim(),
//         address: address.trim(),
//         pickupDate: pickupDate || today,
//         timeWindow,
//         status: "Scheduled",
//         description: description.trim(),
//         timeline: [
//           {
//             title: "Request submitted",
//             subtitle: "Your donation details reached our team.",
//             date: today,
//             state: "completed",
//           },
//           {
//             title: "Pickup arranged",
//             subtitle: "A convenient collection window is confirmed.",
//             date: pickupDate || today,
//             state: "current",
//           },
//           {
//             title: "Collected from your home",
//             subtitle: "Our courier has picked up your donation safely.",
//             state: "upcoming",
//           },
//           {
//             title: "Received at our centre",
//             subtitle: "The team checks, sorts and prepares items.",
//             state: "upcoming",
//           },
//           {
//             title: "Distributed with dignity",
//             subtitle: "Your items reached a family or community partner.",
//             state: "upcoming",
//           },
//         ],
//       };

//       const saved = await addDonation(newDonation);
//       router.push(`/dashboard/donations/${saved.id}`);
//     } catch (error) {
//       console.error("Failed to create donation:", error);
//       setSubmitting(false);
//     }
//   };

//   return (
//     <div className="max-w-3xl mx-auto space-y-6">
//       <div>
//         <p className="font-urdu text-base text-[#C88A36] font-semibold" dir="rtl">
//           نیکی کا آغاز
//         </p>
//         <h1 className="text-3xl font-extrabold text-[#1D3B2A] mt-1">
//           Give an item
//         </h1>
//         <div className="flex items-center justify-between text-xs text-[#6A756E] mt-1">
//           <span>A few thoughtful details help us carry it well.</span>
//           <span className="font-semibold text-[#5C665E]">Step {step} of 3</span>
//         </div>

//         <div className="grid grid-cols-3 gap-2.5 mt-4">
//           {[1, 2, 3].map((s) => (
//             <div
//               key={s}
//               className={`h-1.5 rounded-full transition-colors ${
//                 s <= step ? "bg-[#C88A36]" : "bg-[#E6DFD1]"
//               }`}
//             />
//           ))}
//         </div>
//       </div>

//       <div className="bg-white border border-[#EAE4D7] rounded-3xl p-7 md:p-9 shadow-2xs">
//         {step === 1 && (
//           <form
//             onSubmit={(e) => {
//               e.preventDefault();
//               setStep(2);
//             }}
//             className="space-y-5"
//           >
//             <div>
//               <div className="text-[10px] font-bold tracking-[0.18em] text-[#C88A36] uppercase">
//                 ABOUT THE ITEM
//               </div>
//               <h2 className="text-xl font-extrabold text-[#1D3B2A] mt-1">
//                 What are you passing on?
//               </h2>
//             </div>

//             <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
//               <div>
//                 <label className="block text-xs font-semibold text-[#1D3B2A] mb-2">
//                   Item or bundle name <span className="text-[#C88A36]">*</span>
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={title}
//                   onChange={(e) => setTitle(e.target.value)}
//                   placeholder="e.g. winter shawls, kitchen utensils"
//                   className="w-full bg-[#F5F1E8] border border-[#E5DEC9] rounded-xl px-4 py-3 text-xs text-[#1D3B2A] placeholder:text-[#8A948D] focus:outline-none focus:border-[#23533A]"
//                 />
//               </div>

//               <div>
//                 <label className="block text-xs font-semibold text-[#1D3B2A] mb-2">
//                   Category <span className="text-[#C88A36]">*</span>
//                 </label>
//                 <select
//                   value={category}
//                   onChange={(e) => setCategory(e.target.value)}
//                   className="w-full bg-[#F5F1E8] border border-[#E5DEC9] rounded-xl px-4 py-3 text-xs text-[#1D3B2A] focus:outline-none focus:border-[#23533A]"
//                 >
//                   <option>Household</option>
//                   <option>Clothes</option>
//                   <option>Books</option>
//                   <option>Bedding</option>
//                   <option>School Supplies</option>
//                   <option>Electronics</option>
//                 </select>
//               </div>
//             </div>

//             <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
//               <div>
//                 <label className="block text-xs font-semibold text-[#1D3B2A] mb-2">
//                   Condition <span className="text-[#C88A36]">*</span>
//                 </label>
//                 <select
//                   value={condition}
//                   onChange={(e) => setCondition(e.target.value)}
//                   className="w-full bg-[#F5F1E8] border border-[#E5DEC9] rounded-xl px-4 py-3 text-xs text-[#1D3B2A] focus:outline-none focus:border-[#23533A]"
//                 >
//                   <option>Good</option>
//                   <option>Like New</option>
//                   <option>Gently Used</option>
//                 </select>
//               </div>

//               <div>
//                 <label className="block text-xs font-semibold text-[#1D3B2A] mb-2">
//                   Quantity <span className="text-[#C88A36]">*</span>
//                 </label>
//                 <input
//                   type="number"
//                   min={1}
//                   required
//                   value={quantity}
//                   onChange={(e) => setQuantity(Number(e.target.value))}
//                   className="w-full bg-[#F5F1E8] border border-[#E5DEC9] rounded-xl px-4 py-3 text-xs text-[#1D3B2A] focus:outline-none focus:border-[#23533A]"
//                 />
//               </div>
//             </div>

//             <div>
//               <label className="block text-xs font-semibold text-[#1D3B2A] mb-2">
//                 Tell us about it <span className="text-[#C88A36]">*</span>
//               </label>
//               <textarea
//                 rows={4}
//                 required
//                 value={description}
//                 onChange={(e) => setDescription(e.target.value)}
//                 placeholder="What should our team know? Please be specific about size, cleanliness or any wear."
//                 className="w-full bg-[#F5F1E8] border border-[#E5DEC9] rounded-xl px-4 py-3 text-xs text-[#1D3B2A] placeholder:text-[#8A948D] focus:outline-none focus:border-[#23533A]"
//               />
//             </div>

//             <div className="flex items-center justify-between pt-4 border-t border-[#EFEAE0]">
//               <button
//                 type="button"
//                 onClick={() => router.push("/dashboard")}
//                 className="px-5 py-2.5 rounded-full border border-[#E5DEC9] text-xs font-semibold text-[#6A756E] hover:bg-[#F5F1E8] cursor-pointer"
//               >
//                 Back
//               </button>
//               <button
//                 type="submit"
//                 className="inline-flex items-center gap-2 bg-[#23533A] hover:bg-[#1B422E] text-white text-xs font-semibold px-6 py-3 rounded-full transition-colors cursor-pointer"
//               >
//                 Continue <ArrowRight className="w-3.5 h-3.5" />
//               </button>
//             </div>
//           </form>
//         )}

//         {step === 2 && (
//           <form
//             onSubmit={(e) => {
//               e.preventDefault();
//               setStep(3);
//             }}
//             className="space-y-5"
//           >
//             <div>
//               <div className="text-[10px] font-bold tracking-[0.18em] text-[#C88A36] uppercase">
//                 PICKUP DETAILS
//               </div>
//               <h2 className="text-xl font-extrabold text-[#1D3B2A] mt-1">
//                 Where should we collect it?
//               </h2>
//             </div>

//             <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
//               <div>
//                 <label className="block text-xs font-semibold text-[#1D3B2A] mb-2">
//                   Preferred pickup date <span className="text-[#C88A36]">*</span>
//                 </label>
//                 <input
//                   type="date"
//                   required
//                   value={pickupDate}
//                   onChange={(e) => setPickupDate(e.target.value)}
//                   className="w-full bg-[#F5F1E8] border border-[#E5DEC9] rounded-xl px-4 py-3 text-xs text-[#1D3B2A] focus:outline-none focus:border-[#23533A]"
//                 />
//               </div>

//               <div>
//                 <label className="block text-xs font-semibold text-[#1D3B2A] mb-2">
//                   Preferred time <span className="text-[#C88A36]">*</span>
//                 </label>
//                 <select
//                   value={timeWindow}
//                   onChange={(e) => setTimeWindow(e.target.value)}
//                   className="w-full bg-[#F5F1E8] border border-[#E5DEC9] rounded-xl px-4 py-3 text-xs text-[#1D3B2A] focus:outline-none focus:border-[#23533A]"
//                 >
//                   <option>10:00 AM - 12:00 PM</option>
//                   <option>12:00 PM - 02:00 PM</option>
//                   <option>02:00 PM - 04:00 PM</option>
//                   <option>04:00 PM - 06:00 PM</option>
//                 </select>
//               </div>
//             </div>

//             <div>
//               <label className="block text-xs font-semibold text-[#1D3B2A] mb-2">
//                 Address <span className="text-[#C88A36]">*</span>
//               </label>
//               <input
//                 type="text"
//                 required
//                 value={address}
//                 onChange={(e) => setAddress(e.target.value)}
//                 placeholder="House / flat, street and nearby landmark"
//                 className="w-full bg-[#F5F1E8] border border-[#E5DEC9] rounded-xl px-4 py-3 text-xs text-[#1D3B2A] placeholder:text-[#8A948D] focus:outline-none focus:border-[#23533A]"
//               />
//             </div>

//             <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
//               <div>
//                 <label className="block text-xs font-semibold text-[#1D3B2A] mb-2">
//                   Area / neighbourhood
//                 </label>
//                 <input
//                   type="text"
//                   value={area}
//                   onChange={(e) => setArea(e.target.value)}
//                   placeholder="e.g. Gulberg III"
//                   className="w-full bg-[#F5F1E8] border border-[#E5DEC9] rounded-xl px-4 py-3 text-xs text-[#1D3B2A] placeholder:text-[#8A948D] focus:outline-none focus:border-[#23533A]"
//                 />
//               </div>

//               <div>
//                 <label className="block text-xs font-semibold text-[#1D3B2A] mb-2">
//                   City <span className="text-[#C88A36]">*</span>
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={city}
//                   onChange={(e) => setCity(e.target.value)}
//                   className="w-full bg-[#F5F1E8] border border-[#E5DEC9] rounded-xl px-4 py-3 text-xs text-[#1D3B2A] focus:outline-none focus:border-[#23533A]"
//                 />
//               </div>
//             </div>

//             <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
//               <div>
//                 <label className="block text-xs font-semibold text-[#1D3B2A] mb-2">
//                   Province <span className="text-[#C88A36]">*</span>
//                 </label>
//                 <select
//                   value={province}
//                   onChange={(e) => setProvince(e.target.value)}
//                   className="w-full bg-[#F5F1E8] border border-[#E5DEC9] rounded-xl px-4 py-3 text-xs text-[#1D3B2A] focus:outline-none focus:border-[#23533A]"
//                 >
//                   <option>Punjab</option>
//                   <option>Sindh</option>
//                   <option>Khyber Pakhtunkhwa</option>
//                   <option>Balochistan</option>
//                   <option>Islamabad Capital Territory</option>
//                 </select>
//               </div>

//               <div>
//                 <label className="block text-xs font-semibold text-[#1D3B2A] mb-2">
//                   Postal code
//                 </label>
//                 <input
//                   type="text"
//                   value={postalCode}
//                   onChange={(e) => setPostalCode(e.target.value)}
//                   className="w-full bg-[#F5F1E8] border border-[#E5DEC9] rounded-xl px-4 py-3 text-xs text-[#1D3B2A] focus:outline-none focus:border-[#23533A]"
//                 />
//               </div>
//             </div>

//             <div>
//               <label className="block text-xs font-semibold text-[#1D3B2A] mb-2">
//                 Contact number <span className="text-[#C88A36]">*</span>
//               </label>
//               <input
//                 type="tel"
//                 required
//                 value={phone}
//                 onChange={(e) => setPhone(e.target.value)}
//                 placeholder="03XX XXXXXXX"
//                 className="w-full bg-[#F5F1E8] border border-[#E5DEC9] rounded-xl px-4 py-3 text-xs text-[#1D3B2A] placeholder:text-[#8A948D] focus:outline-none focus:border-[#23533A]"
//               />
//             </div>

//             <div className="bg-[#EFE6D8] rounded-xl px-4 py-3 flex items-center gap-2.5 text-[11px] text-[#5C665E]">
//               <ShieldCheck className="w-4 h-4 text-[#23533A] shrink-0" />
//               <span>
//                 Your address and phone number are used only to coordinate this pickup and
//                 are never shown in public donation lists.
//               </span>
//             </div>

//             <div className="flex items-center justify-between pt-4 border-t border-[#EFEAE0]">
//               <button
//                 type="button"
//                 onClick={() => setStep(1)}
//                 className="px-5 py-2.5 rounded-full border border-[#E5DEC9] text-xs font-semibold text-[#6A756E] hover:bg-[#F5F1E8] cursor-pointer"
//               >
//                 Back
//               </button>
//               <button
//                 type="submit"
//                 className="inline-flex items-center gap-2 bg-[#23533A] hover:bg-[#1B422E] text-white text-xs font-semibold px-6 py-3 rounded-full transition-colors cursor-pointer"
//               >
//                 Continue <ArrowRight className="w-3.5 h-3.5" />
//               </button>
//             </div>
//           </form>
//         )}

//         {step === 3 && (
//           <div className="space-y-6">
//             <div>
//               <div className="text-[10px] font-bold tracking-[0.18em] text-[#C88A36] uppercase">
//                 REVIEW &amp; CONFIRM
//               </div>
//               <h2 className="text-xl font-extrabold text-[#1D3B2A] mt-1">
//                 Ready to arrange your pickup?
//               </h2>
//             </div>

//             <div className="bg-[#FAF7F0] border border-[#EAE4D7] rounded-2xl p-5 space-y-3 text-xs">
//               <div className="flex justify-between">
//                 <span className="text-[#6A756E]">Item / Bundle:</span>
//                 <span className="font-bold text-[#1D3B2A]">
//                   {title} ({quantity} items)
//                 </span>
//               </div>
//               <div className="flex justify-between">
//                 <span className="text-[#6A756E]">Category &amp; Condition:</span>
//                 <span className="font-semibold text-[#1D3B2A]">
//                   {category} · {condition}
//                 </span>
//               </div>
//               <div className="flex justify-between">
//                 <span className="text-[#6A756E]">Pickup Slot:</span>
//                 <span className="font-semibold text-[#1D3B2A]">
//                   {pickupDate} · {timeWindow}
//                 </span>
//               </div>
//               <div className="flex justify-between">
//                 <span className="text-[#6A756E]">Location:</span>
//                 <span className="font-semibold text-[#1D3B2A]">
//                   {address}, {area ? `${area}, ` : ""}
//                   {city}
//                 </span>
//               </div>
//             </div>

//             <div className="flex items-center justify-between pt-4 border-t border-[#EFEAE0]">
//               <button
//                 type="button"
//                 onClick={() => setStep(2)}
//                 disabled={submitting}
//                 className="px-5 py-2.5 rounded-full border border-[#E5DEC9] text-xs font-semibold text-[#6A756E] hover:bg-[#F5F1E8] cursor-pointer disabled:opacity-50"
//               >
//                 Back
//               </button>
//               <button
//                 type="button"
//                 onClick={handleSubmit}
//                 disabled={submitting}
//                 className="inline-flex items-center gap-2 bg-[#23533A] hover:bg-[#1B422E] text-white text-xs font-semibold px-6 py-3 rounded-full transition-colors cursor-pointer disabled:opacity-60"
//               >
//                 <CheckCircle2 className="w-4 h-4" />
//                 <span>{submitting ? "Saving..." : "Confirm donation"}</span>
//               </button>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  ImagePlus,
  X,
} from "lucide-react";
import { addDonation, DonationItem } from "@/lib/portalData";

export default function GiveAnItemPage() {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [submitting, setSubmitting] = useState(false);

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Household");
  const [condition, setCondition] = useState("Good");
  const [quantity, setQuantity] = useState(1);
  const [description, setDescription] = useState("");

  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string>("");

  const [pickupDate, setPickupDate] = useState("");
  const [timeWindow, setTimeWindow] = useState("10:00 AM - 12:00 PM");
  const [address, setAddress] = useState("");
  const [area, setArea] = useState("");
  const [city, setCity] = useState("Lahore");
  const [province, setProvince] = useState("Punjab");
  const [postalCode, setPostalCode] = useState("");
  const [phone, setPhone] = useState("");

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (photoPreview) {
      URL.revokeObjectURL(photoPreview);
    }
    setPhotoFile(file);
    setPhotoPreview(URL.createObjectURL(file));
  };

  const handleRemovePhoto = () => {
    if (photoPreview) {
      URL.revokeObjectURL(photoPreview);
    }
    setPhotoFile(null);
    setPhotoPreview("");
  };

  const handleSubmit = async () => {
    if (submitting) return;
    setSubmitting(true);

    try {
      const today = new Date().toISOString().split("T")[0];

      let imageUrl = "";
      if (photoFile) {
        const formData = new FormData();
        formData.append("file", photoFile);
        const uploadRes = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        });
        if (uploadRes.ok) {
          const data = await uploadRes.json();
          imageUrl = data.url || "";
        }
      }

      const newDonation: DonationItem = {
        id: "",
        title: title.trim() || "Household bundle",
        category,
        quantity: Number(quantity) || 1,
        condition,
        city: city.trim() || "Lahore",
        area: area.trim(),
        address: address.trim(),
        pickupDate: pickupDate || today,
        timeWindow,
        status: "Scheduled",
        description: description.trim(),
        imageUrl,
        timeline: [
          {
            title: "Request submitted",
            subtitle: "Your donation details reached our team.",
            date: today,
            state: "completed",
          },
          {
            title: "Pickup arranged",
            subtitle: "A convenient collection window is confirmed.",
            date: pickupDate || today,
            state: "current",
          },
          {
            title: "Collected from your home",
            subtitle: "Our courier has picked up your donation safely.",
            state: "upcoming",
          },
          {
            title: "Received at our centre",
            subtitle: "The team checks, sorts and prepares items.",
            state: "upcoming",
          },
          {
            title: "Distributed with dignity",
            subtitle: "Your items reached a family or community partner.",
            state: "upcoming",
          },
        ],
      };

      const saved = await addDonation(newDonation);
      router.push(`/dashboard/donations/${saved.id}`);
    } catch (error) {
      console.error("Failed to create donation:", error);
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <p className="font-urdu text-base text-[#C88A36] font-semibold" dir="rtl">
          نیکی کا آغاز
        </p>
        <h1 className="text-3xl font-extrabold text-[#1D3B2A] mt-1">
          Give an item
        </h1>
        <div className="flex items-center justify-between text-xs text-[#6A756E] mt-1">
          <span>A few thoughtful details help us carry it well.</span>
          <span className="font-semibold text-[#5C665E]">Step {step} of 3</span>
        </div>

        <div className="grid grid-cols-3 gap-2.5 mt-4">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`h-1.5 rounded-full transition-colors ${
                s <= step ? "bg-[#C88A36]" : "bg-[#E6DFD1]"
              }`}
            />
          ))}
        </div>
      </div>

      <div className="bg-white border border-[#EAE4D7] rounded-3xl p-7 md:p-9 shadow-2xs">
        {step === 1 && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setStep(2);
            }}
            className="space-y-5"
          >
            <div>
              <div className="text-[10px] font-bold tracking-[0.18em] text-[#C88A36] uppercase">
                ABOUT THE ITEM
              </div>
              <h2 className="text-xl font-extrabold text-[#1D3B2A] mt-1">
                What are you passing on?
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-semibold text-[#1D3B2A] mb-2">
                  Item or bundle name <span className="text-[#C88A36]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. winter shawls, kitchen utensils"
                  className="w-full bg-[#F5F1E8] border border-[#E5DEC9] rounded-xl px-4 py-3 text-xs text-[#1D3B2A] placeholder:text-[#8A948D] focus:outline-none focus:border-[#23533A]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1D3B2A] mb-2">
                  Category <span className="text-[#C88A36]">*</span>
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-[#F5F1E8] border border-[#E5DEC9] rounded-xl px-4 py-3 text-xs text-[#1D3B2A] focus:outline-none focus:border-[#23533A]"
                >
                  <option>Household</option>
                  <option>Clothes</option>
                  <option>Books</option>
                  <option>Bedding</option>
                  <option>School Supplies</option>
                  <option>Electronics</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-semibold text-[#1D3B2A] mb-2">
                  Condition <span className="text-[#C88A36]">*</span>
                </label>
                <select
                  value={condition}
                  onChange={(e) => setCondition(e.target.value)}
                  className="w-full bg-[#F5F1E8] border border-[#E5DEC9] rounded-xl px-4 py-3 text-xs text-[#1D3B2A] focus:outline-none focus:border-[#23533A]"
                >
                  <option>Good</option>
                  <option>Like New</option>
                  <option>Gently Used</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1D3B2A] mb-2">
                  Quantity <span className="text-[#C88A36]">*</span>
                </label>
                <input
                  type="number"
                  min={1}
                  required
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                  className="w-full bg-[#F5F1E8] border border-[#E5DEC9] rounded-xl px-4 py-3 text-xs text-[#1D3B2A] focus:outline-none focus:border-[#23533A]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1D3B2A] mb-2">
                Tell us about it <span className="text-[#C88A36]">*</span>
              </label>
              <textarea
                rows={4}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="What should our team know? Please be specific about size, cleanliness or any wear."
                className="w-full bg-[#F5F1E8] border border-[#E5DEC9] rounded-xl px-4 py-3 text-xs text-[#1D3B2A] placeholder:text-[#8A948D] focus:outline-none focus:border-[#23533A]"
              />
            </div>

            {/* Optional Photo Upload */}
            <div>
              <label className="block text-xs font-semibold text-[#1D3B2A] mb-2">
                Item photo{" "}
                <span className="text-[#8A948D] font-normal">(optional)</span>
              </label>

              {photoPreview ? (
                <div className="relative rounded-2xl overflow-hidden border border-[#E5DEC9] bg-[#FAF7F0]">
                  <img
                    src={photoPreview}
                    alt="Selected item preview"
                    className="w-full max-h-60 object-cover"
                  />
                  <button
                    type="button"
                    onClick={handleRemovePhoto}
                    className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-[#1D3B2A] flex items-center justify-center shadow-sm cursor-pointer"
                    aria-label="Remove photo"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <label className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-[#D5CCB8] bg-[#F5F1E8] hover:bg-[#EFEAE0] px-4 py-7 cursor-pointer transition-colors">
                  <ImagePlus className="w-6 h-6 text-[#23533A]" />
                  <span className="text-xs font-semibold text-[#1D3B2A]">
                    Click to attach a photo
                  </span>
                  <span className="text-[11px] text-[#8A948D]">
                    JPG, PNG, or WebP
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoChange}
                    className="hidden"
                  />
                </label>
              )}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-[#EFEAE0]">
              <button
                type="button"
                onClick={() => router.push("/dashboard")}
                className="px-5 py-2.5 rounded-full border border-[#E5DEC9] text-xs font-semibold text-[#6A756E] hover:bg-[#F5F1E8] cursor-pointer"
              >
                Back
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-2 bg-[#23533A] hover:bg-[#1B422E] text-white text-xs font-semibold px-6 py-3 rounded-full transition-colors cursor-pointer"
              >
                Continue <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </form>
        )}

        {step === 2 && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setStep(3);
            }}
            className="space-y-5"
          >
            <div>
              <div className="text-[10px] font-bold tracking-[0.18em] text-[#C88A36] uppercase">
                PICKUP DETAILS
              </div>
              <h2 className="text-xl font-extrabold text-[#1D3B2A] mt-1">
                Where should we collect it?
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-semibold text-[#1D3B2A] mb-2">
                  Preferred pickup date <span className="text-[#C88A36]">*</span>
                </label>
                <input
                  type="date"
                  required
                  value={pickupDate}
                  onChange={(e) => setPickupDate(e.target.value)}
                  className="w-full bg-[#F5F1E8] border border-[#E5DEC9] rounded-xl px-4 py-3 text-xs text-[#1D3B2A] focus:outline-none focus:border-[#23533A]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1D3B2A] mb-2">
                  Preferred time <span className="text-[#C88A36]">*</span>
                </label>
                <select
                  value={timeWindow}
                  onChange={(e) => setTimeWindow(e.target.value)}
                  className="w-full bg-[#F5F1E8] border border-[#E5DEC9] rounded-xl px-4 py-3 text-xs text-[#1D3B2A] focus:outline-none focus:border-[#23533A]"
                >
                  <option>10:00 AM - 12:00 PM</option>
                  <option>12:00 PM - 02:00 PM</option>
                  <option>02:00 PM - 04:00 PM</option>
                  <option>04:00 PM - 06:00 PM</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1D3B2A] mb-2">
                Address <span className="text-[#C88A36]">*</span>
              </label>
              <input
                type="text"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="House / flat, street and nearby landmark"
                className="w-full bg-[#F5F1E8] border border-[#E5DEC9] rounded-xl px-4 py-3 text-xs text-[#1D3B2A] placeholder:text-[#8A948D] focus:outline-none focus:border-[#23533A]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-semibold text-[#1D3B2A] mb-2">
                  Area / neighbourhood
                </label>
                <input
                  type="text"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  placeholder="e.g. Gulberg III"
                  className="w-full bg-[#F5F1E8] border border-[#E5DEC9] rounded-xl px-4 py-3 text-xs text-[#1D3B2A] placeholder:text-[#8A948D] focus:outline-none focus:border-[#23533A]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1D3B2A] mb-2">
                  City <span className="text-[#C88A36]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full bg-[#F5F1E8] border border-[#E5DEC9] rounded-xl px-4 py-3 text-xs text-[#1D3B2A] focus:outline-none focus:border-[#23533A]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-semibold text-[#1D3B2A] mb-2">
                  Province <span className="text-[#C88A36]">*</span>
                </label>
                <select
                  value={province}
                  onChange={(e) => setProvince(e.target.value)}
                  className="w-full bg-[#F5F1E8] border border-[#E5DEC9] rounded-xl px-4 py-3 text-xs text-[#1D3B2A] focus:outline-none focus:border-[#23533A]"
                >
                  <option>Punjab</option>
                  <option>Sindh</option>
                  <option>Khyber Pakhtunkhwa</option>
                  <option>Balochistan</option>
                  <option>Islamabad Capital Territory</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1D3B2A] mb-2">
                  Postal code
                </label>
                <input
                  type="text"
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  className="w-full bg-[#F5F1E8] border border-[#E5DEC9] rounded-xl px-4 py-3 text-xs text-[#1D3B2A] focus:outline-none focus:border-[#23533A]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1D3B2A] mb-2">
                Contact number <span className="text-[#C88A36]">*</span>
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="03XX XXXXXXX"
                className="w-full bg-[#F5F1E8] border border-[#E5DEC9] rounded-xl px-4 py-3 text-xs text-[#1D3B2A] placeholder:text-[#8A948D] focus:outline-none focus:border-[#23533A]"
              />
            </div>

            <div className="bg-[#EFE6D8] rounded-xl px-4 py-3 flex items-center gap-2.5 text-[11px] text-[#5C665E]">
              <ShieldCheck className="w-4 h-4 text-[#23533A] shrink-0" />
              <span>
                Your address and phone number are used only to coordinate this pickup and
                are never shown in public donation lists.
              </span>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-[#EFEAE0]">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="px-5 py-2.5 rounded-full border border-[#E5DEC9] text-xs font-semibold text-[#6A756E] hover:bg-[#F5F1E8] cursor-pointer"
              >
                Back
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-2 bg-[#23533A] hover:bg-[#1B422E] text-white text-xs font-semibold px-6 py-3 rounded-full transition-colors cursor-pointer"
              >
                Continue <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </form>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <div>
              <div className="text-[10px] font-bold tracking-[0.18em] text-[#C88A36] uppercase">
                REVIEW &amp; CONFIRM
              </div>
              <h2 className="text-xl font-extrabold text-[#1D3B2A] mt-1">
                Ready to arrange your pickup?
              </h2>
            </div>

            {photoPreview && (
              <div className="rounded-2xl overflow-hidden border border-[#EAE4D7] bg-[#FAF7F0]">
                <img
                  src={photoPreview}
                  alt={title || "Donation item preview"}
                  className="w-full max-h-56 object-cover"
                />
              </div>
            )}

            <div className="bg-[#FAF7F0] border border-[#EAE4D7] rounded-2xl p-5 space-y-3 text-xs">
              <div className="flex justify-between">
                <span className="text-[#6A756E]">Item / Bundle:</span>
                <span className="font-bold text-[#1D3B2A]">
                  {title} ({quantity} items)
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6A756E]">Category &amp; Condition:</span>
                <span className="font-semibold text-[#1D3B2A]">
                  {category} · {condition}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6A756E]">Pickup Slot:</span>
                <span className="font-semibold text-[#1D3B2A]">
                  {pickupDate} · {timeWindow}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6A756E]">Location:</span>
                <span className="font-semibold text-[#1D3B2A]">
                  {address}, {area ? `${area}, ` : ""}
                  {city}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-[#EFEAE0]">
              <button
                type="button"
                onClick={() => setStep(2)}
                disabled={submitting}
                className="px-5 py-2.5 rounded-full border border-[#E5DEC9] text-xs font-semibold text-[#6A756E] hover:bg-[#F5F1E8] cursor-pointer disabled:opacity-50"
              >
                Back
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                disabled={submitting}
                className="inline-flex items-center gap-2 bg-[#23533A] hover:bg-[#1B422E] text-white text-xs font-semibold px-6 py-3 rounded-full transition-colors cursor-pointer disabled:opacity-60"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{submitting ? "Saving..." : "Confirm donation"}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}