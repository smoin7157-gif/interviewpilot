import type { Metadata } from "next";
import Link from "next/link";
import { LogoMark } from "@/components/logo";
import { MarketingSiteFooter } from "@/components/marketing-site-footer";
import { PUBLIC_ROBOTS } from "@/lib/seo";

export const metadata: Metadata = {
  robots: PUBLIC_ROBOTS,
};

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex min-h-dvh flex-col overflow-hidden bg-[#fbfcfe]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-indigo-700 focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
      >
        Skip to main content
      </a>
      {/* Ambient glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-48 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full opacity-70 blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, rgba(61,78,224,.12), rgba(110,92,245,.08), transparent)",
        }}
      />
      <header className="relative mx-auto flex h-16 w-full max-w-5xl items-center px-6">
        <Link href="/" className="inline-flex items-center gap-2.5">
          <LogoMark />
          <span className="text-[16px] font-bold tracking-[-0.02em] text-zinc-950">
            Interview<span className="text-indigo-600">OS</span>
          </span>
        </Link>
      </header>
      <main
        id="main-content"
        tabIndex={-1}
        className="relative flex flex-1 items-start justify-center px-4 pb-16 pt-6 outline-none sm:pt-12"
      >
        {children}
      </main>
      <MarketingSiteFooter variant="auth" />
    </div>
  );
}
