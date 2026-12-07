"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BottomBar from "@/components/BottomBar";
import ContactModal from "@/components/ContactModal";
import AdsvarEmblem from "@/components/AdsvarEmblem";
import type { CompanyStat } from "@/lib/types";
import { ArrowRight, BarChart3, Clapperboard, MapPin, Target } from "lucide-react";

interface AboutPageClientProps {
  initialStats: CompanyStat[];
}

export default function AboutPageClient({ initialStats }: AboutPageClientProps) {
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [defaultServiceName, setDefaultServiceName] = useState("");

  const handleOpenConsultation = (title?: string) => {
    setDefaultServiceName(title || "Agency Overview Discussion");
    setIsConsultationOpen(true);
  };

  return (
    <div className="relative min-h-screen bg-black text-[#F3F4F6] selection:bg-[#FF5500] selection:text-white">
      <Navbar onOpenContact={() => handleOpenConsultation("Book a Free Consultation")} />

      <main className="pt-28 pb-16 px-4 sm:px-6 lg:px-[5%] max-w-[1520px] mx-auto">
        {/* Hero / Intro */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FF5500]/10 border border-[#FF5500]/25 text-[#FF5500] text-xs font-semibold tracking-wider uppercase mb-6">
            <AdsvarEmblem className="h-3 w-auto" />
            <span>About Adsvar Digital · Jakarta</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.12] mb-6">
            Performance marketing powered by an{" "}
            <span className="text-[#FF5500]">in-house creative engine.</span>
          </h1>

          <p className="text-base sm:text-lg text-[#A1A1AA] max-w-2xl mx-auto leading-relaxed mb-8">
            Adsvar (Adsvar Digital) is a Jakarta-based performance ads agency combining analytical media buying across Meta, Google, TikTok, GMV Max, and Shopee with high-volume direct-response video production under one roof.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => handleOpenConsultation("Free Strategy Consultation")}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#FF5500] hover:bg-[#E04B00] text-white font-semibold text-base transition-all shadow-lg shadow-[#FF5500]/30 hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Book a Free Consultation</span>
              <ArrowRight className="w-5 h-5" />
            </button>

            <Link
              href="/portfolio"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-white font-medium text-base transition-colors text-center"
            >
              View Work &amp; Case Studies
            </Link>
          </div>
        </div>

        {/* Company Stats */}
        {initialStats.length > 0 && (
          <section aria-label="Adsvar Track Record" className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto mb-16">
            {initialStats.map((stat) => (
              <div
                key={stat.id}
                className="p-6 rounded-2xl bg-zinc-950 border border-zinc-800/80 text-center"
              >
                <div className="text-2xl sm:text-3xl font-bold text-white mb-1">
                  {stat.prefix}
                  {stat.value}
                  {stat.suffix}
                </div>
                <div className="text-xs sm:text-sm text-zinc-400">
                  {stat.labelLine1} {stat.labelLine2}
                </div>
              </div>
            ))}
          </section>
        )}

        {/* Core Pillars */}
        <section aria-label="How Adsvar Works" className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-16">
          <div className="p-7 rounded-2xl bg-zinc-950 border border-zinc-800/80">
            <div className="w-11 h-11 rounded-xl bg-[#FF5500]/10 text-[#FF5500] flex items-center justify-center mb-5">
              <BarChart3 className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold text-white mb-2">Analytical Media Buying</h2>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Every campaign is calibrated to break-even ROAS, target CPA, and real contribution margin—never vanity clicks or impressions.
            </p>
          </div>

          <div className="p-7 rounded-2xl bg-zinc-950 border border-zinc-800/80">
            <div className="w-11 h-11 rounded-xl bg-[#FF5500]/10 text-[#FF5500] flex items-center justify-center mb-5">
              <Clapperboard className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold text-white mb-2">Built-In Creative Engine</h2>
            <p className="text-sm text-zinc-400 leading-relaxed">
              From hook scripting and creator production to rapid post-production iterations, we continuously refresh creatives to eliminate ad fatigue.
            </p>
          </div>

          <div className="p-7 rounded-2xl bg-zinc-950 border border-zinc-800/80">
            <div className="w-11 h-11 rounded-xl bg-[#FF5500]/10 text-[#FF5500] flex items-center justify-center mb-5">
              <Target className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold text-white mb-2">Full Client Ownership</h2>
            <p className="text-sm text-zinc-400 leading-relaxed">
              You retain 100% ownership of your ad accounts, pixels, conversion APIs, and historical data with transparent monthly pricing and zero lock-in.
            </p>
          </div>
        </section>

        {/* Jakarta HQ & Internal Links */}
        <section aria-label="Adsvar Jakarta Office" className="max-w-5xl mx-auto p-8 rounded-2xl bg-zinc-950 border border-zinc-800/80 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-[#FF5500]/10 text-[#FF5500] flex items-center justify-center shrink-0 mt-0.5">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white mb-1">Based in Mega Kuningan, Jakarta</h2>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Menara Rajawali 26th Floor, Jl. DR. Ide Anak Agung Gde Agung, Jakarta 12950, Indonesia. Serving growth brands across Indonesia and global markets.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/services"
              className="px-5 py-2.5 rounded-lg bg-zinc-900 border border-zinc-700 hover:border-[#FF5500] text-sm font-medium text-white transition-colors"
            >
              Explore Services
            </Link>
            <Link
              href="/consultation"
              className="px-5 py-2.5 rounded-lg bg-[#FF5500] hover:bg-[#E04B00] text-sm font-semibold text-white transition-colors"
            >
              Free Ads Audit
            </Link>
          </div>
        </section>
      </main>

      <Footer onOpenContact={() => handleOpenConsultation("Free Ads Audit")} />
      <BottomBar />

      <ContactModal
        isOpen={isConsultationOpen}
        onClose={() => setIsConsultationOpen(false)}
        defaultPackageChoice={defaultServiceName}
      />
    </div>
  );
}
