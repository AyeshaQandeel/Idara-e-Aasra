"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Plus,
  Package,
  Truck,
  Heart,
  Calendar,
  Clock,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import { getDonations, DonationItem } from "@/lib/portalData";

export default function DashboardOverviewPage() {
  const [donations, setDonations] = useState<DonationItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    getDonations().then((data) => {
      if (active) {
        setDonations(data);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const totalCount = donations.length;
  const collectedCount = donations.filter(
    (d) => d.status === "Collected" || d.status === "Distributed"
  ).length;
  const distributedCount = donations.filter(
    (d) => d.status === "Distributed"
  ).length;

  const activeDonation = donations[0];

  return (
    <div className="space-y-7">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="font-urdu text-base text-[#C88A36] font-semibold" dir="rtl">
        السلام علیکم
          </p>
          <h1 className="text-3xl font-extrabold text-[#1D3B2A] mt-1">
            Your giving, in one place.
          </h1>
          <p className="text-xs text-[#6A756E] mt-1">
            A clear view of the things you&apos;ve set in motion.
          </p>
        </div>

        <Link
          href="/dashboard/give"
          className="inline-flex items-center gap-2 bg-[#23533A] hover:bg-[#1B422E] text-white text-xs font-semibold px-5 py-3 rounded-full transition-colors self-start sm:self-auto shadow-xs"
        >
          <Plus className="w-4 h-4" />
          <span>Give an item</span>
        </Link>
      </div>

      {/* 3 Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-white border border-[#EAE4D7] rounded-2xl p-6 flex items-start justify-between">
          <div>
            <div className="text-[10px] font-bold tracking-[0.16em] text-[#8A948D] uppercase">
              ALL DONATIONS
            </div>
            <div className="text-3xl font-extrabold text-[#1D3B2A] mt-3">
              {loading ? "—" : totalCount}
            </div>
            <div className="text-[11px] text-[#6A756E] mt-1">
              items and bundles shared
            </div>
          </div>
          <div className="w-8 h-8 rounded-lg bg-[#FDF6EA] text-[#C88A36] flex items-center justify-center">
            <Package className="w-4 h-4" />
          </div>
        </div>

        <div className="bg-white border border-[#EAE4D7] rounded-2xl p-6 flex items-start justify-between">
          <div>
            <div className="text-[10px] font-bold tracking-[0.16em] text-[#8A948D] uppercase">
              COLLECTED
            </div>
            <div className="text-3xl font-extrabold text-[#1D3B2A] mt-3">
              {loading ? "—" : collectedCount}
            </div>
            <div className="text-[11px] text-[#6A756E] mt-1">
              safely received from you
            </div>
          </div>
          <div className="w-8 h-8 rounded-lg bg-[#FDF6EA] text-[#C88A36] flex items-center justify-center">
            <Truck className="w-4 h-4" />
          </div>
        </div>

        <div className="bg-white border border-[#EAE4D7] rounded-2xl p-6 flex items-start justify-between">
          <div>
            <div className="text-[10px] font-bold tracking-[0.16em] text-[#8A948D] uppercase">
              DISTRIBUTED
            </div>
            <div className="text-3xl font-extrabold text-[#1D3B2A] mt-3">
              {loading ? "—" : distributedCount}
            </div>
            <div className="text-[11px] text-[#6A756E] mt-1">
              reached a community
            </div>
          </div>
          <div className="w-8 h-8 rounded-lg bg-[#FDF6EA] text-[#C88A36] flex items-center justify-center">
            <Heart className="w-4 h-4" />
          </div>
        </div>
      </div>

      {/* Middle 2-Column Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Upcoming Pickup Card */}
        <div className="lg:col-span-7 bg-white border border-[#EAE4D7] rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between">
              <div>
                <div className="text-[10px] font-bold tracking-[0.16em] text-[#C88A36] uppercase">
                  NEXT IN THE JOURNEY
                </div>
                <h2 className="text-base font-bold text-[#1D3B2A] mt-1">
                  Your upcoming pickup
                </h2>
              </div>
              <div className="w-8 h-8 rounded-lg bg-[#FDF6EA] text-[#C88A36] flex items-center justify-center">
                <Calendar className="w-4 h-4" />
              </div>
            </div>

            {loading ? (
              <div className="bg-[#FBF9F4] rounded-xl p-5 mt-5 text-xs text-[#6A756E]">
                Loading your donations...
              </div>
            ) : activeDonation ? (
              <div className="bg-[#EFE6D8] rounded-xl p-5 mt-5 space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-bold text-[#1D3B2A]">
                      {activeDonation.title}
                    </h3>
                    <p className="text-[11px] text-[#5C665E] mt-0.5">
                      {activeDonation.city} · {activeDonation.quantity} items
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 bg-[#FDF6EA] text-[#B77924] text-[10px] font-bold px-2.5 py-1 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C88A36]" />
                    {activeDonation.status}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-[11px] text-[#5C665E] pt-1">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#23533A]" />
                    {activeDonation.pickupDate}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#23533A]" />
                    {activeDonation.timeWindow}
                  </span>
                </div>
              </div>
            ) : (
              <div className="bg-[#FBF9F4] border border-dashed border-[#DFD5C3] rounded-xl p-5 mt-5 text-xs text-[#6A756E]">
                No pickups scheduled yet. Click &ldquo;Give an item&rdquo; to schedule your first donation.
              </div>
            )}
          </div>

          {activeDonation && (
            <div className="pt-4">
              <Link
                href={`/dashboard/donations/${activeDonation.id}`}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#23533A] hover:underline"
              >
                View journey <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          )}
        </div>

        {/* Recent Donations Card */}
        <div className="lg:col-span-5 bg-white border border-[#EAE4D7] rounded-2xl p-6">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-[10px] font-bold tracking-[0.16em] text-[#8A948D] uppercase">
                A SMALL RECORD
              </div>
              <h2 className="text-base font-bold text-[#1D3B2A] mt-1">
                Recent donations
              </h2>
            </div>
            <Link
              href="/dashboard/donations"
              className="text-xs font-bold text-[#23533A] hover:underline"
            >
              See all
            </Link>
          </div>

          <div className="divide-y divide-[#EFEAE0] mt-4">
            {loading ? (
              <div className="py-6 text-xs text-[#6A756E]">Loading...</div>
            ) : donations.length === 0 ? (
              <div className="py-6 text-xs text-[#6A756E]">
                No donations recorded yet.
              </div>
            ) : (
              donations.slice(0, 3).map((item) => (
                <Link
                  key={item.id}
                  href={`/dashboard/donations/${item.id}`}
                  className="py-3.5 flex items-center justify-between gap-3 hover:bg-[#FAF8F3] -mx-2 px-2 rounded-lg transition-colors"
                >
                  <div>
                    <div className="text-xs font-bold text-[#1D3B2A]">
                      {item.title}
                    </div>
                    <div className="text-[11px] text-[#8A948D] mt-0.5">
                      {item.id} · {item.quantity} items
                    </div>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1.5 text-[10px] font-bold px-2.5 py-1 rounded-full shrink-0 ${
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
                </Link>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Bottom Safety Banner */}
      <div className="bg-[#F3EFE6] border border-[#E6DFD1] rounded-2xl px-5 py-4 flex items-center gap-3 text-xs text-[#5C665E]">
        <ShieldCheck className="w-4 h-4 text-[#23533A] shrink-0" />
        <p>
          <strong className="text-[#1D3B2A]">Safety first:</strong> Please only give items
          that are clean, usable and safe. We cannot accept unsafe, expired, illegal,
          heavily damaged or unusable items.
        </p>
      </div>
    </div>
  );
}