"use client";
import { motion } from "framer-motion";
import { UserPlus, Compass, Coffee } from "lucide-react";

const STEPS = [
  { Icon: UserPlus, title: "Create your profile",         body: "Sign up in under a minute. Add a few photos, a short intro, what you're looking for." },
  { Icon: Compass,  title: "Discover foreigners near you", body: "Swipe through people in your city. Filter by interests, language, why they're here." },
  { Icon: Coffee,   title: "Chat and meet up",             body: "Message matches, plan a coffee, a hike, a language exchange. Real friends, in real life." },
];

export function HowItWorks() {
  return (
    <section id="how" className="relative py-24 md:py-32 border-t border-[var(--border)]">
      <div className="max-w-6xl mx-auto px-5">
        <div className="text-center mb-16">
          <div className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-[var(--muted)] mb-3">
            How it works
          </div>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight">
            Three steps to your <span className="gradient-text">next hangout</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-10">
          {STEPS.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center relative"
            >
              <div className="mx-auto w-20 h-20 rounded-2xl mb-6 flex items-center justify-center bg-gradient-to-br from-[var(--purple)] to-[var(--pink)] shadow-[0_16px_40px_rgba(124,58,237,0.35)]">
                <s.Icon size={30} className="text-white" />
              </div>
              <div className="text-xs font-bold tracking-[0.2em] text-[var(--dim)] mb-2">
                STEP {i + 1}
              </div>
              <div className="text-xl font-bold mb-2">{s.title}</div>
              <div className="text-sm text-[var(--muted)] max-w-xs mx-auto leading-relaxed">{s.body}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
