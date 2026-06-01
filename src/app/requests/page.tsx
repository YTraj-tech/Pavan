"use client";

import { useState, useEffect, useCallback } from "react";
import { AlertCircle, Search, Phone, Mail, MapPin, RefreshCw, Clock, Hospital, Droplets } from "lucide-react";
import Link from "next/link";

const bloodTypes = ["", "A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

interface BloodRequest {
  _id: string;
  patientName: string;
  bloodType: string;
  units: number;
  hospital: string;
  city: string;
  state: string;
  contactName: string;
  phone: string;
  email: string;
  urgency: "normal" | "urgent" | "critical";
  status: "open" | "fulfilled" | "cancelled";
  reason: string;
  requiredBy: string;
  createdAt: string;
}

const urgencyConfig = {
  critical: {
    label: "🚨 Critical",
    bg: "bg-crimson-700",
    text: "text-white",
    badge: "bg-crimson-100 text-crimson-700 border-crimson-300",
    border: "border-l-crimson-600",
    glow: "shadow-crimson-200",
  },
  urgent: {
    label: "⚠️ Urgent",
    bg: "bg-orange-500",
    text: "text-white",
    badge: "bg-orange-100 text-orange-700 border-orange-300",
    border: "border-l-orange-500",
    glow: "shadow-orange-100",
  },
  normal: {
    label: "📋 Normal",
    bg: "bg-blue-500",
    text: "text-white",
    badge: "bg-blue-100 text-blue-700 border-blue-300",
    border: "border-l-blue-400",
    glow: "shadow-blue-100",
  },
};

const bloodTypeColors: Record<string, string> = {
  "A+": "bg-red-100 text-red-700",
  "A-": "bg-red-100 text-red-700",
  "B+": "bg-orange-100 text-orange-700",
  "B-": "bg-orange-100 text-orange-700",
  "AB+": "bg-purple-100 text-purple-700",
  "AB-": "bg-purple-100 text-purple-700",
  "O+": "bg-blue-100 text-blue-700",
  "O-": "bg-blue-100 text-blue-700",
};

function daysUntil(dateStr: string) {
  const diff = new Date(dateStr).getTime() - Date.now();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

function timeAgo(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const hours = Math.floor(diff / (1000 * 60 * 60));
  if (hours < 1) return "Just now";
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

export default function RequestsPage() {
  const [requests, setRequests] = useState<BloodRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [bloodType, setBloodType] = useState("");
  const [urgency, setUrgency] = useState("");
  const [city, setCity] = useState("");
  const [search, setSearch] = useState("");

  const fetchRequests = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (bloodType) params.set("bloodType", bloodType);
      if (urgency) params.set("urgency", urgency);
      if (city) params.set("city", city);
      const res = await fetch(`/api/requests?${params}`);
      const data = await res.json();
      if (data.success) setRequests(data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [bloodType, urgency, city]);

  useEffect(() => {
    fetchRequests();
  }, [fetchRequests]);

  const filtered = requests.filter((r) =>
    search === "" ||
    r.patientName.toLowerCase().includes(search.toLowerCase()) ||
    r.city.toLowerCase().includes(search.toLowerCase()) ||
    r.hospital.toLowerCase().includes(search.toLowerCase())
  );

  const criticalCount = filtered.filter((r) => r.urgency === "critical").length;

  return (
    <div className="min-h-screen py-10 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-[#1a0a0a] rounded-xl flex items-center justify-center">
              <AlertCircle className="w-5 h-5 text-crimson-400" />
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-black text-[#1a0a0a]">
              Active Requests
            </h1>
          </div>
          <p className="text-[#1a0a0a]/60 text-lg">
            People who urgently need blood. Contact them directly if you can help.
          </p>

          {/* Critical alert banner */}
          {criticalCount > 0 && (
            <div className="mt-4 flex items-center gap-3 bg-crimson-700 text-white px-5 py-3 rounded-xl urgency-critical">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <span className="font-semibold text-sm">
                {criticalCount} critical request{criticalCount > 1 ? "s" : ""} need immediate attention!
              </span>
            </div>
          )}
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl border border-crimson-100 shadow-sm p-5 mb-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text" value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search patient, hospital..."
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm text-[#1a0a0a] placeholder-gray-400 transition-all"
              />
            </div>

            <select
              value={bloodType} onChange={(e) => setBloodType(e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-[#1a0a0a] bg-white transition-all"
            >
              {bloodTypes.map((bt) => (
                <option key={bt} value={bt}>{bt === "" ? "All Blood Types" : bt}</option>
              ))}
            </select>

            <select
              value={urgency} onChange={(e) => setUrgency(e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-[#1a0a0a] bg-white transition-all"
            >
              <option value="">All Urgency Levels</option>
              <option value="critical">🚨 Critical</option>
              <option value="urgent">⚠️ Urgent</option>
              <option value="normal">📋 Normal</option>
            </select>

            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text" value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Filter by city..."
                onKeyDown={(e) => e.key === "Enter" && fetchRequests()}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm text-[#1a0a0a] placeholder-gray-400 transition-all"
              />
            </div>
          </div>

          <div className="flex items-center justify-between mt-4">
            <p className="text-sm text-[#1a0a0a]/50">
              {loading ? "Loading..." : `${filtered.length} open request${filtered.length !== 1 ? "s" : ""}`}
            </p>
            <button
              onClick={fetchRequests}
              className="flex items-center gap-2 text-sm text-crimson-700 hover:text-crimson-800 font-medium transition-colors"
            >
              <RefreshCw className="w-4 h-4" /> Refresh
            </button>
          </div>
        </div>

        {/* Quick blood type filters */}
        <div className="flex flex-wrap gap-2 mb-6">
          {["", ...bloodTypes.slice(1)].map((bt) => (
            <button
              key={bt}
              onClick={() => setBloodType(bt)}
              className={`px-4 py-2 rounded-full text-sm font-semibold border-2 transition-all ${
                bloodType === bt
                  ? "bg-crimson-700 text-white border-crimson-700"
                  : "bg-white text-gray-600 border-gray-200 hover:border-gray-300"
              }`}
            >
              {bt === "" ? "All Types" : bt}
            </button>
          ))}
        </div>

        {/* Requests list */}
        {loading ? (
          <div className="space-y-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl border border-crimson-100 p-6 animate-pulse">
                <div className="flex items-start justify-between mb-4">
                  <div className="space-y-2 flex-1">
                    <div className="h-5 bg-gray-200 rounded w-1/3" />
                    <div className="h-4 bg-gray-200 rounded w-1/2" />
                  </div>
                  <div className="w-20 h-8 bg-gray-200 rounded-full" />
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="h-12 bg-gray-100 rounded-xl" />
                  <div className="h-12 bg-gray-100 rounded-xl" />
                  <div className="h-12 bg-gray-100 rounded-xl" />
                </div>
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertCircle className="w-8 h-8 text-green-400" />
            </div>
            <h3 className="font-display text-xl font-bold text-[#1a0a0a] mb-2">No Open Requests</h3>
            <p className="text-[#1a0a0a]/50 mb-6">Great news! No blood requests match your filters right now.</p>
            <Link
              href="/request"
              className="inline-flex items-center gap-2 bg-[#1a0a0a] text-white font-semibold px-6 py-3 rounded-xl hover:bg-[#2d1010] transition-colors"
            >
              <AlertCircle className="w-4 h-4" /> Post a Request
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((req) => {
              const cfg = urgencyConfig[req.urgency];
              const daysLeft = daysUntil(req.requiredBy);
              const isOverdue = daysLeft < 0;

              return (
                <div
                  key={req._id}
                  className={`bg-white rounded-2xl border border-crimson-100 border-l-4 ${cfg.border} shadow-sm ${cfg.glow} shadow-lg card-hover overflow-hidden`}
                >
                  <div className="p-6">
                    {/* Header row */}
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                      <div>
                        <div className="flex items-center gap-3 mb-1">
                          <h3 className="font-display text-xl font-bold text-[#1a0a0a]">
                            {req.patientName}
                          </h3>
                          <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${cfg.badge}`}>
                            {cfg.label}
                          </span>
                        </div>
                        <p className="text-[#1a0a0a]/50 text-sm">{req.reason}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className={`px-4 py-2 rounded-xl font-display font-black text-2xl ${bloodTypeColors[req.bloodType] || "bg-gray-100 text-gray-700"}`}>
                          {req.bloodType}
                        </div>
                        <div className="bg-crimson-50 rounded-xl px-3 py-2 text-center">
                          <div className="font-display font-black text-xl text-crimson-700">{req.units}</div>
                          <div className="text-xs text-[#1a0a0a]/50">units</div>
                        </div>
                      </div>
                    </div>

                    {/* Info chips */}
                    <div className="flex flex-wrap gap-3 mb-4">
                      <div className="flex items-center gap-1.5 text-sm text-[#1a0a0a]/60">
                        <Hospital className="w-4 h-4 text-crimson-500" />
                        <span>{req.hospital}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-sm text-[#1a0a0a]/60">
                        <MapPin className="w-4 h-4 text-crimson-500" />
                        <span>{req.city}, {req.state}</span>
                      </div>
                      <div className={`flex items-center gap-1.5 text-sm font-medium ${isOverdue ? "text-crimson-700" : daysLeft <= 2 ? "text-orange-600" : "text-[#1a0a0a]/60"}`}>
                        <Clock className="w-4 h-4" />
                        <span>
                          {isOverdue
                            ? `Overdue by ${Math.abs(daysLeft)}d`
                            : daysLeft === 0
                            ? "Needed today!"
                            : `Needed in ${daysLeft} day${daysLeft !== 1 ? "s" : ""}`}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 text-sm text-[#1a0a0a]/40">
                        <span>Posted {timeAgo(req.createdAt)}</span>
                      </div>
                    </div>

                    {/* Contact */}
                    <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-gray-100">
                      <span className="text-sm text-[#1a0a0a]/60 font-medium">Contact: {req.contactName}</span>
                      <div className="flex gap-2 ml-auto">
                        <a
                          href={`tel:${req.phone}`}
                          className="flex items-center gap-2 bg-crimson-700 hover:bg-crimson-600 text-white text-sm font-semibold px-4 py-2 rounded-xl transition-colors"
                        >
                          <Phone className="w-3.5 h-3.5" />
                          {req.phone}
                        </a>
                        <a
                          href={`mailto:${req.email}`}
                          className="flex items-center gap-2 bg-crimson-50 hover:bg-crimson-100 text-crimson-700 text-sm font-semibold px-4 py-2 rounded-xl transition-colors"
                        >
                          <Mail className="w-3.5 h-3.5" />
                          Email
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Post request CTA */}
        {!loading && (
          <div className="mt-12 grid sm:grid-cols-2 gap-4">
            <div className="bg-crimson-50 rounded-2xl p-6">
              <Droplets className="w-8 h-8 text-crimson-600 mb-3" />
              <h3 className="font-display font-black text-lg text-[#1a0a0a] mb-1">Can you help?</h3>
              <p className="text-[#1a0a0a]/60 text-sm mb-4">Register as a donor and save lives in your city.</p>
              <Link href="/donate" className="inline-flex items-center gap-2 bg-crimson-700 text-white text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-crimson-600 transition-colors">
                Become a Donor
              </Link>
            </div>
            <div className="bg-[#1a0a0a] rounded-2xl p-6 text-white">
              <AlertCircle className="w-8 h-8 text-crimson-400 mb-3" />
              <h3 className="font-display font-black text-lg mb-1">Need blood?</h3>
              <p className="text-white/60 text-sm mb-4">Post your request and connect with donors near you.</p>
              <Link href="/request" className="inline-flex items-center gap-2 bg-crimson-700 text-white text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-crimson-600 transition-colors">
                Post a Request
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
