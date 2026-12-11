"use client";
import { motion } from "framer-motion";
import { Heart, MessageCircle, Users, Briefcase, Image as ImageIcon, Globe2 } from "lucide-react";

const FEATURES = [
  { Icon: Heart,       title: "Swipe & Match",       body: "Meet foreigners nearby with a familiar swipe. Match with anyone your interests align with." },
  { Icon: MessageCircle, title: "Chat & Voice",      body: "Real-time messaging with photo sharing, disappearing photos, and voice notes." },
  { Icon: Users,       title: "Discover Community", body: "Ask questions, share tips, and connect with others navigating expat life in China." },
  { Icon: Briefcase,   title: "Find Jobs",           body: "Local job board built for foreigners. Post openings or find your next role in-country." },
  { Icon: ImageIcon,   title: "Share Stories",       body: "Post 24-hour stories about your adventures. Photos, videos, thoughts — however you like." },
  { Icon: Globe2,      title: "Meet Locals",         body: "Language exchange, weekend meetups, and everything in between. The app matches you across cities." },
];

export function Features() {
  return (
    <section id="features" className="relative py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-5">
        <div className="text-center mb-16">
          <div className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-[var(--muted)] mb-3">
            Features
          </div>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight">
            Everything you need to <span className="gradient-text">connect</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="rounded-2xl p-6 bg-[var(--card)] border border-[var(--border)] hover:border-white/20 transition-colors"
            >
              <div className="w-12 h-12 rounded-xl mb-5 flex items-center justify-center bg-gradient-to-br from-[var(--purple)] to-[var(--pink)]">
                <f.Icon size={22} className="text-white" />
              </div>
              <div className="font-bold text-lg mb-2">{f.title}</div>
              <div className="text-sm text-[var(--muted)] leading-relaxed">{f.body}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
