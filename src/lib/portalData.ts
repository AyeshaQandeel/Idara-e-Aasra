// export type DonationStatus = "Scheduled" | "Collected" | "Distributed";

// export interface TimelineStep {
//   title: string;
//   subtitle: string;
//   date?: string;
//   state: "completed" | "current" | "upcoming";
// }

// export interface DonationItem {
//   id: string;
//   donorEmail?: string;
//   title: string;
//   category: string;
//   quantity: number;
//   condition: string;
//   city: string;
//   area?: string;
//   address?: string;
//   pickupDate: string;
//   timeWindow: string;
//   status: DonationStatus;
//   description?: string;
//   imageUrl?: string;
//   timeline: TimelineStep[];
// }

// export interface DonorProfile {
//   name: string;
//   email: string;
//   phone: string;
//   city: string;
//   language: string;
//   memberSince: string;
// }

// export const DEFAULT_PROFILE: DonorProfile = {
//   name: "Ayesha Khan",
//   email: "ayesha@example.com",
//   phone: "0300 1234567",
//   city: "Lahore",
//   language: "English + اردو",
//   memberSince: "November 2024",
// };

// export const INITIAL_DONATIONS: DonationItem[] = [
//   {
//     id: "IA-2026-000124",
//     title: "Winter clothes & blankets",
//     category: "Clothes",
//     quantity: 12,
//     condition: "Good",
//     city: "Lahore",
//     area: "Gulberg III",
//     pickupDate: "2026-08-12",
//     timeWindow: "10:00 AM - 12:00 PM",
//     status: "Collected",
//     description: "Clean warm shawls, sweaters, and two heavy winter blankets.",
//     timeline: [
//       {
//         title: "Request submitted",
//         subtitle: "Your donation details reached our team.",
//         date: "2026-08-10",
//         state: "completed",
//       },
//       {
//         title: "Pickup arranged",
//         subtitle: "A convenient collection window is confirmed.",
//         date: "2026-08-12",
//         state: "completed",
//       },
//       {
//         title: "Collected from your home",
//         subtitle: "Our courier has picked up your donation safely.",
//         date: "2026-08-12",
//         state: "completed",
//       },
//       {
//         title: "Received at our centre",
//         subtitle: "The team checks, sorts and prepares items.",
//         state: "current",
//       },
//       {
//         title: "Distributed with dignity",
//         subtitle: "Your items reached a family or community partner.",
//         state: "upcoming",
//       },
//     ],
//   },
//   {
//     id: "IA-2026-000117",
//     title: "School books",
//     category: "Books",
//     quantity: 18,
//     condition: "Like New",
//     city: "Islamabad",
//     area: "F-8/2",
//     pickupDate: "2026-07-21",
//     timeWindow: "02:00 PM - 04:00 PM",
//     status: "Distributed",
//     description: "Primary & middle school textbooks and storybooks in neat condition.",
//     timeline: [
//       {
//         title: "Request submitted",
//         subtitle: "Your donation details reached our team.",
//         date: "2026-07-19",
//         state: "completed",
//       },
//       {
//         title: "Pickup arranged",
//         subtitle: "A convenient collection window is confirmed.",
//         date: "2026-07-21",
//         state: "completed",
//       },
//       {
//         title: "Collected from your home",
//         subtitle: "Our courier has picked up your donation safely.",
//         date: "2026-07-21",
//         state: "completed",
//       },
//       {
//         title: "Received at our centre",
//         subtitle: "The team checks, sorts and prepares items.",
//         date: "2026-07-22",
//         state: "completed",
//       },
//       {
//         title: "Distributed with dignity",
//         subtitle: "Your items reached a family or community partner.",
//         date: "2026-07-25",
//         state: "completed",
//       },
//     ],
//   },
// ];

// function getCurrentUserEmail(): string {
//   if (typeof window === "undefined") return "";
//   try {
//     const raw = localStorage.getItem("aasra_user");
//     return raw ? (JSON.parse(raw).email || "").trim().toLowerCase() : "";
//   } catch {
//     return "";
//   }
// }

