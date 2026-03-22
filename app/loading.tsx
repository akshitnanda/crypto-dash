export default function Loading() {
  return (
    <main className="min-h-screen">
      <div className="mx-auto max-w-[1440px] space-y-6 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <div className="grid gap-6 xl:grid-cols-[minmax(0,1.45fr)_24rem]">
          <div className="h-72 animate-pulse rounded-[28px] border border-white/10 bg-white/[0.055]" />
          <div className="h-72 animate-pulse rounded-[28px] border border-white/10 bg-white/[0.055]" />
        </div>
        <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="h-40 animate-pulse rounded-[28px] border border-white/10 bg-white/[0.055]"
            />
          ))}
        </div>
        <div className="grid gap-6 xl:grid-cols-[minmax(0,1.6fr)_24rem]">
          <div className="h-[620px] animate-pulse rounded-[28px] border border-white/10 bg-white/[0.055]" />
          <div className="space-y-6">
            <div className="h-72 animate-pulse rounded-[28px] border border-white/10 bg-white/[0.055]" />
            <div className="h-80 animate-pulse rounded-[28px] border border-white/10 bg-white/[0.055]" />
          </div>
        </div>
      </div>
    </main>
  );
}
