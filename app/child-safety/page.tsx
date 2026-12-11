import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  ShieldCheck,
  CalendarCheck,
  ScanLine,
  AlertTriangle,
  UserCheck,
  Ban,
  Gavel,
  Mail,
  BookCheck,
} from "lucide-react";

const SUPPORT_EMAIL = "support@roamr.chat";
const LAST_UPDATED  = "September 4, 2026";

export const metadata: Metadata = {
  title: "Child Safety Standards — Roamr",
  description:
    "Roamr's zero-tolerance policy for child sexual abuse and exploitation (CSAE). Age gates, moderation, reporting, and enforcement.",
};

function SectionCard({
  icon: Icon,
  title,
  children,
}: {
  icon: typeof ShieldCheck;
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

function SubHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="text-white font-bold text-base mt-4 mb-1.5">{children}</h3>
  );
}

export default function ChildSafetyPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <div className="max-w-3xl mx-auto px-5 pt-14 pb-24 md:pt-20 md:pb-32">
          <div className="mb-10 md:mb-14">
            <div className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-[var(--muted)] mb-3">
              Safety & compliance
            </div>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-[1.05] mb-4">
              Roamr Child Safety <span className="gradient-text">Standards</span>
            </h1>
            <p className="text-[var(--muted)] text-lg leading-relaxed">
              Roamr has a zero-tolerance policy for child sexual abuse and exploitation
              (CSAE). This page explains our commitments, enforcement, and how to report.
            </p>
          </div>

          <SectionCard icon={ShieldCheck} title="Our commitment">
            <p>
              Roamr is committed to preventing child sexual abuse and exploitation (CSAE)
              on our platform. We have a zero-tolerance policy for any content or behavior
              that endangers minors, and we cooperate fully with law enforcement and
              statutory reporting bodies.
            </p>
          </SectionCard>

          <SectionCard icon={CalendarCheck} title="Age requirements">
            <ul className="list-disc list-outside pl-5 space-y-2">
              <li>Roamr is strictly for users 18 years and older.</li>
              <li>We do not allow anyone under 18 to create an account.</li>
              <li>Users must confirm they are 18+ during registration.</li>
              <li>Google Play additionally blocks minor users determined by Google.</li>
            </ul>
          </SectionCard>

          <SectionCard icon={ScanLine} title="Prevention measures">
            <SubHeading>Content moderation</SubHeading>
            <ul className="list-disc list-outside pl-5 space-y-2">
              <li>All uploaded photos are subject to review.</li>
              <li>Reported content is reviewed within 24 hours.</li>
              <li>We use a combination of automated systems and human review.</li>
            </ul>

            <SubHeading>Reporting system</SubHeading>
            <p>Users can report any content or behavior that violates our policies:</p>
            <ul className="list-disc list-outside pl-5 space-y-2">
              <li>Tap <strong className="text-white font-semibold">Report</strong> on any profile, post, or message.</li>
              <li>Reports are reviewed by our safety team.</li>
              <li>Confirmed violations result in permanent bans.</li>
              <li>We report suspected CSAM to authorities immediately.</li>
            </ul>

            <SubHeading>Account verification</SubHeading>
            <ul className="list-disc list-outside pl-5 space-y-2">
              <li>New accounts require email verification.</li>
              <li>Suspicious accounts are reviewed by our team.</li>
              <li>Users can request account verification.</li>
            </ul>
          </SectionCard>

          <SectionCard icon={Ban} title="What we prohibit">
            <ul className="list-disc list-outside pl-5 space-y-2">
              <li>Any sexual content involving minors.</li>
              <li>Grooming behavior.</li>
              <li>Attempts to obtain personal information from minors.</li>
              <li>Sharing of child sexual abuse material (CSAM).</li>
            </ul>
          </SectionCard>

          <SectionCard icon={Gavel} title="Enforcement">
            <p>Any user found violating child safety standards will be:</p>
            <ol className="list-decimal list-outside pl-5 space-y-2">
              <li>Immediately banned from Roamr.</li>
              <li>Reported to Google Play.</li>
              <li>Reported to relevant law enforcement authorities.</li>
              <li>
                Reported to the National Center for Missing &amp; Exploited Children
                (NCMEC) when applicable.
              </li>
            </ol>
          </SectionCard>

          <SectionCard icon={AlertTriangle} title="Report a concern">
            <SubHeading>Urgent child safety concerns</SubHeading>
            <ul className="list-disc list-outside pl-5 space-y-2">
              <li>
                Email:{" "}
                <a
                  href={`mailto:${SUPPORT_EMAIL}?subject=URGENT%20CHILD%20SAFETY%20CONCERN`}
                  className="text-[var(--pink)] font-semibold hover:underline"
                >
                  {SUPPORT_EMAIL}
                </a>
              </li>
              <li>
                In-app: Use the <strong className="text-white font-semibold">Report</strong>{" "}
                feature on the offending profile, post, or message.
              </li>
            </ul>

            <SubHeading>Law enforcement inquiries</SubHeading>
            <p>
              <a
                href={`mailto:${SUPPORT_EMAIL}?subject=LAW%20ENFORCEMENT%20INQUIRY`}
                className="text-[var(--pink)] font-semibold hover:underline"
              >
                {SUPPORT_EMAIL}
              </a>{" "}
              with the subject line "LAW ENFORCEMENT INQUIRY".
            </p>
          </SectionCard>

          <SectionCard icon={BookCheck} title="Compliance">
            <p>Roamr complies with:</p>
            <ul className="list-disc list-outside pl-5 space-y-2">
              <li>COPPA — Children's Online Privacy Protection Act</li>
              <li>GDPR — age verification requirements</li>
              <li>Hong Kong Personal Data (Privacy) Ordinance</li>
              <li>Google Play's Child Safety Standards Policy</li>
            </ul>
          </SectionCard>

          <SectionCard icon={UserCheck} title="Contact">
            <p>
              For any other questions related to child safety, email{" "}
              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="text-[var(--pink)] font-semibold hover:underline"
              >
                {SUPPORT_EMAIL}
              </a>
              .
            </p>
          </SectionCard>

          <div className="mt-10 text-center text-xs text-[var(--dim)]">
            Last updated: {LAST_UPDATED}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
