import Link from "next/link";
import { Heart, Droplets, Users, AlertCircle, ArrowRight, CheckCircle2 } from "lucide-react";

const bloodTypes = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

const stats = [
  { value: "1 in 7", label: "Hospital patients need blood" },
  { value: "Every 2s", label: "Someone needs blood" },
  { value: "1 donation", label: "Saves up to 3 lives" },
  { value: "38%", label: "Of people are eligible to donate" },
];

const steps = [
  { icon: "📋", title: "Register", desc: "Fill out your donor profile with blood type and location" },
  { icon: "📞", title: "Get Contacted", desc: "Patients or hospitals will reach you directly" },
  { icon: "🏥", title: "Donate", desc: "Visit the hospital or blood bank and donate" },
  { icon: "❤️", title: "Save Lives", desc: "One donation can save up to 3 lives" },
];

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#1a0a0a] text-white">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-32 -right-32 w-96 h-96 bg-crimson-900/30 rounded-full blur-3xl" />
          <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-crimson-950/40 rounded-full blur-3xl" />
          {/* Blood type bubbles */}
          <div className="absolute top-1/2 right-8 md:right-24 -translate-y-1/2 hidden md:flex flex-col gap-3 opacity-20">
            {bloodTypes.map((bt) => (
              <div key={bt} className="w-14 h-14 rounded-full border-2 border-crimson-500 flex items-center justify-center text-crimson-300 text-sm font-bold font-display">
                {bt}
              </div>
            ))}
          </div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-24 md:py-36">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-2 h-2 bg-crimson-500 rounded-full animate-pulse" />
              <span className="text-crimson-400 text-sm font-medium tracking-widest uppercase">
                Blood Donation Network
              </span>
            </div>
            <h1 className="font-display text-5xl md:text-7xl font-black leading-tight mb-6">
              Your Blood.
              <br />
              <span className="text-crimson-400">Their</span> Life.
            </h1>
            <p className="text-white/70 text-lg md:text-xl leading-relaxed mb-10 max-w-xl">
              Connect with donors in your city. Register to donate or request blood
              for a patient in need. Fast, simple, life-saving.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/donate"
                className="inline-flex items-center justify-center gap-2 bg-crimson-700 hover:bg-crimson-600 text-white font-semibold px-8 py-4 rounded-xl transition-all hover:scale-105 active:scale-95 shadow-lg shadow-crimson-900/50"
              >
                <Droplets className="w-5 h-5" />
                Register as Donor
              </Link>
              <Link
                href="/request"
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-8 py-4 rounded-xl transition-all border border-white/20 backdrop-blur-sm"
              >
                <AlertCircle className="w-5 h-5" />
                Request Blood
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-crimson-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <div key={i} className="text-center">
              <div className="font-display text-3xl md:text-4xl font-black mb-1">{s.value}</div>
              <div className="text-white/80 text-sm">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Actions */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="font-display text-4xl md:text-5xl font-black text-[#1a0a0a] mb-3">
            What do you need?
          </h2>
          <p className="text-[#1a0a0a]/60 text-lg">Simple. Fast. Life-saving.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Donate card */}
          <Link href="/donate" className="group">
            <div className="card-hover bg-white rounded-2xl p-8 border border-crimson-100 shadow-sm h-full">
              <div className="w-16 h-16 bg-crimson-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-crimson-100 transition-colors">
                <Heart className="w-8 h-8 text-crimson-700" />
              </div>
              <h3 className="font-display text-2xl font-bold text-[#1a0a0a] mb-3">
                Donate Blood
              </h3>
              <p className="text-[#1a0a0a]/60 leading-relaxed mb-6">
                Register as a donor and be available for patients in your city who need your blood type. Takes just 2 minutes.
              </p>
              <div className="flex items-center gap-2 text-crimson-700 font-semibold text-sm group-hover:gap-3 transition-all">
                Register Now <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </Link>

          {/* Request card */}
          <Link href="/request" className="group">
            <div className="card-hover bg-[#1a0a0a] rounded-2xl p-8 h-full">
              <div className="w-16 h-16 bg-crimson-900/50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-crimson-800/50 transition-colors">
                <AlertCircle className="w-8 h-8 text-crimson-400" />
              </div>
              <h3 className="font-display text-2xl font-bold text-white mb-3">
                Request Blood
              </h3>
              <p className="text-white/60 leading-relaxed mb-6">
                Need blood for yourself or a patient? Post a request and connect with available donors in your area immediately.
              </p>
              <div className="flex items-center gap-2 text-crimson-400 font-semibold text-sm group-hover:gap-3 transition-all">
                Post Request <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </Link>
        </div>

        {/* Browse links */}
        <div className="grid sm:grid-cols-2 gap-4 max-w-4xl mx-auto mt-4">
          <Link
            href="/donors"
            className="flex items-center justify-between bg-crimson-50 hover:bg-crimson-100 rounded-xl px-6 py-4 transition-colors group"
          >
            <div className="flex items-center gap-3">
              <Users className="w-5 h-5 text-crimson-700" />
              <span className="font-medium text-[#1a0a0a]">Browse All Donors</span>
            </div>
            <ArrowRight className="w-4 h-4 text-crimson-700 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/requests"
            className="flex items-center justify-between bg-crimson-50 hover:bg-crimson-100 rounded-xl px-6 py-4 transition-colors group"
          >
            <div className="flex items-center gap-3">
              <AlertCircle className="w-5 h-5 text-crimson-700" />
              <span className="font-medium text-[#1a0a0a]">View Active Requests</span>
            </div>
            <ArrowRight className="w-4 h-4 text-crimson-700 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-[#1a0a0a] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="font-display text-4xl md:text-5xl font-black mb-3">
              How It Works
            </h2>
            <p className="text-white/60 text-lg">Four simple steps to save a life</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <div key={i} className="text-center p-6 rounded-2xl bg-white/5 border border-white/10">
                <div className="text-4xl mb-4">{step.icon}</div>
                <div className="w-7 h-7 bg-crimson-700 rounded-full flex items-center justify-center text-xs font-bold mx-auto mb-3">
                  {i + 1}
                </div>
                <h3 className="font-display text-xl font-bold mb-2">{step.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Eligibility */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display text-4xl font-black text-[#1a0a0a] text-center mb-10">
            Are You Eligible?
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              "Age between 18 and 65 years",
              "Weight at least 50 kg",
              "Hemoglobin level ≥ 12.5 g/dL",
              "No major illness in last 6 months",
              "No blood donation in last 3 months",
              "Not pregnant or breastfeeding",
              "No tattoos/piercings in last 6 months",
              "No high-risk behavior",
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3 p-4 bg-crimson-50 rounded-xl">
                <CheckCircle2 className="w-5 h-5 text-crimson-600 mt-0.5 flex-shrink-0" />
                <span className="text-[#1a0a0a]/80 text-sm">{item}</span>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              href="/donate"
              className="inline-flex items-center gap-2 bg-crimson-700 hover:bg-crimson-600 text-white font-semibold px-8 py-4 rounded-xl transition-all hover:scale-105"
            >
              <Heart className="w-5 h-5" />
              I'm Ready to Donate
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
