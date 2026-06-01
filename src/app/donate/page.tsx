"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Heart, CheckCircle2, AlertCircle } from "lucide-react";

const bloodTypes = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

const INDIAN_STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
  "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka",
  "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram",
  "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu",
  "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
  "Delhi", "Chandigarh", "Puducherry",
];

interface FormData {
  name: string;
  bloodType: string;
  phone: string;
  email: string;
  city: string;
  state: string;
  age: string;
  weight: string;
  lastDonated: string;
}

export default function DonatePage() {
  const router = useRouter();
  const [form, setForm] = useState<FormData>({
    name: "", bloodType: "", phone: "", email: "",
    city: "", state: "", age: "", weight: "", lastDonated: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const payload = {
        ...form,
        age: Number(form.age),
        weight: Number(form.weight),
        lastDonated: form.lastDonated || undefined,
      };

      const res = await fetch("/api/donate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || "Registration failed");
      }

      setSuccess(true);
      setTimeout(() => router.push("/donors"), 3000);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="font-display text-3xl font-black text-[#1a0a0a] mb-3">
            You're Registered!
          </h2>
          <p className="text-[#1a0a0a]/60 mb-6">
            Thank you for registering as a blood donor. Patients in need will be able to contact you directly.
          </p>
          <p className="text-sm text-[#1a0a0a]/40">Redirecting to donor list...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-crimson-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Heart className="w-8 h-8 text-crimson-700" />
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-black text-[#1a0a0a] mb-3">
            Become a Donor
          </h1>
          <p className="text-[#1a0a0a]/60 text-lg">
            Register once. Save lives forever.
          </p>
        </div>

        {error && (
          <div className="flex items-center gap-3 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl mb-6">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <p className="text-sm">{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm border border-crimson-100 p-8 space-y-6">
          {/* Personal Info */}
          <div>
            <h2 className="font-display font-bold text-lg text-[#1a0a0a] mb-4 pb-2 border-b border-crimson-100">
              Personal Information
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-[#1a0a0a]/70 mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  placeholder="John Doe"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-[#1a0a0a] placeholder-gray-400 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#1a0a0a]/70 mb-1.5">
                  Age *
                </label>
                <input
                  type="number"
                  name="age"
                  value={form.age}
                  onChange={handleChange}
                  required
                  min={18}
                  max={65}
                  placeholder="25"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-[#1a0a0a] placeholder-gray-400 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#1a0a0a]/70 mb-1.5">
                  Weight (kg) *
                </label>
                <input
                  type="number"
                  name="weight"
                  value={form.weight}
                  onChange={handleChange}
                  required
                  min={50}
                  placeholder="70"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-[#1a0a0a] placeholder-gray-400 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#1a0a0a]/70 mb-1.5">
                  Blood Type *
                </label>
                <select
                  name="bloodType"
                  value={form.bloodType}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-[#1a0a0a] transition-all bg-white"
                >
                  <option value="">Select blood type</option>
                  {bloodTypes.map((bt) => (
                    <option key={bt} value={bt}>{bt}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#1a0a0a]/70 mb-1.5">
                  Last Donated (optional)
                </label>
                <input
                  type="date"
                  name="lastDonated"
                  value={form.lastDonated}
                  onChange={handleChange}
                  max={new Date().toISOString().split("T")[0]}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-[#1a0a0a] transition-all"
                />
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h2 className="font-display font-bold text-lg text-[#1a0a0a] mb-4 pb-2 border-b border-crimson-100">
              Contact & Location
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-[#1a0a0a]/70 mb-1.5">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  required
                  placeholder="+91 98765 43210"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-[#1a0a0a] placeholder-gray-400 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#1a0a0a]/70 mb-1.5">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  placeholder="john@example.com"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-[#1a0a0a] placeholder-gray-400 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#1a0a0a]/70 mb-1.5">
                  City *
                </label>
                <input
                  type="text"
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  required
                  placeholder="Bengaluru"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-[#1a0a0a] placeholder-gray-400 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#1a0a0a]/70 mb-1.5">
                  State *
                </label>
                <select
                  name="state"
                  value={form.state}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-[#1a0a0a] transition-all bg-white"
                >
                  <option value="">Select state</option>
                  {INDIAN_STATES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="bg-crimson-50 rounded-xl p-4 text-sm text-[#1a0a0a]/60 leading-relaxed">
            By registering, you agree to be contacted by patients or hospitals in need. Your contact information will be visible to people requesting blood.
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-crimson-700 hover:bg-crimson-600 disabled:bg-crimson-300 text-white font-semibold py-4 rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-crimson-200"
          >
            <Heart className="w-5 h-5" />
            {loading ? "Registering..." : "Register as Donor"}
          </button>
        </form>
      </div>
    </div>
  );
}
