"use client";
import { motion } from "framer-motion";

// Placeholder testimonials. Names and initials are neutral demo content — swap
// for real quotes once beta users opt in to being featured.
const QUOTES = [
  {
    initials: "S",
    from: "Shanghai · UK",
    quote: "Made three great friends in my first weekend — including someone in the same industry who ended up being a client.",
  },
  {
    initials: "M",
    from: "Chengdu · France",
    quote: "The teahouse meetups thing is real. I go to one almost every Sunday now. Wouldn't have met anyone in my building otherwise.",
  },
  {
    initials: "A",
    from: "Beijing · USA",
    quote: "Found a language partner and got a job lead in the same week. It's basically WeChat but for expats who don't have a network yet.",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="relative py-24 md:py-32 border-t border-[var(--border)]">
      <div className="max-w-6xl mx-auto px-5">
        <div className="text-center mb-16">
          <div className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-[var(--muted)] mb-3">
            The community
          </div>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight">
            What early users are <span className="gradient-text">saying</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {QUOTES.map((q, i) => (
            <motion.div
              key={q.from}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="rounded-2xl p-6 bg-[var(--card)] border border-[var(--border)]"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-11 h-11 rounded-full flex items-center justify-center font-black text-lg bg-gradient-to-br from-[var(--purple)] to-[var(--pink)]">
                  {q.initials}
                </div>
                <div className="text-xs text-[var(--muted)] font-semibold">{q.from}</div>
              </div>
              <blockquote className="text-[15px] leading-relaxed text-white/85">"{q.quote}"</blockquote>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 text-center text-xs text-[var(--dim)] italic">
          Placeholder quotes shown while we roll out. Real testimonials from consented users coming soon.
        </div>
      </div>
    </section>
  );
}
