import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Smartphone, Mail, Trash2, ShieldCheck, HelpCircle } from "lucide-react";

const SUPPORT_EMAIL = "support@roamr.chat";

export const metadata: Metadata = {
  title: "Delete Your Account — Roamr",
  description:
    "How to permanently delete your Roamr account and all associated data — in the app, or by email.",
};

function SectionCard({
  icon: Icon,
  title,
  children,
}: {
  icon: typeof Smartphone;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl p-6 md:p-8 bg-[var(--card)] border border-[var(--border)] mb-5">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-gradient-to-br from-[var(--purple)] to-[var(--pink)]">
          <Icon size={18} className="text-white" />
        </div>
        <h2 className="text-xl md:text-2xl font-black tracking-tight">{title}</h2>
      </div>
      <div className="text-[var(--muted)] text-[15px] leading-relaxed space-y-3">
        {children}
      </div>
    </section>
  );
}

export default function DeleteAccountPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <div className="max-w-3xl mx-auto px-5 pt-14 pb-24 md:pt-20 md:pb-32">
          <div className="mb-10 md:mb-14">
            <div className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-[var(--muted)] mb-3">
              Account management
            </div>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-[1.05] mb-4">
              Delete your <span className="gradient-text">Roamr account</span>
            </h1>
            <p className="text-[var(--muted)] text-lg leading-relaxed">
              You can permanently remove your account and all associated data at any time.
              Choose whichever option works for you.
            </p>
          </div>

          <SectionCard icon={Smartphone} title="Option 1 — Delete within the app (recommended)">
            <ol className="list-decimal list-outside pl-5 space-y-2">
              <li>Open the Roamr app.</li>
              <li>Go to <strong className="text-white font-semibold">Settings</strong>.</li>
              <li>
                Scroll down and tap{" "}
                <strong className="text-white font-semibold">Delete Account</strong>.
              </li>
              <li>
                Type <code className="px-1.5 py-0.5 rounded bg-white/10 text-white font-mono text-sm">DELETE</code>{" "}
                to confirm.
              </li>
              <li>Your account and all associated data will be permanently removed.</li>
            </ol>
          </SectionCard>

          <SectionCard icon={Mail} title="Option 2 — Request deletion by email">
            <p>
              If you can't access the app, email{" "}
              <a href={`mailto:${SUPPORT_EMAIL}`} className="text-[var(--pink)] font-semibold hover:underline">
                {SUPPORT_EMAIL}
              </a>{" "}
              with:
            </p>
            <ul className="list-disc list-outside pl-5 space-y-2">
              <li>Subject: <em className="text-white/85">"Delete My Account"</em></li>
              <li>Your registered email address</li>
              <li>Confirmation that you want to permanently delete your account</li>
            </ul>
            <p>We'll process the request within 7 days.</p>
          </SectionCard>

          <SectionCard icon={Trash2} title="What gets deleted">
            <ul className="list-disc list-outside pl-5 space-y-2">
              <li>Your profile (name, photos, bio)</li>
              <li>All your posts and topics</li>
              <li>All messages you sent</li>
              <li>All matches</li>
              <li>Your account login credentials</li>
            </ul>
          </SectionCard>

          <SectionCard icon={ShieldCheck} title="What is kept">
            <ul className="list-disc list-outside pl-5 space-y-2">
              <li>Anonymized usage statistics (not linked to you)</li>
              <li>Payment records (kept for 7 years for tax and legal purposes)</li>
            </ul>
          </SectionCard>

          <SectionCard icon={HelpCircle} title="Questions?">
            <p>
              Contact us at{" "}
              <a href={`mailto:${SUPPORT_EMAIL}`} className="text-[var(--pink)] font-semibold hover:underline">
                {SUPPORT_EMAIL}
              </a>
              .
            </p>
          </SectionCard>
        </div>
      </main>
      <Footer />
    </>
  );
}
