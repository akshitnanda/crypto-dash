import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Cloud,
  DatabaseZap,
  Github,
  ShieldCheck,
} from "lucide-react";
import { Card } from "@/src/components/ui/card";
import { StatusPill } from "@/src/components/ui/status-pill";

const highlights = [
  {
    title: "Dashboard-first UX",
    description:
      "Search, sort, favorites, movers, and a fast detail workflow built for demoing actual product behavior.",
    icon: BarChart3,
  },
  {
    title: "Clean service boundary",
    description:
      "Route handlers normalize third-party data so the UI stays stable even if the provider changes later.",
    icon: DatabaseZap,
  },
  {
    title: "AWS-ready shape",
    description:
      "The current split already maps well to edge hosting, API layers, caching, and persistent user data.",
    icon: Cloud,
  },
];

const demoChecklist = [
  "Open the live dashboard and sort by market cap, price, or 24h change.",
  "Star a few coins to prove local watchlist persistence.",
  "Click any row to inspect the detail panel and chart.",
  "Open a dedicated asset route to show the architecture has room to grow.",
];

export default function Home() {
  return (
    <main className="min-h-screen">
      <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <section className="grid gap-6 xl:grid-cols-[minmax(0,1.45fr)_24rem]">
          <Card className="overflow-hidden p-6 sm:p-8">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-200/50 to-transparent" />
            <div className="relative space-y-6">
              <div className="flex flex-wrap gap-3">
                <StatusPill tone="success">GitHub-ready MVP</StatusPill>
                <StatusPill tone="neutral">Demo landing page</StatusPill>
              </div>

              <div className="space-y-4">
                <p className="text-sm uppercase tracking-[0.28em] text-cyan-100/70">
                  Pulse Ledger
                </p>
                <h1 className="max-w-4xl text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                  A polished crypto tracker you can demo, push to GitHub, and grow into
                  a cloud deployment exercise.
                </h1>
                <p className="max-w-3xl text-base leading-7 text-slate-300 sm:text-lg">
                  The app is already structured like a real small product: typed models,
                  route handlers, a fallback data path, reusable UI pieces, and a clean
                  story for the next AWS phase.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="/dashboard"
                  className="inline-flex items-center gap-2 rounded-2xl border border-cyan-200/30 bg-cyan-200/12 px-5 py-3 text-sm font-medium text-cyan-50 transition hover:bg-cyan-200/18"
                >
                  Open live dashboard
                  <ArrowRight size={16} />
                </Link>
                <Link
                  href="/coin/bitcoin"
                  className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.08] px-5 py-3 text-sm font-medium text-white transition hover:border-cyan-200/30 hover:bg-cyan-200/10"
                >
                  Open coin detail route
                  <ArrowRight size={16} />
                </Link>
                <a
                  href="https://github.com/new"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.08] px-5 py-3 text-sm font-medium text-white transition hover:border-cyan-200/30 hover:bg-cyan-200/10"
                >
                  Create GitHub repo
                  <Github size={16} />
                </a>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="rounded-2xl border border-emerald-300/10 bg-emerald-300/10 p-2 text-emerald-100">
                  <ShieldCheck size={18} />
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-400">
                    Demo flow
                  </p>
                  <h2 className="mt-1 text-xl font-semibold text-white">
                    What to show first
                  </h2>
                </div>
              </div>

              <div className="space-y-3">
                {demoChecklist.map((item) => (
                  <div
                    key={item}
                    className="rounded-3xl border border-white/8 bg-slate-950/35 px-4 py-3 text-sm leading-6 text-slate-300"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </section>

        <section className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {highlights.map((item) => {
            const Icon = item.icon;

            return (
              <Card key={item.title} className="p-5">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="rounded-2xl border border-cyan-300/10 bg-cyan-300/10 p-3 text-cyan-100">
                      <Icon size={18} />
                    </div>
                    <h2 className="text-lg font-semibold text-white">{item.title}</h2>
                  </div>
                  <p className="text-sm leading-7 text-slate-300">{item.description}</p>
                </div>
              </Card>
            );
          })}
        </section>
      </div>
    </main>
  );
}
