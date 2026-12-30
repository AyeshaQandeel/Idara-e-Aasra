export interface DonorProfile {
  full_name: string;
  email: string;
  phone: string;
  city: string;
  address: string;
}

export interface Donation {
  id: string;
  title: string;
  category: string;
  quantity: number;
  condition: string;
  city: string;
  pickup_date: string;
  status: string;
  image_path?: string;
  created_at: string;
}

const PROFILE_KEY = 'aasra_profile';
const DONATIONS_KEY = 'aasra_donations';

export const getProfile = (): DonorProfile | null => {
  if (typeof window === 'undefined') return null;
  const raw = localStorage.getItem(PROFILE_KEY);
  return raw ? JSON.parse(raw) : null;
};

export const saveProfile = (profile: DonorProfile) => {
  localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
};

export const getDonations = (): Donation[] => {
  if (typeof window === 'undefined') return [];
  const raw = localStorage.getItem(DONATIONS_KEY);
  return raw ? JSON.parse(raw) : [];
};

export const addDonation = (
  donation: Omit<Donation, 'id' | 'created_at' | 'status'>
) => {
  const list = getDonations();
  const newDonation: Donation = {
    ...donation,
    id: `IA-2026-${Math.floor(100000 + Math.random() * 900000)}`,
    status: 'Scheduled',
    created_at: new Date().toISOString(),
  };
  localStorage.setItem(DONATIONS_KEY, JSON.stringify([newDonation, ...list]));
  return newDonation;
};