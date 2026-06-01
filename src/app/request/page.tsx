"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, CheckCircle2 } from "lucide-react";

const bloodTypes = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

const INDIAN_STATES = [
  "Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh",
  "Goa","Gujarat","Haryana","Himachal Pradesh","Jharkhand","Karnataka",
  "Kerala","Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram",
  "Nagaland","Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu",
  "Telangana","Tripura","Uttar Pradesh","Uttarakhand","West Bengal",
  "Delhi","Chandigarh","Puducherry",
];

interface FormData {
  patientName: string;
  bloodType: string;
  units: string;
  hospital: string;
  city: string;
  state: string;
  contactName: string;
  phone: string;
  email: string;
  urgency: string;
  reason: string;
  requiredBy: string;
}

export default function RequestPage() {
  const router = useRouter();
  const [form, setForm] = useState<FormData>({
    patientName: "", bloodType: "", units: "1", hospital: "",
    city: "", state: "", contactName: "", phone: "", email: "",
    urgency: "normal", reason: "", requiredBy: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const payload = { ...form, units: Number(form.units) };
      const res = await fetch("/api/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.error || "Submission failed");
      setSuccess(true);
      setTimeout(() => router.push("/requests"), 3000);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const urgencyColors: Record<string, string> = {
    normal: "border-blue-400 bg-blue-50 text-blue-700",
    urgent: "border-orange-400 bg-orange-50 text-orange-700",
    critical: "border-crimson-500 bg-crimson-50 text-crimson-700",
  };

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="font-display text-3xl font-black text-[#1a0a0a] mb-3">Request Posted!</h2>
          <p className="text-[#1a0a0a]/60 mb-4">
            Your blood request has been posted. Donors matching your blood type will be able to see and contact you.
          </p>
          <p className="text-sm text-[#1a0a0a]/40">Redirecting to active requests...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-[#1a0a0a] rounded-2xl flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-8 h-8 text-crimson-400" />
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-black text-[#1a0a0a] mb-3">
            Request Blood
          </h1>
          <p className="text-[#1a0a0a]/60 text-lg">Post a request and connect with donors near you.</p>
        </div>

        {/* Urgency selector */}
        <div className="mb-6">
          <p className="text-sm font-medium text-[#1a0a0a]/70 mb-3">Select Urgency Level</p>
          <div className="grid grid-cols-3 gap-3">
            {(["normal", "urgent", "critical"] as const).map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => setForm((p) => ({ ...p, urgency: level }))}
                className={`py-3 rounded-xl border-2 font-semibold text-sm capitalize transition-all ${
                  form.urgency === level
                    ? urgencyColors[level]
                    : "border-gray-200 bg-white text-gray-500 hover:border-gray-300"
                }`}
              >
                {level === "critical" && "🚨 "}
                {level === "urgent" && "⚠️ "}
                {level === "normal" && "📋 "}
                {level}
              </button>
            ))}
          </div>
        </div>

        {error && (
          <div className="flex items-center gap-3 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl mb-6">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <p className="text-sm">{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm border border-crimson-100 p-8 space-y-6">
          {/* Patient Info */}
          <div>
            <h2 className="font-display font-bold text-lg text-[#1a0a0a] mb-4 pb-2 border-b border-crimson-100">
              Patient Information
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-[#1a0a0a]/70 mb-1.5">Patient Name *</label>
                <input
                  type="text" name="patientName" value={form.patientName}
                  onChange={handleChange} required placeholder="Patient's full name"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-[#1a0a0a] placeholder-gray-400 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#1a0a0a]/70 mb-1.5">Blood Type Needed *</label>
                <select
                  name="bloodType" value={form.bloodType} onChange={handleChange} required
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-[#1a0a0a] transition-all bg-white"
                >
                  <option value="">Select blood type</option>
                  {bloodTypes.map((bt) => <option key={bt} value={bt}>{bt}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#1a0a0a]/70 mb-1.5">Units Required *</label>
                <input
                  type="number" name="units" value={form.units}
                  onChange={handleChange} required min={1} max={20}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-[#1a0a0a] transition-all"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-[#1a0a0a]/70 mb-1.5">Reason / Diagnosis *</label>
                <textarea
                  name="reason" value={form.reason}
                  onChange={handleChange} required rows={3}
                  placeholder="e.g. Surgery, accident, cancer treatment..."
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-[#1a0a0a] placeholder-gray-400 transition-all resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#1a0a0a]/70 mb-1.5">Required By *</label>
                <input
                  type="date" name="requiredBy" value={form.requiredBy}
                  onChange={handleChange} required
                  min={new Date().toISOString().split("T")[0]}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-[#1a0a0a] transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#1a0a0a]/70 mb-1.5">Hospital Name *</label>
                <input
                  type="text" name="hospital" value={form.hospital}
                  onChange={handleChange} required placeholder="e.g. Apollo Hospital"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-[#1a0a0a] placeholder-gray-400 transition-all"
                />
              </div>
            </div>
          </div>

          {/* Location & Contact */}
          <div>
            <h2 className="font-display font-bold text-lg text-[#1a0a0a] mb-4 pb-2 border-b border-crimson-100">
              Location & Contact
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-[#1a0a0a]/70 mb-1.5">City *</label>
                <input
                  type="text" name="city" value={form.city}
                  onChange={handleChange} required placeholder="Bengaluru"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-[#1a0a0a] placeholder-gray-400 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#1a0a0a]/70 mb-1.5">State *</label>
                <select
                  name="state" value={form.state} onChange={handleChange} required
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-[#1a0a0a] transition-all bg-white"
                >
                  <option value="">Select state</option>
                  {INDIAN_STATES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#1a0a0a]/70 mb-1.5">Contact Person *</label>
                <input
                  type="text" name="contactName" value={form.contactName}
                  onChange={handleChange} required placeholder="Your name"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-[#1a0a0a] placeholder-gray-400 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#1a0a0a]/70 mb-1.5">Phone *</label>
                <input
                  type="tel" name="phone" value={form.phone}
                  onChange={handleChange} required placeholder="+91 98765 43210"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-[#1a0a0a] placeholder-gray-400 transition-all"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-[#1a0a0a]/70 mb-1.5">Email *</label>
                <input
                  type="email" name="email" value={form.email}
                  onChange={handleChange} required placeholder="contact@example.com"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-[#1a0a0a] placeholder-gray-400 transition-all"
                />
              </div>
            </div>
          </div>

          <button
            type="submit" disabled={loading}
            className="w-full bg-[#1a0a0a] hover:bg-[#2d1010] disabled:opacity-50 text-white font-semibold py-4 rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg"
          >
            <AlertCircle className="w-5 h-5" />
            {loading ? "Posting Request..." : "Post Blood Request"}
          </button>
        </form>
      </div>
    </div>
  );
}
