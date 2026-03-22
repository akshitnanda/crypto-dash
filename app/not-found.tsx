import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-xl rounded-[28px] border border-white/10 bg-white/[0.055] p-8 text-center shadow-[0_24px_80px_rgba(2,6,23,0.34)] backdrop-blur-xl">
        <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Not found</p>
        <h1 className="mt-3 text-3xl font-semibold text-white">
          That coin view does not exist.
        </h1>
        <p className="mt-4 text-sm leading-7 text-slate-300">
          Head back to the dashboard to choose one of the supported assets.
        </p>
        <Link
          href="/dashboard"
          className="mt-6 inline-flex rounded-2xl border border-white/10 bg-white/[0.08] px-4 py-3 text-sm font-medium text-white transition hover:border-cyan-200/30 hover:bg-cyan-200/10"
        >
          Return to dashboard
        </Link>
      </div>
    </main>
  );
}