// // --- SQLite API Helpers ---

// export async function getDonations(): Promise<DonationItem[]> {
//   try {
//     const email = getCurrentUserEmail();
//     const url = email
//       ? `/api/donations?email=${encodeURIComponent(email)}`
//       : "/api/donations";
//     const res = await fetch(url, { cache: "no-store" });
//     if (!res.ok) return [];
//     return res.json();
//   } catch {
//     return [];
//   }
// }

// export async function getDonationById(
//   id: string
// ): Promise<DonationItem | null> {
//   try {
//     const res = await fetch(`/api/donations/${encodeURIComponent(id)}`, {
//       cache: "no-store",
//     });
//     if (!res.ok) return null;
//     return res.json();
//   } catch {
//     return null;
//   }
// }

// export async function addDonation(item: DonationItem): Promise<DonationItem> {
//   const donorEmail = item.donorEmail || getCurrentUserEmail();
//   const res = await fetch("/api/donations", {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify({ ...item, donorEmail }),
//   });
//   if (!res.ok) {
//     throw new Error("Failed to save donation");
//   }
//   return res.json();
// }

// export async function deleteDonation(id: string): Promise<DonationItem[]> {
//   await fetch(`/api/donations/${encodeURIComponent(id)}`, {
//     method: "DELETE",
//   });
//   return getDonations();
// }

// export async function seedSampleDonations(): Promise<DonationItem[]> {
//   const donorEmail = getCurrentUserEmail();
//   for (const sample of INITIAL_DONATIONS) {
//     await addDonation({ ...sample, donorEmail });
//   }
//   return getDonations();
// }

// export async function getProfile(): Promise<DonorProfile> {
//   try {
//     const res = await fetch("/api/profile", { cache: "no-store" });
//     if (!res.ok) return DEFAULT_PROFILE;
//     return res.json();
//   } catch {
//     return DEFAULT_PROFILE;
//   }
// }

// export async function saveProfile(
//   profile: DonorProfile
// ): Promise<DonorProfile> {
//   const res = await fetch("/api/profile", {
//     method: "PUT",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify(profile),
//   });
//   if (!res.ok) {
//     throw new Error("Failed to save profile");
//   }
//   return res.json();
// }
export type DonationStatus = "Scheduled" | "Collected" | "Distributed";

export interface TimelineStep {
  title: string;
  subtitle: string;
  date?: string;
  state: "completed" | "current" | "upcoming";
}

export interface DonationItem {
  id: string;
  donorEmail?: string;
  title: string;
  category: string;
  quantity: number;
  condition: string;
  city: string;
  area?: string;
  address?: string;
  pickupDate: string;
  timeWindow: string;
  status: DonationStatus;
  description?: string;
  imageUrl?: string;
  timeline: TimelineStep[];
}

export interface DonorProfile {
  name: string;
  email: string;
  phone: string;
  city: string;
  language: string;
  memberSince: string;
}

export const DEFAULT_PROFILE: DonorProfile = {
  name: "Ayesha Khan",
  email: "ayesha@example.com",
  phone: "0300 1234567",
  city: "Lahore",
  language: "English + اردو",
  memberSince: "November 2024",
};

