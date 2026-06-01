"use client";

import { useState, useEffect, useCallback } from "react";
import { Users, Search, Phone, Mail, MapPin, Droplets, RefreshCw, Heart } from "lucide-react";
import Link from "next/link";

const bloodTypes = ["", "A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

interface Donor {
  _id: string;
  name: string;
  bloodType: string;
  city: string;
  state: string;
  age: number;
  available: boolean;
  totalDonations: number;
  lastDonated?: string;
  phone: string;
  email: string;
  createdAt: string;
}

const bloodTypeColors: Record<string, string> = {
  "A+": "bg-red-100 text-red-700 border-red-200",
  "A-": "bg-red-100 text-red-700 border-red-200",
  "B+": "bg-orange-100 text-orange-700 border-orange-200",
  "B-": "bg-orange-100 text-orange-700 border-orange-200",
  "AB+": "bg-purple-100 text-purple-700 border-purple-200",
  "AB-": "bg-purple-100 text-purple-700 border-purple-200",
  "O+": "bg-blue-100 text-blue-700 border-blue-200",
  "O-": "bg-blue-100 text-blue-700 border-blue-200",
};

export default function DonorsPage() {
  const [donors, setDonors] = useState<Donor[]>([]);
  const [loading, setLoading] = useState(true);
  const [bloodType, setBloodType] = useState("");
  const [city, setCity] = useState("");
  const [search, setSearch] = useState("");

  const fetchDonors = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (bloodType) params.set("bloodType", bloodType);
      if (city) params.set("city", city);
      const res = await fetch(`/api/donations?${params}`);
      const data = await res.json();
      if (data.success) setDonors(data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [bloodType, city]);

  useEffect(() => {
    fetchDonors();
  }, [fetchDonors]);

  const filtered = donors.filter((d) =>
    search === "" || d.name.toLowerCase().includes(search.toLowerCase()) ||
    d.city.toLowerCase().includes(search.toLowerCase())
  );

  const daysSinceLastDonation = (lastDonated?: string) => {
    if (!lastDonated) return null;
    const days = Math.floor((Date.now() - new Date(lastDonated).getTime()) / (1000 * 60 * 60 * 24));
    return days;
  };

  const canDonateSoon = (lastDonated?: string) => {
    const days = daysSinceLastDonation(lastDonated);
    if (days === null) return true;
    return days >= 90;
  };

  return (
    <div className="min-h-screen py-10 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-crimson-100 rounded-xl flex items-center justify-center">
              <Users className="w-5 h-5 text-crimson-700" />
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-black text-[#1a0a0a]">
              Find Donors
            </h1>
          </div>
          <p className="text-[#1a0a0a]/60 text-lg ml-13">
            Browse registered blood donors and contact them directly.
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl border border-crimson-100 shadow-sm p-5 mb-8">
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name or city..."
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm text-[#1a0a0a] placeholder-gray-400 transition-all"
              />
            </div>

            <select
              value={bloodType}
              onChange={(e) => setBloodType(e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-[#1a0a0a] bg-white transition-all"
            >
              {bloodTypes.map((bt) => (
                <option key={bt} value={bt}>{bt === "" ? "All Blood Types" : bt}</option>
              ))}
            </select>

            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Filter by city..."
                onKeyDown={(e) => e.key === "Enter" && fetchDonors()}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm text-[#1a0a0a] placeholder-gray-400 transition-all"
              />
            </div>
          </div>

          <div className="flex items-center justify-between mt-4">
            <p className="text-sm text-[#1a0a0a]/50">
              {loading ? "Loading..." : `${filtered.length} donor${filtered.length !== 1 ? "s" : ""} found`}
            </p>
            <button
              onClick={fetchDonors}
              className="flex items-center gap-2 text-sm text-crimson-700 hover:text-crimson-800 font-medium transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              Refresh
            </button>
          </div>
        </div>

        {/* Blood type quick filters */}
        <div className="flex flex-wrap gap-2 mb-6">
          {["", ...bloodTypes.slice(1)].map((bt) => (
            <button
              key={bt}
              onClick={() => setBloodType(bt)}
              className={`px-4 py-2 rounded-full text-sm font-semibold border-2 transition-all ${
                bloodType === bt
                  ? "bg-crimson-700 text-white border-crimson-700"
                  : bt && bloodTypeColors[bt]
                  ? `${bloodTypeColors[bt]} border-current hover:opacity-80`
                  : "bg-white text-gray-600 border-gray-200 hover:border-gray-300"
              }`}
            >
              {bt === "" ? "All" : bt}
            </button>
          ))}
        </div>

        {/* Donors grid */}
        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl border border-crimson-100 p-6 animate-pulse">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-gray-200 rounded-full" />
                  <div className="space-y-2 flex-1">
                    <div className="h-4 bg-gray-200 rounded w-3/4" />
                    <div className="h-3 bg-gray-200 rounded w-1/2" />
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="h-3 bg-gray-200 rounded" />
                  <div className="h-3 bg-gray-200 rounded w-5/6" />
                </div>
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-16 h-16 bg-crimson-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-crimson-300" />
            </div>
            <h3 className="font-display text-xl font-bold text-[#1a0a0a] mb-2">No Donors Found</h3>
            <p className="text-[#1a0a0a]/50 mb-6">Try adjusting your filters or be the first to register!</p>
            <Link
              href="/donate"
              className="inline-flex items-center gap-2 bg-crimson-700 text-white font-semibold px-6 py-3 rounded-xl hover:bg-crimson-600 transition-colors"
            >
              <Heart className="w-4 h-4" /> Register as Donor
            </Link>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((donor) => {
              const eligible = canDonateSoon(donor.lastDonated);
              return (
                <div key={donor._id} className="card-hover bg-white rounded-2xl border border-crimson-100 shadow-sm p-6 flex flex-col">
                  {/* Top row */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      {/* Avatar */}
                      <div className="w-12 h-12 bg-gradient-to-br from-crimson-700 to-crimson-900 rounded-full flex items-center justify-center text-white font-display font-bold text-lg">
                        {donor.name[0].toUpperCase()}
                      </div>
                      <div>
                        <h3 className="font-display font-bold text-[#1a0a0a] text-lg leading-tight">{donor.name}</h3>
                        <p className="text-[#1a0a0a]/50 text-xs">{donor.age} years old</p>
                      </div>
                    </div>
                    <div className={`px-3 py-1 rounded-full border-2 font-display font-black text-lg ${bloodTypeColors[donor.bloodType] || "bg-gray-100 text-gray-600 border-gray-200"}`}>
                      {donor.bloodType}
                    </div>
                  </div>

                  {/* Location */}
                  <div className="flex items-center gap-2 text-[#1a0a0a]/60 text-sm mb-3">
                    <MapPin className="w-3.5 h-3.5 text-crimson-500 flex-shrink-0" />
                    <span>{donor.city}, {donor.state}</span>
                  </div>

                  {/* Stats */}
                  <div className="flex gap-3 mb-4">
                    <div className="flex-1 bg-crimson-50 rounded-xl p-3 text-center">
                      <div className="font-display font-black text-xl text-crimson-700">{donor.totalDonations}</div>
                      <div className="text-xs text-[#1a0a0a]/50">Donations</div>
                    </div>
                    <div className={`flex-1 rounded-xl p-3 text-center ${eligible ? "bg-green-50" : "bg-yellow-50"}`}>
                      <div className={`text-xs font-semibold ${eligible ? "text-green-700" : "text-yellow-700"}`}>
                        {eligible ? "✓ Available" : "⏳ Wait needed"}
                      </div>
                      <div className="text-xs text-[#1a0a0a]/50 mt-0.5">
                        {donor.lastDonated
                          ? `${daysSinceLastDonation(donor.lastDonated)}d ago`
                          : "Never donated"}
                      </div>
                    </div>
                  </div>

                  {/* Contact */}
                  <div className="mt-auto space-y-2">
                    <a
                      href={`tel:${donor.phone}`}
                      className="flex items-center gap-2 w-full bg-crimson-700 hover:bg-crimson-600 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors"
                    >
                      <Phone className="w-4 h-4" />
                      {donor.phone}
                    </a>
                    <a
                      href={`mailto:${donor.email}`}
                      className="flex items-center gap-2 w-full bg-crimson-50 hover:bg-crimson-100 text-crimson-700 text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                      Send Email
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* CTA */}
        {!loading && filtered.length > 0 && (
          <div className="mt-12 bg-[#1a0a0a] rounded-2xl p-8 text-center text-white">
            <Droplets className="w-10 h-10 text-crimson-400 mx-auto mb-3" />
            <h3 className="font-display text-2xl font-black mb-2">Want to be listed here?</h3>
            <p className="text-white/60 mb-5">Register as a donor and help save lives in your community.</p>
            <Link
              href="/donate"
              className="inline-flex items-center gap-2 bg-crimson-700 hover:bg-crimson-600 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
            >
              <Heart className="w-4 h-4" /> Register Now
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
