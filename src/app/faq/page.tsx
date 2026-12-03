import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Logo } from "@/components/logo";
import { buttonClasses } from "@/components/ui/button";
import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/ui/page-header";
import { faqEntryId } from "@/lib/faq-slug";
import { breadcrumbJsonLd, faqPageJsonLd } from "@/lib/structured-data";

/**
 * The help centre is deliberately public: it answers the questions a visitor
 * has before signing up (what this is, how scoring works, what happens to
 * their data), so gating it behind the app shell only hid the page from the
 * people who needed it. It keeps the landing page's light chrome instead of
 * the signed-in sidebar.
 */

export const metadata: Metadata = {
  title: "Interview Practice FAQ",
  description:
    "Answers about InterviewOS: creating interviews, AI scoring, voice mock sessions, debriefs, privacy, and how your practice history is stored.",
  alternates: { canonical: "/faq" },
  openGraph: {
    title: "Interview Practice FAQ",
    description:
      "How InterviewOS generates questions, scores answers, runs voice mocks, and protects your data.",
    url: "/faq",
  },
};

const FAQ_GROUPS: { heading: string; items: { q: string; a: string }[] }[] = [
  {
    heading: "Getting started",
    items: [
      {
        q: "What is InterviewOS?",
        a: "InterviewOS is an interview practice workspace. You tell it about the job you're targeting — the role (for example \"Security Engineer\"), your experience level, the company, company type, interview type, and optionally the job description — and it generates realistic interview questions you can practice against. After you submit an answer, it scores your response and gives you feedback so you can sharpen your delivery before the real thing.",
      },
      {
        q: "How do I start a practice session?",
        a: "Click \"Create Interview\" in the sidebar. Fill in your target job — job role and experience level are required; company, company type, interview type, and a pasted job description add context. You can also add your resume (PDF), GitHub profile, and projects so questions reference what you've actually built. Choose 10, 15, or 20 questions, and generate. Open the interview from \"My Interviews\" and start answering each question one at a time.",
      },
      {
        q: "What roles can I practice?",
        a: "Any role you can type. Roles are freeform text, so you can practice for a Security Engineer, Frontend Engineer, Product Manager, Data Scientist, or any other title. Adding an experience level, interview type, company, and job description makes the questions more specific to what you'll actually face.",
      },
      {
        q: "Is there a keyboard shortcut to jump around the app?",
        a: "Yes. After you sign in, press Ctrl+K (Windows/Linux) or ⌘K (macOS) anywhere in the app to open the command palette. From there you can jump to Dashboard, My Interviews, Mock History, Settings, Privacy & data, FAQ, or start a new interview without using the sidebar.",
      },
    ],
  },
  {
    heading: "History, data & limits",
    items: [
      {
        q: "Where is my practice history stored?",
        a: "Everything is stored in the app's database and tied to your account. Each interview you create is saved, along with its generated questions and every answer you submit. Your dashboard shows your most recent interviews, \"My Interviews\" lists them all with progress, and inside each interview you can review your past attempts and scores per question.",
      },
      {
        q: "How can I see my previous answers and scores?",
        a: "Open an interview from \"My Interviews\" and select a question. There you'll see its status (not started, practiced, or skipped) and your previous attempts with the score you received each time. The dashboard also shows progress per interview at a glance.",
      },
      {
        q: "Is there a limit on interviews, questions, or attempts?",
        a: "There is no cap on how many questions you practice or attempts you save. To keep the AI fast for everyone, a few server actions are limited per user per hour — for example up to 10 interview generations, 20 mock session starts, 60 answer evaluations, and 15 debriefs. If you hit a limit you'll see how long to wait; your saved data is never affected.",
      },
      {
        q: "Can I delete an interview?",
        a: "Yes. Open the \"⋯\" menu on any interview card (on the My Interviews page or inside the interview) and choose \"Delete interview\". This removes the interview, its questions, and its practice history. It can't be undone.",
      },
      {
        q: "How do I download my data or delete my account?",
        a: "Go to Settings → Privacy & data. \"Download my data\" exports a JSON file with your profile, interviews, attempts, and mock sessions. \"Delete my account\" permanently removes your user row and cascaded practice data after you confirm your email and password. You can also contact us via the Contact page if you cannot log in.",
      },
    ],
  },
  {
    heading: "Voice mock interviews & debriefs",
    items: [
      {
        q: "How does the AI mock interview work?",
        a: "Open any generated interview and press \"Practice aloud\". After a quick microphone check, an AI interviewer asks your questions out loud, listens to your spoken answers, and reacts with live follow-ups — one question at a time. Speech recognition and voice playback run entirely in your browser; your audio is never recorded or uploaded, only the text transcript is saved. You can also type answers at any point if you'd rather not speak.",
      },
      {
        q: "What is the debrief and how is my score calculated?",
        a: "When a mock interview ends, InterviewOS reviews your saved transcript and produces a debrief: an overall practice score plus a breakdown across six dimensions — technical depth, communication, structure, relevance, project knowledge, and problem solving — along with strengths, weaknesses, your strongest and weakest answers, and a recommended practice list. Scores reflect that practice session only; they are not a prediction of interview outcomes.",
      },
      {
        q: "Can I review past mock interviews?",
        a: "Yes. Every completed session is saved under \"Mock History\" in the sidebar, with its score, transcript, and full debrief. You can re-practice the same interview anytime, and unfinished mock sessions resume exactly where you left off.",
      },
      {
        q: "How do I delete a mock session?",
        a: "Open Mock History and use the trash icon on a session row. Deletion removes the transcript and debrief permanently. Your written interview practice is separate — deleting a mock does not delete the underlying interview question set.",
      },
      {
        q: "Which browser should I use for voice practice?",
        a: "Chrome or Edge on desktop give the best voice-recognition experience. Safari and Firefox often lack speech recognition; the mock interview still works — you'll type answers in a text box and the session is scored the same way.",
      },
    ],
  },
  {
    heading: "Scoring, AI & privacy",
    items: [
      {
        q: "How does the AI score my answers?",
        a: "When you submit an answer, the AI evaluates it against the question and the role you're targeting, returning a score along with feedback on what went well and what to improve. Every submission is stored as an attempt so you can track improvement over time.",
      },
      {
        q: "What happens if the AI isn't available?",
        a: "InterviewOS falls back to a built-in question bank and a deterministic evaluator, so you can keep practicing even when the AI service isn't reachable or isn't configured. Your interviews and history are never lost, and the app always tells you which mode produced your feedback.",
      },
      {
        q: "Who can see my data?",
        a: "Only you. Every interview, question, and answer is scoped to your account, and all pages and API routes check that you're signed in before showing or modifying anything. Signing out protects the same session everywhere in the app.",
      },
    ],
  },
];