export const INITIAL_DONATIONS: DonationItem[] = [
  {
    id: "IA-2026-000124",
    title: "Winter clothes & blankets",
    category: "Clothes",
    quantity: 12,
    condition: "Good",
    city: "Lahore",
    area: "Gulberg III",
    pickupDate: "2026-08-12",
    timeWindow: "10:00 AM - 12:00 PM",
    status: "Collected",
    description: "Clean warm shawls, sweaters, and two heavy winter blankets.",
    imageUrl: "",
    timeline: [
      {
        title: "Request submitted",
        subtitle: "Your donation details reached our team.",
        date: "2026-08-10",
        state: "completed",
      },
      {
        title: "Pickup arranged",
        subtitle: "A convenient collection window is confirmed.",
        date: "2026-08-12",
        state: "completed",
      },
      {
        title: "Collected from your home",
        subtitle: "Our courier has picked up your donation safely.",
        date: "2026-08-12",
        state: "completed",
      },
      {
        title: "Received at our centre",
        subtitle: "The team checks, sorts and prepares items.",
        state: "current",
      },
      {
        title: "Distributed with dignity",
        subtitle: "Your items reached a family or community partner.",
        state: "upcoming",
      },
    ],
  },
  {
    id: "IA-2026-000117",
    title: "School books",
    category: "Books",
    quantity: 18,
    condition: "Like New",
    city: "Islamabad",
    area: "F-8/2",
    pickupDate: "2026-07-21",
    timeWindow: "02:00 PM - 04:00 PM",
    status: "Distributed",
    description: "Primary & middle school textbooks and storybooks in neat condition.",
    imageUrl: "",
    timeline: [
      {
        title: "Request submitted",
        subtitle: "Your donation details reached our team.",
        date: "2026-07-19",
        state: "completed",
      },
      {
        title: "Pickup arranged",
        subtitle: "A convenient collection window is confirmed.",
        date: "2026-07-21",
        state: "completed",
      },
      {
        title: "Collected from your home",
        subtitle: "Our courier has picked up your donation safely.",
        date: "2026-07-21",
        state: "completed",
      },
      {
        title: "Received at our centre",
        subtitle: "The team checks, sorts and prepares items.",
        date: "2026-07-22",
        state: "completed",
      },
      {
        title: "Distributed with dignity",
        subtitle: "Your items reached a family or community partner.",
        date: "2026-07-25",
        state: "completed",
      },
    ],
  },
];

function getCurrentUserEmail(): string {
  if (typeof window === "undefined") return "";
  try {
    const raw = localStorage.getItem("aasra_user");
    return raw ? (JSON.parse(raw).email || "").trim().toLowerCase() : "";
  } catch {
    return "";
  }
}

// --- SQLite API Helpers ---

export async function getDonations(): Promise<DonationItem[]> {
  try {
    const email = getCurrentUserEmail();
    const url = email
      ? `/api/donations?email=${encodeURIComponent(email)}`
      : "/api/donations";
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}

export async function getDonationById(
  id: string
): Promise<DonationItem | null> {
  try {
    const res = await fetch(`/api/donations/${encodeURIComponent(id)}`, {
      cache: "no-store",
    });
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}

export async function addDonation(item: DonationItem): Promise<DonationItem> {
  const donorEmail = item.donorEmail || getCurrentUserEmail();
  const res = await fetch("/api/donations", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ...item,
      donorEmail,
      imageUrl: item.imageUrl || "",
    }),
  });
  if (!res.ok) {
    throw new Error("Failed to save donation");
  }
  return res.json();
}

export async function deleteDonation(id: string): Promise<DonationItem[]> {
  await fetch(`/api/donations/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
  return getDonations();
}

export async function seedSampleDonations(): Promise<DonationItem[]> {
  const donorEmail = getCurrentUserEmail();
  for (const sample of INITIAL_DONATIONS) {
    await addDonation({ ...sample, donorEmail });
  }
  return getDonations();
}

export async function getProfile(): Promise<DonorProfile> {
  try {
    const email = getCurrentUserEmail();
    const url = email
      ? `/api/profile?email=${encodeURIComponent(email)}`
      : "/api/profile";
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) return DEFAULT_PROFILE;
    return res.json();
  } catch {
    return DEFAULT_PROFILE;
  }
}

export async function saveProfile(
  profile: DonorProfile
): Promise<DonorProfile> {
  const email = (profile.email || getCurrentUserEmail()).trim().toLowerCase();
  const res = await fetch("/api/profile", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...profile, email }),
  });
  if (!res.ok) {
    throw new Error("Failed to save profile");
  }
  return res.json();
}