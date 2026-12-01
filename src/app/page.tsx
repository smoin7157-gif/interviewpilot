import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import {
  ArrowRight,
  FileQuestion,
  ListChecks,
  MessagesSquare,
  Mic,
  ShieldCheck,
  Sparkles,
  Target,
  UserRound,
  Zap,
} from "lucide-react";
import { getSessionUser } from "@/lib/auth";
import { Logo } from "@/components/logo";
import { LandingDemoLazy as LandingDemo } from "@/components/client-loaders";
import { AccountDeletedBanner } from "@/components/account-deleted-banner";
import { LandingLegalLinks } from "@/components/landing-legal-links";
import { LandingNav } from "@/components/landing-nav";
import { buttonClasses } from "@/components/ui/button";
import { JsonLd } from "@/components/json-ld";
import {
  organizationJsonLd,
  softwareApplicationJsonLd,
  websiteJsonLd,
} from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "AI Interview Practice & Mock Interviews",
  description:
    "Generate role-specific interview questions, practice with AI feedback on every answer, and run spoken mock interviews with scored debriefs—free to start.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "AI Interview Practice & Mock Interviews",
    description:
      "Generate role-specific interview questions, practice with AI feedback on every answer, and run spoken mock interviews with scored debriefs.",
    url: "/",
  },
};

const features = [
  {
    icon: Target,
    title: "Role-specific questions",
    body: "Questions tailored to the job you're targeting — your role, experience level, interview type, and the actual job description when you have one.",
    tag: "01",
  },
  {
    icon: Mic,
    title: "Voice mock interviews",
    body: "Practice aloud with an AI interviewer that asks live follow-ups — just like the real thing, in your browser.",
    tag: "02",
  },
  {
    icon: Sparkles,
    title: "Scored debriefs",
    body: "Every mock ends with a score across six dimensions, strengths, gaps, and exactly what to practice next.",
    tag: "03",
  },
];

const steps = [
  {
    icon: UserRound,
    step: "01",
    title: "Pick your role",
    body: "Tell us the job you're preparing for — role, experience level, company type, interview type, and optionally the job description.",
  },
  {
    icon: Sparkles,
    step: "02",
    title: "Generate the interview",
    body: "We build a realistic question set with context for each question and suggested answers.",
  },
  {
    icon: FileQuestion,
    step: "03",
    title: "Practice and get feedback",
    body: "Answer out loud in a voice mock or in writing, compare with the suggestion, and get specific feedback on every answer.",
  },
  {
    icon: ListChecks,
    step: "04",
    title: "Review your debrief",
    body: "Finish with a scored debrief — strengths, gaps, and a recommended practice list — saved to your history.",
  },
];

const trust = [
  {
    icon: Zap,
    title: "Built for the role",
    body: "Every question is generated around the exact job you're walking into — not generic lists.",
  },
  {
    icon: Mic,
    title: "Speak your answers",
    body: "Run full spoken mock interviews in your browser — audio never leaves your device.",
  },
  {
    icon: MessagesSquare,
    title: "Feedback that lands",
    body: "Each answer gets scored with strengths, what's missing, and what to say differently.",
  },
  {
    icon: ShieldCheck,
    title: "Your practice stays yours",
    body: "Sessions are private to your account, and everything you answer is stored only for you.",
  },
];

