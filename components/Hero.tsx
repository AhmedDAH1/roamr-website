"use client";
import { motion } from "framer-motion";
import { Logo } from "./Logo";
import { Heart, MessageCircle, MapPin } from "lucide-react";

export function Hero() {
  return (
    <section className="hero-glow relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 pt-16 pb-24 md:pt-24 md:pb-32 grid md:grid-cols-2 gap-16 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center md:text-left"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-8 rounded-full border border-[var(--border)] bg-[var(--card)] text-xs font-semibold text-[var(--muted)]">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            Now on Google Play
          </div>

          <h1 className="text-5xl md:text-6xl font-black tracking-tight leading-[1.05] mb-6">
            Meet Foreigners in <span className="gradient-text">China</span>
          </h1>

          <p className="text-lg text-[var(--muted)] max-w-lg mx-auto md:mx-0 mb-10 leading-relaxed">
            Dating, friends, jobs, and community for expats living in China. Swipe, chat,
            and meet up — from Shanghai to Chengdu and everywhere in between.
          </p>

          <div className="flex flex-wrap justify-center md:justify-start gap-3">
            <a
              href="https://play.google.com/store/apps/details?id=com.roamr.official"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-bold text-[15px] bg-gradient-to-r from-[var(--purple)] to-[var(--pink)] shadow-[0_16px_40px_rgba(236,72,153,0.4)] hover:opacity-90 transition"
            >
              Download on Google Play
            </a>
            <button
              disabled
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-bold text-[15px] border border-[var(--border)] text-[var(--muted)] cursor-not-allowed"
            >
              Coming Soon on App Store
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="flex justify-center md:justify-end"
        >
          <div className="phone-frame">
            <div className="phone-screen">
              {/* Placeholder in-frame preview — swap for a real app screenshot when available. */}
              <div className="flex flex-col items-center gap-5 px-6 text-center">
                <Logo size={64} />
                <div className="text-2xl font-black tracking-tight">Roamr</div>
                <div className="text-xs text-[var(--muted)] leading-relaxed">
                  Discover people near you<br />in your city, worldwide.
                </div>
                <div className="flex gap-3 mt-2">
                  <div className="w-11 h-11 rounded-full flex items-center justify-center bg-white/5 border border-[var(--border)]"><Heart size={18} className="text-[var(--pink)]" /></div>
                  <div className="w-11 h-11 rounded-full flex items-center justify-center bg-white/5 border border-[var(--border)]"><MessageCircle size={18} className="text-[var(--purple)]" /></div>
                  <div className="w-11 h-11 rounded-full flex items-center justify-center bg-white/5 border border-[var(--border)]"><MapPin size={18} className="text-emerald-400" /></div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
