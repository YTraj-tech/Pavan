import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "LifeFlow — Blood Donation Network",
  description: "Connect blood donors with patients in need. Register as a donor or request blood today.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#fdf6f0]">
        <Navbar />
        <main>{children}</main>
        <footer className="bg-[#1a0a0a] text-white/60 py-8 text-center text-sm">
          <p className="font-display text-white/80 text-base mb-1">LifeFlow</p>
          <p>Every drop counts. Save a life today.</p>
          <p className="mt-2 text-xs">© {new Date().getFullYear()} LifeFlow Blood Donation Network</p>
        </footer>
      </body>
    </html>
  );
}
