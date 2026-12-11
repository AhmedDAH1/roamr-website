import Link from "next/link";
import { Logo } from "./Logo";

export function Navbar() {
  return (
    <nav className="w-full sticky top-0 z-30 backdrop-blur-md bg-[rgba(15,15,26,0.65)] border-b border-[var(--border)]">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-5 py-4">
        <Link href="/" className="flex items-center gap-3">
          <Logo size={32} />
          <span className="font-extrabold text-lg tracking-tight">Roamr</span>
        </Link>
        <div className="hidden md:flex items-center gap-8 text-sm text-[var(--muted)]">
          <a href="#features"    className="hover:text-white transition">Features</a>
          <a href="#how"         className="hover:text-white transition">How it works</a>
          <a href="#faq"         className="hover:text-white transition">FAQ</a>
        </div>
        <a
          href="https://play.google.com/store/apps/details?id=com.roamr.official"
          className="text-sm font-bold px-4 py-2 rounded-full bg-gradient-to-r from-[var(--purple)] to-[var(--pink)] shadow-[0_10px_30px_rgba(236,72,153,0.35)] hover:opacity-90 transition"
        >
          Get the app
        </a>
      </div>
    </nav>
  );
}