export default async function Home() {
  const user = await getSessionUser();
  const primaryHref = user ? "/dashboard" : "/signup";
  const primaryLabel = user ? "Open your dashboard" : "Start practicing";

  return (
    <div className="flex min-h-dvh flex-col bg-[#fbfcfe]">
      <Suspense fallback={null}>
        <AccountDeletedBanner />
      </Suspense>
      <JsonLd
        data={[organizationJsonLd(), websiteJsonLd(), softwareApplicationJsonLd()]}
      />
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-zinc-200/70 bg-[#fbfcfe]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6">
          <Logo href="/" />
          <LandingNav signedIn={Boolean(user)} />
        </div>
      </header>

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-20 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-indigo-700 focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
      >
        Skip to main content
      </a>

      <main id="main-content" tabIndex={-1} className="outline-none">
        {/* Hero */}
        <section className="relative overflow-hidden">
          {/* Ambient glow */}
          <div
            aria-hidden
            className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[820px] -translate-x-1/2 rounded-full opacity-60 blur-3xl"
            style={{
              background:
                "radial-gradient(closest-side, rgba(61,78,224,.14), rgba(110,92,245,.1), transparent)",
            }}
          />
          <div className="relative mx-auto flex max-w-6xl flex-col items-center px-6 pb-24 pt-20 text-center sm:pb-32 sm:pt-28">
            <span className="rise-in inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-1.5 text-[13px] font-semibold text-indigo-700">
              <Sparkles className="size-3.5 text-indigo-500" aria-hidden />
              AI-powered interview practice
            </span>
            <h1 className="rise-in rise-in-1 mt-7 max-w-4xl text-balance text-5xl font-extrabold leading-[1.04] tracking-[-0.035em] text-zinc-950 sm:text-[64px]">
              Practice your interview{" "}
              <span className="bg-gradient-to-r from-indigo-600 to-indigo-400 bg-clip-text text-transparent">
                before the real one.
              </span>
            </h1>
            <p className="rise-in rise-in-2 mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-zinc-500">
              Tell InterviewOS about the job you&rsquo;re targeting, then practice realistic questions —
              written or spoken aloud with an AI interviewer — with scored feedback and a debrief on
              every session.
            </p>
            <div className="rise-in rise-in-3 mt-10 flex flex-col items-center gap-3 sm:flex-row">
              <Link href={primaryHref} className={buttonClasses({ size: "lg" })}>
                {primaryLabel} <ArrowRight className="size-4" aria-hidden />
              </Link>
              <Link
                href="#how-it-works"
                className={buttonClasses({ size: "lg", variant: "outline" })}
              >
                See how it works
              </Link>
            </div>
            <div className="rise-in rise-in-4 mt-8 flex flex-wrap items-center justify-center gap-2 text-[13px] font-medium text-zinc-500">
              <span className="rounded-full border border-zinc-200 bg-white px-3.5 py-1.5 text-zinc-600 shadow-sm">
                Free to start
              </span>
              <span className="rounded-full border border-zinc-200 bg-white px-3.5 py-1.5 text-zinc-600 shadow-sm">
                Written + voice practice
              </span>
              <span className="rounded-full border border-zinc-200 bg-white px-3.5 py-1.5 text-zinc-600 shadow-sm">
                No credit card
              </span>
            </div>
          </div>
        </section>

        {/* Answer-first summary for search and AI overviews */}
        <section
          id="what-is-interviewos"
          className="scroll-mt-20 border-b border-zinc-200 bg-white"
          aria-labelledby="what-is-interviewos-heading"
        >
          <div className="mx-auto max-w-3xl px-6 py-14 sm:py-16">
            <h2
              id="what-is-interviewos-heading"
              className="text-center text-2xl font-bold tracking-[-0.02em] text-zinc-950 sm:text-3xl"
            >
              What is InterviewOS?
            </h2>
            <p className="mt-5 text-pretty text-lg leading-relaxed text-zinc-600">
              <strong className="font-semibold text-zinc-900">InterviewOS</strong> is a free-to-start
              web app for job interview practice. You enter the role you are interviewing for (and optional
              job description), and InterviewOS generates realistic questions. You can answer in writing
              and get AI feedback on each response, or run a spoken mock interview in your browser with
              live follow-ups and a scored debrief across six dimensions. It is an interview prep tool for
              candidates — not an ATS, resume scanner, or job-application automation product.{" "}
              <Link href="/faq" className="font-medium text-indigo-600 underline-offset-2 hover:underline">
                Read the FAQ
              </Link>{" "}
              for details on scoring, voice practice, and privacy.
            </p>
          </div>
        </section>

        {/* Trust strip */}
        <section className="border-y border-zinc-200 bg-white">
          <div className="mx-auto grid max-w-6xl gap-4 px-6 py-6 sm:grid-cols-2 lg:grid-cols-4">
            {trust.map((item) => (
              <div key={item.title} className="flex items-center gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <item.icon className="size-4.5" aria-hidden />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-zinc-900">{item.title}</p>
                  <p className="text-[13px] leading-snug text-zinc-500">{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Interactive sample */}
        <section id="sample" className="scroll-mt-20 border-b border-zinc-200 bg-white">
          <div className="mx-auto max-w-6xl px-6 py-24 sm:py-28">
            <div className="mx-auto max-w-2xl text-center">
              <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-indigo-600">
                See a real question
              </p>
              <h2 className="mt-4 text-balance text-4xl font-bold tracking-[-0.03em] text-zinc-950 sm:text-[44px] sm:leading-[1.08]">
                Every question comes with depth, not just a prompt.
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-zinc-500">
                Pick a role and open a sample the way you would in the workspace — why it matters, a
                strong answer to aim for, and the follow-ups that come next.
              </p>
            </div>
            <LandingDemo primaryHref={primaryHref} />
          </div>
        </section>

        {/* Features */}
        <section id="features" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-24 sm:py-28">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-indigo-600">
              Why InterviewOS
            </p>
            <h2 className="mt-4 text-balance text-4xl font-bold tracking-[-0.03em] text-zinc-950 sm:text-[44px] sm:leading-[1.08]">
              Your practice should look like the real interview.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-zinc-500">
              Generic question banks rehearse you for nothing in particular. InterviewOS builds
              each session around the job you actually want.
            </p>
          </div>

          <div className="mx-auto mt-16 grid max-w-4xl gap-6 md:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group relative overflow-hidden rounded-3xl border border-zinc-200 bg-white p-7 shadow-[0_1px_2px_rgba(16,21,40,.05),0_8px_24px_-16px_rgba(16,21,40,.14)] transition-all duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-[0_2px_4px_rgba(16,21,40,.04),0_24px_48px_-20px_rgba(61,78,224,.25)]"
              >
                <span className="font-display absolute right-5 top-5 text-sm font-bold tabular-nums text-zinc-200 transition-colors group-hover:text-indigo-200">
                  {feature.tag}
                </span>
                <div className="flex size-11 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-indigo-400 text-white shadow-[0_8px_16px_-8px_rgba(61,78,224,.6)]">
                  <feature.icon className="size-5" aria-hidden />
                </div>
                <h3 className="mt-6 text-lg font-bold tracking-[-0.02em] text-zinc-950">
                  {feature.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-zinc-500">{feature.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* How it works — dark panel */}
        <section id="how-it-works" className="scroll-mt-20 bg-[#0b1020]">
          <div className="mx-auto max-w-6xl px-6 py-24 sm:py-28">
            <div className="mx-auto max-w-2xl text-center">
              <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-[#9c8bff]">
                How it works
              </p>
              <h2 className="mt-4 text-balance text-4xl font-bold tracking-[-0.03em] text-white sm:text-[44px] sm:leading-[1.08]">
                From role to ready in four steps.
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-[#b8c0de]">
                No spreadsheets, no generic lists — just a focused session you can finish before the
                interview.
              </p>
            </div>

            <div className="mx-auto mt-16 grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((step) => (
                <div
                  key={step.step}
                  className="rounded-3xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-sm"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex size-10 items-center justify-center rounded-full bg-gradient-to-br from-indigo-600 to-indigo-400 font-display text-sm font-bold text-white">
                      {step.step}
                    </span>
                    <step.icon className="size-5 text-[#6e78a0]" aria-hidden />
                  </div>
                  <h3 className="mt-6 text-lg font-bold tracking-[-0.02em] text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[#b8c0de]">{step.body}</p>
                </div>
              ))}
            </div>

            <div className="mt-14 text-center">
              <Link href={primaryHref} className={buttonClasses({ size: "lg" })}>
                {user ? "Open your dashboard" : "Start practicing"}{" "}
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="mx-auto max-w-6xl px-6 py-24 sm:py-28">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-indigo-600">
              One account, every interview
            </p>
            <h2 className="mt-4 text-balance text-4xl font-bold tracking-[-0.03em] text-zinc-950 sm:text-[44px] sm:leading-[1.08]">
              The best time to practice was before the call. The second best is now.
            </h2>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link href={primaryHref} className={buttonClasses({ size: "lg" })}>
                {primaryLabel} <ArrowRight className="size-4" aria-hidden />
              </Link>
              <Link href="#how-it-works" className={buttonClasses({ size: "lg", variant: "outline" })}>
                Learn how it works
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 py-10 text-sm text-zinc-500 sm:flex-row">
          <div className="flex flex-col items-center gap-3 sm:items-start">
            <Logo href="/" />
            <p className="text-center text-zinc-500 sm:text-left">
              AI-powered interview practice built around the job you actually want.
            </p>
          </div>
          <nav
            aria-label="Footer"
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2"
          >
            <Link
              href="#sample"
              className="font-medium text-zinc-600 transition-colors hover:text-zinc-950"
            >
              See a sample
            </Link>
            <Link
              href="#features"
              className="font-medium text-zinc-600 transition-colors hover:text-zinc-950"
            >
              Why InterviewOS
            </Link>
            <Link
              href="#how-it-works"
              className="font-medium text-zinc-600 transition-colors hover:text-zinc-950"
            >
              How it works
            </Link>
            <Link
              href="/faq"
              className="font-medium text-zinc-600 transition-colors hover:text-zinc-950"
            >
              FAQ
            </Link>
            <Link
              href="/privacy"
              className="font-medium text-zinc-600 transition-colors hover:text-zinc-950"
            >
              Privacy
            </Link>
            <Link
              href="/terms"
              className="font-medium text-zinc-600 transition-colors hover:text-zinc-950"
            >
              Terms
            </Link>
            <LandingLegalLinks />
            {user ? (
              <Link
                href="/dashboard"
                className="font-medium text-indigo-600 transition-colors hover:text-indigo-500"
              >
                Dashboard
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  className="font-medium text-zinc-600 transition-colors hover:text-zinc-950"
                >
                  Log in
                </Link>
                <Link
                  href="/signup"
                  className="font-medium text-indigo-600 transition-colors hover:text-indigo-500"
                >
                  Start practicing
                </Link>
              </>
            )}
          </nav>
        </div>
      </footer>
    </div>
  );
}
