import Link from "next/link";
import { Logo } from "./Logo";

const SUPPORT_EMAIL = "support@roamr.chat";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-[var(--border)] py-12 md:py-16">
      <div className="max-w-6xl mx-auto px-5 flex flex-col md:flex-row md:items-start gap-10 md:gap-16">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-4">
            <Logo size={32} />
            <span className="font-extrabold text-lg tracking-tight">Roamr</span>
          </div>
          <p className="text-sm text-[var(--muted)] max-w-xs leading-relaxed">
            Dating, friends, jobs, and community for foreigners in China.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-10 sm:gap-16">
          <div>
            <div className="text-xs font-bold tracking-[0.2em] uppercase text-[var(--dim)] mb-4">Product</div>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#features"       className="text-[var(--muted)] hover:text-white transition">Features</a></li>
              <li><a href="#how"            className="text-[var(--muted)] hover:text-white transition">How it works</a></li>
              <li><a href="#faq"            className="text-[var(--muted)] hover:text-white transition">FAQ</a></li>
              <li>
                <a
                  href="https://play.google.com/store/apps/details?id=com.roamr.official"
                  className="text-[var(--muted)] hover:text-white transition"
                >
                  Google Play
                </a>
              </li>
            </ul>
          </div>

          <div>
            <div className="text-xs font-bold tracking-[0.2em] uppercase text-[var(--dim)] mb-4">Legal</div>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/terms"   className="text-[var(--muted)] hover:text-white transition">Terms of Service</Link></li>
              <li><Link href="/privacy" className="text-[var(--muted)] hover:text-white transition">Privacy Policy</Link></li>
              <li>
                <a href={`mailto:${SUPPORT_EMAIL}`} className="text-[var(--muted)] hover:text-white transition">
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-5 pt-10 mt-10 border-t border-[var(--border)] text-xs text-[var(--dim)] flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div>© {new Date().getFullYear()} Hong Kong Binxian Network Technology Limited</div>
        <div>{SUPPORT_EMAIL}</div>
      </div>
    </footer>
  );
}
