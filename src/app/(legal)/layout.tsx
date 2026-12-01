import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/logo";
import { MarketingSiteFooter } from "@/components/marketing-site-footer";
import { buttonClasses } from "@/components/ui/button";
import { getSessionUser } from "@/lib/auth";
import { PUBLIC_ROBOTS } from "@/lib/seo";

export const metadata: Metadata = {
  robots: PUBLIC_ROBOTS,
};

/**
 * Legal pages are public: a visitor deciding whether to sign up must be able
 * to read them without an account, so they keep the landing page's light
 * chrome instead of the signed-in app shell.
 */
export default async function LegalLayout({ children }: { children: React.ReactNode }) {
  const user = await getSessionUser();

  return (
    <div className="flex min-h-dvh flex-col bg-[#fbfcfe]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-indigo-700 focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
      >
        Skip to main content
      </a>
      <header className="border-b border-zinc-200/70 bg-[#fbfcfe]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between gap-4 px-6">
          <Logo href="/" />
          <nav aria-label="Primary" className="flex items-center gap-2">
            <Link
              href="/faq"
              className="hidden rounded-full px-3.5 py-2 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-950 sm:block"
            >
              FAQ
            </Link>
            {user ? (
              <Link href="/dashboard" className={buttonClasses({ variant: "outline" })}>
                Dashboard
              </Link>
            ) : (
              <>
                <Link href="/login" className={buttonClasses({ variant: "ghost" })}>
                  Log in
                </Link>
                <Link href="/signup" className={buttonClasses()}>
                  Start practicing
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>

      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 outline-none sm:px-8 sm:py-16"
      >
        {children}
      </main>

      <MarketingSiteFooter variant="legal" />
    </div>
  );
}
