import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Gift, Share2, UserPlus, Sparkles } from "lucide-react";

const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.roamr.official";

export const metadata: Metadata = {
  title: "Refer Friends, Earn Premium — Roamr",
  description:
    "Invite friends to Roamr. Every friend who joins and completes their profile earns you a free day of Premium.",
};

function Step({
  icon: Icon,
  title,
  body,
}: {
  icon: typeof Gift;
  title: string;
  body: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl p-6 md:p-8 bg-[var(--card)] border border-[var(--border)]">
      <div className="w-12 h-12 rounded-xl mb-4 flex items-center justify-center bg-gradient-to-br from-[var(--purple)] to-[var(--pink)]">
        <Icon size={22} className="text-white" />
      </div>
      <div className="text-lg font-bold text-white mb-2">{title}</div>
      <div className="text-sm text-[var(--muted)] leading-relaxed">{body}</div>
    </div>
  );
}

export default function ReferralPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <div className="max-w-3xl mx-auto px-5 pt-14 pb-24 md:pt-20 md:pb-32">
          <div className="mb-14 md:mb-16 text-center">
            <div className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-[var(--muted)] mb-3">
              Roamr Referrals
            </div>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-[1.05] mb-5">
              Refer 7 friends, get a{" "}
              <span className="gradient-text">week of Premium</span>
            </h1>
            <p className="text-[var(--muted)] text-lg leading-relaxed max-w-xl mx-auto">
              Every friend who joins Roamr with your invite link and completes their profile
              earns you one free day of Premium. Stack them up.
            </p>
          </div>

          <section className="mb-14">
            <div className="text-xs font-semibold tracking-[0.2em] uppercase text-[var(--muted)] mb-4">
              How it works
            </div>
            <div className="grid md:grid-cols-3 gap-4">
              <Step
                icon={Share2}
                title="1. Share your link"
                body={
                  <>
                    Open the <strong className="text-white/85">Invite</strong> screen inside
                    Roamr — every account gets a unique invite link like{" "}
                    <code className="px-1 py-0.5 rounded bg-white/10 font-mono text-xs">
                      roamr.chat/join?ref=…
                    </code>
                    .
                  </>
                }
              />
              <Step
                icon={UserPlus}
                title="2. Friends install & sign up"
                body="Your friend taps the link, installs the app, and creates their account. Their invite is linked to yours automatically."
              />
              <Step
                icon={Sparkles}
                title="3. You get Premium"
                body="Once your friend uploads their photos and their profile is complete, one day of Premium lands on your account."
              />
            </div>
          </section>

          <section className="mb-14">
            <div className="text-xs font-semibold tracking-[0.2em] uppercase text-[var(--muted)] mb-4">
              The details
            </div>
            <div className="rounded-2xl p-6 md:p-8 bg-[var(--card)] border border-[var(--border)] space-y-4 text-[var(--muted)] text-[15px] leading-relaxed">
              <p>
                Each friend counts once. If they delete their account and re-sign-up, the
                invite doesn't re-fire.
              </p>
              <p>
                Days stack on top of any existing Premium you have. If you don't have
                Premium yet, the days start from today.
              </p>
              <p>
                Self-referrals don't count. Signing up with your own invite link is a no-op.
              </p>
              <p>
                Fraudulent or automated signups are removed from your total. We reserve the
                right to reverse rewards tied to abuse.
              </p>
            </div>
          </section>

          <div className="rounded-2xl p-8 bg-gradient-to-br from-[var(--purple)] to-[var(--pink)] text-center">
            <div className="w-14 h-14 rounded-2xl mx-auto mb-4 flex items-center justify-center bg-white/15">
              <Gift size={26} className="text-white" />
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight mb-3">
              Get the app to start inviting
            </h2>
            <p className="text-white/85 text-sm max-w-md mx-auto mb-6">
              Your invite link is in the <strong>Invite Friends</strong> screen once you're signed in.
            </p>
            <a
              href={PLAY_STORE_URL}
              className="inline-block px-6 py-3.5 rounded-full font-bold text-[15px] bg-white text-[#7C3AED] hover:opacity-90 transition"
            >
              Download on Google Play
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
