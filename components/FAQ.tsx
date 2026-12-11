"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQS = [
  {
    q: "Is Roamr free?",
    a: "Yes — the core app is free forever. Premium features (see who liked you, unlimited swipes, coin gifts, disappearing photos) are available via optional subscription.",
  },
  {
    q: "Do I need to be a foreigner?",
    a: "Roamr is built for foreigners living in or visiting China, and locals interested in meeting them. Everyone is welcome — the community is what you make of it.",
  },
  {
    q: "What cities does it cover?",
    a: "Every major Chinese city is supported — Shanghai, Beijing, Chengdu, Shenzhen, Hangzhou, Guangzhou, and more. The app matches by location so you'll see people near you.",
  },
  {
    q: "Is my data safe?",
    a: "Yes. We follow strict privacy standards, encrypt data in transit, and never sell your information. You can delete your account and all associated data at any time from Settings.",
  },
  {
    q: "How do I report a user?",
    a: "Every profile has a report button under the three-dot menu. Reports go to the safety team and are reviewed within 24 hours. Serious issues result in immediate account bans.",
  },
];

function Item({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-[var(--border)] last:border-b-0">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between text-left py-5 gap-6"
      >
        <span className="font-semibold text-[15px] md:text-base">{q}</span>
        <ChevronDown
          size={20}
          className={`shrink-0 text-[var(--muted)] transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
      <div
        className={`grid transition-[grid-template-rows] duration-300 ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
      >
        <div className="overflow-hidden">
          <p className="pb-5 text-[14px] text-[var(--muted)] leading-relaxed">{a}</p>
        </div>
      </div>
    </div>
  );
}

export function FAQ() {
  return (
    <section id="faq" className="relative py-24 md:py-32 border-t border-[var(--border)]">
      <div className="max-w-3xl mx-auto px-5">
        <div className="text-center mb-16">
          <div className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-[var(--muted)] mb-3">
            FAQ
          </div>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight">
            Quick <span className="gradient-text">answers</span>
          </h2>
        </div>

        <div className="rounded-2xl bg-[var(--card)] border border-[var(--border)] px-6">
          {FAQS.map((f) => (
            <Item key={f.q} q={f.q} a={f.a} />
          ))}
        </div>
      </div>
    </section>
  );
}
