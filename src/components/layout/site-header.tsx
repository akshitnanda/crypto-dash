import { CloudUpload, LayoutDashboard, ServerCog } from "lucide-react";
import { Card } from "@/src/components/ui/card";
import { StatusPill } from "@/src/components/ui/status-pill";

const stackItems = [
  {
    title: "Frontend",
    description: "Next.js App Router, TypeScript, Tailwind CSS, and a lightweight chart layer.",
    icon: LayoutDashboard,
  },
  {
    title: "Backend",
    description: "Route handlers normalize CoinGecko data and provide a safe fallback path.",
    icon: ServerCog,
  },
  {
    title: "AWS Path",
    description: "Later this can map cleanly to CloudFront, Lambda, API Gateway, and DynamoDB.",
    icon: CloudUpload,
  },
];

export function SiteHeader() {
  return (
    <header className="mb-6 grid gap-6 xl:grid-cols-[minmax(0,1.45fr)_24rem]">
      <Card className="overflow-hidden p-6 sm:p-8">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-200/50 to-transparent" />
        <div className="relative space-y-6">
          <StatusPill tone="success">Portfolio MVP</StatusPill>
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.28em] text-cyan-100/70">
              Pulse Ledger
            </p>
            <div className="space-y-3">
              <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                A practical crypto tracker with room to grow into a real cloud deployment.
              </h1>
              <p className="max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
                This MVP keeps the architecture simple: one dashboard, typed API
                models, route handlers for normalization, and a local fallback so
                development does not stall when the external API does.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 text-sm text-slate-200">
            <span className="rounded-full border border-white/10 bg-white/[0.08] px-4 py-2">
              Searchable + sortable market table
            </span>
            <span className="rounded-full border border-white/10 bg-white/[0.08] px-4 py-2">
              Favorites with local persistence
            </span>
            <span className="rounded-full border border-white/10 bg-white/[0.08] px-4 py-2">
              Chart + detail view + fallback mode
            </span>
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <div className="space-y-4">
          <p className="text-sm uppercase tracking-[0.24em] text-slate-400">
            MVP Shape
          </p>
          <div className="space-y-4">
            {stackItems.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-3xl border border-white/8 bg-slate-950/35 p-4"
                >
                  <div className="mb-3 flex items-center gap-3">
                    <div className="rounded-2xl border border-cyan-300/10 bg-cyan-300/10 p-2 text-cyan-100">
                      <Icon size={18} />
                    </div>
                    <h2 className="font-medium text-white">{item.title}</h2>
                  </div>
                  <p className="text-sm leading-6 text-slate-300">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </Card>
    </header>
  );
}
