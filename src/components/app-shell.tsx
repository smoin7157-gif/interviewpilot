"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useFormStatus } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CircleHelp, ClipboardList, History, LayoutDashboard, Loader2, LogOut, Menu, Plus, Settings, X } from "lucide-react";
import { logoutAction } from "@/lib/auth-actions";
import { cn, FOCUSABLE_SELECTOR, initials } from "@/lib/utils";
import { LogoMark } from "@/components/logo";
import { CommandPalette, CommandPaletteTrigger } from "@/components/command-palette";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/interviews", label: "My Interviews", icon: ClipboardList },
  { href: "/history", label: "Mock History", icon: History },
  { href: "/faq", label: "FAQ", icon: CircleHelp },
];

function SignOutButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      title="Sign out"
      aria-label="Sign out"
      disabled={pending}
      className="rounded-md p-2 text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 disabled:pointer-events-none disabled:opacity-50"
    >
      {pending ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <LogOut className="size-4" aria-hidden />}
    </button>
  );
}

function SidebarContent({
  user,
  onNavigate,
}: {
  user: { name: string; email: string };
  onNavigate?: () => void;
}) {
  const pathname = usePathname();

  return (
    <div className="flex h-full flex-col">
      <div className="flex h-16 shrink-0 items-center border-b border-zinc-200/80 px-5">
        <Link
          href="/dashboard"
          onClick={onNavigate}
          className="inline-flex items-center gap-2.5"
          aria-label="InterviewOS dashboard"
        >
          <LogoMark />
          <span className="text-[15px] font-bold tracking-[-0.02em] text-zinc-950">
            Interview<span className="text-indigo-600">OS</span>
          </span>
        </Link>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-4">
        <Link
          href="/interviews/new"
          onClick={onNavigate}
          className="mb-3 flex h-10 w-full items-center justify-center gap-2 rounded-full bg-indigo-600 text-sm font-semibold text-white shadow-[0_1px_2px_rgba(16,21,40,.06),0_8px_20px_-10px_rgba(61,78,224,.5)] transition-colors hover:bg-indigo-700"
        >
          <Plus className="size-4" aria-hidden />
          Create Interview
        </Link>

        {/* Closes the mobile drawer, then opens the palette over the page. */}
        <div onClick={onNavigate} className="mb-5">
          <CommandPaletteTrigger />
        </div>

        <nav aria-label="Main" className="space-y-0.5">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onNavigate}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex items-center gap-3 rounded-full px-3 py-2 text-sm font-medium transition-colors",
                  active
                    ? "bg-indigo-50 text-indigo-700"
                    : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950"
                )}
              >
                <item.icon
                  className={cn("size-4.5", active ? "text-indigo-600" : "text-zinc-400")}
                  aria-hidden
                />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-6 border-t border-zinc-200/80 pt-4">
          <Link
            href="/settings"
            onClick={onNavigate}
            className={cn(
              "flex items-center gap-3 rounded-full px-3 py-2 text-sm font-medium transition-colors",
              pathname === "/settings"
                ? "bg-indigo-50 text-indigo-700"
                : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950"
            )}
          >
            <Settings
              className={cn("size-4.5", pathname === "/settings" ? "text-indigo-600" : "text-zinc-400")}
              aria-hidden
            />
            Settings
          </Link>
        </div>
      </div>

      <div className="shrink-0 border-t border-zinc-200/80 p-3">
        <div className="flex items-center gap-3 rounded-full px-2 py-1.5">
          <span
            aria-hidden
            className="flex size-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-600 to-indigo-400 text-xs font-semibold text-white"
          >
            {initials(user.name)}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-zinc-900">{user.name}</p>
            <p className="truncate text-xs text-zinc-400">{user.email}</p>
          </div>
          <form action={logoutAction}>
            <SignOutButton />
          </form>
        </div>
      </div>
    </div>
  );
}

export function AppShell({
  user,
  children,
}: {
  user: { name: string; email: string };
  children: ReactNode;
}) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const openButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  // Mobile drawer: lock background scroll, move focus in, trap Tab, close on
  // Escape, and return focus to the trigger when it closes. Event-driven
  // setState is fine here — the effect body only touches the DOM.
  useEffect(() => {
    if (!drawerOpen) return;
    const trigger = openButtonRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDrawerOpen(false);
        return;
      }
      if (event.key !== "Tab") return;
      const container = drawerRef.current;
      if (!container) return;
      const focusable = Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR));
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      trigger?.focus();
    };
  }, [drawerOpen]);

  return (
    // Column on mobile (top bar above content), row from md up (sidebar beside
    // content) — otherwise the mobile top bar renders beside the page as a
    // stray left column.
    <div className="flex h-dvh flex-col overflow-hidden bg-zinc-50 md:flex-row">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-indigo-700 focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
      >
        Skip to main content
      </a>
      {/* Desktop sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-zinc-200/80 bg-white md:block">
        <SidebarContent user={user} />
      </aside>

      {/* Mobile drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <button
            type="button"
            aria-label="Close navigation"
            className="absolute inset-0 bg-zinc-950/40"
            onClick={() => setDrawerOpen(false)}
          />
          <div
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Navigation"
            className="absolute inset-y-0 left-0 w-72 bg-white shadow-xl"
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close navigation"
              className="absolute right-2 top-4 rounded-md p-2 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              <X className="size-5" aria-hidden />
            </button>
            <SidebarContent user={user} onNavigate={() => setDrawerOpen(false)} />
          </div>
        </div>
      )}

      {/* Mobile top bar */}
      <div className="flex h-14 shrink-0 items-center justify-between border-b border-zinc-200 bg-white px-4 md:hidden">
        <Link href="/dashboard" className="inline-flex items-center gap-2">
          <LogoMark />
          <span className="text-[15px] font-semibold tracking-tight text-zinc-950">
            Interview<span className="text-indigo-600">OS</span>
          </span>
        </Link>
        <div className="flex items-center gap-0.5">
          <Link
            href="/interviews/new"
            aria-label="Create interview"
            className="rounded-md p-2 text-zinc-600 transition-colors hover:bg-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            <Plus className="size-5" aria-hidden />
          </Link>
          <CommandPaletteTrigger variant="icon" />
          <button
            ref={openButtonRef}
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open navigation"
            aria-expanded={drawerOpen}
            aria-haspopup="dialog"
            className="rounded-md p-2 text-zinc-600 transition-colors hover:bg-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            <Menu className="size-5" aria-hidden />
          </button>
        </div>
      </div>

      {/* Main */}
      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        <main id="main-content" tabIndex={-1} className="min-h-0 min-w-0 flex-1 overflow-hidden outline-none">
          <div className="h-full overflow-y-auto">{children}</div>
        </main>
      </div>

      <CommandPalette />
    </div>
  );
}
