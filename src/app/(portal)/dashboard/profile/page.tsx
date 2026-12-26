"use client";

import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import { getProfile, saveProfile, DonorProfile } from "@/lib/portalData";

export default function ProfilePage() {
  const [profile, setProfile] = useState<DonorProfile>({
    name: "",
    email: "",
    phone: "",
    city: "",
    language: "English + اردو",
    memberSince: new Date().getFullYear().toString(),
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    let active = true;

    let localName = "";
    let localEmail = "";
    try {
      const raw = localStorage.getItem("aasra_user");
      if (raw) {
        const parsed = JSON.parse(raw);
        localName = parsed?.name || "";
        localEmail = parsed?.email || "";
      }
    } catch {
      // ignore storage errors
    }

    getProfile().then((data) => {
      if (active) {
        setProfile({
          name: data?.name || localName || "",
          email: data?.email || localEmail || "",
          phone: data?.phone || "",
          city: data?.city || "",
          language: data?.language || "English + اردو",
          memberSince: data?.memberSince || new Date().getFullYear().toString(),
        });
        setLoading(false);
      }
    });

    return () => {
      active = false;
    };
  }, []);

  const initials = (profile.name || "D")
    .split(" ")
    .filter(Boolean)
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSaved(false);
    try {
      const updated = await saveProfile(profile);
      setProfile(updated);

      // Keep localStorage in sync with any edited name/email
      try {
        localStorage.setItem(
          "aasra_user",
          JSON.stringify({
            name: updated.name,
            email: updated.email,
            role: "donor",
          })
        );
      } catch {
        // ignore storage errors
      }

      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (error) {
      console.error("Failed to save profile:", error);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-white border border-[#EAE4D7] rounded-2xl p-8 text-xs text-[#6A756E]">
        Loading your profile...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold text-[#1D3B2A]">
          Profile &amp; settings
        </h1>
        <p className="text-xs text-[#6A756E] mt-1">
          Keep your contact details ready for smooth, respectful pickups.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white border border-[#EAE4D7] rounded-2xl p-7 sm:p-8 space-y-6"
      >
        {/* User Summary Header */}
        <div className="flex items-center gap-4 pb-6 border-b border-[#EFEAE0]">
          <div className="w-12 h-12 rounded-full bg-[#EFE6D8] border border-[#DFD5C3] text-[#23533A] text-sm font-bold flex items-center justify-center shrink-0">
            {initials}
          </div>
          <div>
            <div className="text-sm font-bold text-[#1D3B2A]">
              {profile.name || "Donor"}
            </div>
            <div className="text-xs text-[#6A756E] mt-0.5">
              {profile.email} · Donor since {profile.memberSince}
            </div>
          </div>
        </div>

        {/* Form Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-semibold text-[#1D3B2A] mb-2">
              Full name
            </label>
            <input
              type="text"
              required
              value={profile.name}
              onChange={(e) => setProfile({ ...profile, name: e.target.value })}
              placeholder="Enter your full name"
              className="w-full bg-[#F5F0E6] border border-transparent focus:border-[#23533A] rounded-full px-4 py-3 text-xs text-[#1D3B2A] placeholder:text-[#8A948D] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1D3B2A] mb-2">
              Phone number{" "}
              <span className="text-[#8A948D] font-normal">(optional)</span>
            </label>
            <input
              type="tel"
              value={profile.phone}
              onChange={(e) =>
                setProfile({ ...profile, phone: e.target.value })
              }
              placeholder="e.g. 03xx xxxxxxx"
              className="w-full bg-[#F5F0E6] border border-transparent focus:border-[#23533A] rounded-full px-4 py-3 text-xs text-[#1D3B2A] placeholder:text-[#8A948D] focus:outline-none"
            />
            <p className="text-[11px] text-[#8A948D] mt-1.5 pl-2">
              Used only to coordinate your donation pickup.
            </p>
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-[#1D3B2A] mb-2">
              City{" "}
              <span className="text-[#8A948D] font-normal">(optional)</span>
            </label>
            <input
              type="text"
              value={profile.city}
              onChange={(e) => setProfile({ ...profile, city: e.target.value })}
              placeholder="Enter your city"
              className="w-full bg-[#F5F0E6] border border-transparent focus:border-[#23533A] rounded-full px-4 py-3 text-xs text-[#1D3B2A] placeholder:text-[#8A948D] focus:outline-none"
            />
          </div>
        </div>

        {/* Save Button */}
        <div className="flex items-center gap-3 pt-2">
          <button
            type="submit"
            disabled={saving}
            className="bg-[#23533A] hover:bg-[#1B422E] text-white text-xs font-semibold px-6 py-3 rounded-full transition-colors cursor-pointer disabled:opacity-60"
          >
            {saving ? "Saving..." : "Save changes"}
          </button>

          {saved && (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#23533A]">
              <Check className="w-4 h-4" />
              Changes saved
            </span>
          )}
        </div>
      </form>
    </div>
  );
}