const FAQ_ITEMS = FAQ_GROUPS.flatMap((group) => group.items);

export default function FaqPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-[#fbfcfe]">
      <JsonLd
        data={[
          faqPageJsonLd(FAQ_ITEMS),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "FAQ", path: "/faq" },
          ]),
        ]}
      />
      <header className="border-b border-zinc-200/70 bg-[#fbfcfe]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between gap-4 px-6">
          <Logo href="/" />
          <nav aria-label="Primary" className="flex items-center gap-2">
            <Link href="/login" className={buttonClasses({ variant: "ghost" })}>
              Log in
            </Link>
            <Link href="/signup" className={buttonClasses()}>
              Start practicing
            </Link>
          </nav>
        </div>
      </header>

      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 outline-none sm:px-8 sm:py-16"
      >
        <PageHeader
          align="center"
          eyebrow="Help center"
          title="Frequently asked questions"
          description="Everything you need to know about practicing, your history, and how your data is handled."
        />

        <div className="mt-10 space-y-8">
          {FAQ_GROUPS.map((group) => (
            <section
              key={group.heading}
              aria-labelledby={group.heading.replace(/\s+/g, "-").toLowerCase()}
            >
              <h2
                id={group.heading.replace(/\s+/g, "-").toLowerCase()}
                className="mb-3 px-1 text-xs font-semibold uppercase tracking-[0.12em] text-zinc-400"
              >
                {group.heading}
              </h2>
              <div className="space-y-3">
                {group.items.map((item) => (
                  <details
                    key={item.q}
                    id={faqEntryId(item.q)}
                    className="group scroll-mt-24 rounded-2xl border border-zinc-200 bg-white shadow-[0_1px_2px_rgba(16,21,40,.05),0_8px_24px_-16px_rgba(16,21,40,.14)] transition-colors open:border-indigo-200"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 py-4 text-left select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500 [&::-webkit-details-marker]:hidden">
                      <span className="text-[15px] font-semibold text-zinc-900">{item.q}</span>
                      <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-zinc-500 transition-colors group-open:bg-indigo-50 group-open:text-indigo-600">
                        <ChevronDown className="size-4 transition-transform group-open:rotate-180" aria-hidden />
                      </span>
                    </summary>
                    <div className="px-5 pb-5">
                      <p className="text-[15px] leading-relaxed text-zinc-600">{item.a}</p>
                    </div>
                  </details>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50 via-white to-violet-50 p-6 text-center sm:p-8">
          <h2 className="text-lg font-semibold text-zinc-950">Still have questions?</h2>
          <p className="mx-auto mt-1.5 max-w-md text-[15px] leading-relaxed text-zinc-500">
            The best way to see how it works is to try it — create an interview for the role you&rsquo;re
            targeting and practice a question.
          </p>
          <Link href="/interviews/new" className={buttonClasses({ size: "lg", className: "mt-5" })}>
            Create an interview <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </main>

      <footer className="border-t border-zinc-200 bg-white">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-zinc-500 sm:flex-row">
          <div className="flex flex-col items-center gap-2 sm:items-start">
            <Logo href="/" />
            <p>AI-powered interview practice built around the job you actually want.</p>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <Link href="/" className="font-medium text-zinc-600 transition-colors hover:text-zinc-950">
              Home
            </Link>
            <Link href="/faq" className="font-medium text-indigo-600 transition-colors hover:text-indigo-500">
              FAQ
            </Link>
            <Link href="/privacy" className="font-medium text-zinc-600 transition-colors hover:text-zinc-950">
              Privacy
            </Link>
            <Link href="/terms" className="font-medium text-zinc-600 transition-colors hover:text-zinc-950">
              Terms
            </Link>
            <Link href="/signup" className="font-medium text-zinc-600 transition-colors hover:text-zinc-950">
              Start practicing
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
