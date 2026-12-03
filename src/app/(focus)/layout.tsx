import type { Metadata, Viewport } from "next";
import { requireUser } from "@/lib/auth";
import { PRIVATE_ROBOTS } from "@/lib/seo";

// The focus-mode mock screen is dark; match the mobile browser chrome to it.
export const viewport: Viewport = {
  themeColor: "#101528",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  robots: PRIVATE_ROBOTS,
};

/**
 * Focused (distraction-free) routes: protected like the app, but rendered
 * without the sidebar shell — used by the AI mock interview screen.
 */
export default async function FocusLayout({ children }: { children: React.ReactNode }) {
  await requireUser();
  return (
  <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-zinc-900 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
      >
        Skip to mock interview
      </a>
    <div id="main-content" tabIndex={-1} className="h-dvh bg-zinc-950 text-white outline-none">
      {children}
    </div>
    </>
  );
}
