import HeroStage from "@/components/HeroStage";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col pb-20">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-6 px-6 pt-12 md:px-10 lg:pt-16">
        <header className="glass-panel flex items-center justify-between rounded-full px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-full bg-rose-500" />
              <span className="h-3 w-3 rounded-full bg-amber-400" />
              <span className="h-3 w-3 rounded-full bg-emerald-400" />
            </div>
            <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.3em] text-slate-200">
              Air Buds / Aurora.fig
            </span>
            <div className="hidden items-center gap-4 text-xs text-slate-300 md:flex">
              <button className="rounded-full border border-white/10 px-3 py-1 font-medium hover:bg-white/10">
                Inspect
              </button>
              <button className="rounded-full border border-white/10 px-3 py-1 font-medium hover:bg-white/10">
                Prototype
              </button>
              <button className="rounded-full border border-white/10 px-3 py-1 font-medium hover:bg-white/10">
                Share
              </button>
            </div>
          </div>
          <div className="flex items-center gap-3 text-xs text-slate-300">
            <span className="rounded-full bg-white/10 px-3 py-1 font-medium uppercase tracking-[0.3em]">
              Sync Cloud
            </span>
            <span>Team · 12 online</span>
            <div className="flex -space-x-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-slate-800 text-[10px] font-semibold text-white">
                AM
              </span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-slate-700 text-[10px] font-semibold text-white">
                NP
              </span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-white/20 text-[10px] font-semibold text-slate-900">
                +
              </span>
            </div>
          </div>
        </header>
      </div>

      <HeroStage />

      <section className="mx-auto mt-4 flex w-full max-w-[1200px] flex-col gap-6 px-6 md:flex-row md:px-10">
        <div className="glass-panel flex flex-1 flex-col gap-4 rounded-3xl px-6 py-6">
          <h3 className="text-lg font-semibold text-white">Aero Intelligence</h3>
          <p className="text-sm text-slate-300">
            Adaptive audio layers listen to your environment and boost clarity while keeping you
            present. Aurora learns how you move, mapping gestures into a spatial audio field that
            reacts with zero lag.
          </p>
          <div className="flex items-center gap-4 text-sm text-slate-200">
            <span className="rounded-full bg-accent/30 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.3em] text-white">
              Live
            </span>
            <span>Gesture aware · 128 adaptive nodes</span>
          </div>
        </div>

        <div className="glass-panel flex flex-1 flex-col gap-5 rounded-3xl px-6 py-6">
          <h3 className="text-lg font-semibold text-white">Launch Toolkit</h3>
          <ul className="grid gap-4 text-sm text-slate-200">
            <li className="flex items-start justify-between">
              <div>
                <p className="font-semibold text-white">Figma Auto Layout</p>
                <p className="text-slate-300">Drop the live scene into your UI components instantly.</p>
              </div>
              <span className="rounded-full border border-white/20 px-3 py-1 text-[11px] uppercase tracking-[0.3em]">
                Included
              </span>
            </li>
            <li className="flex items-start justify-between">
              <div>
                <p className="font-semibold text-white">WebGL Embed</p>
                <p className="text-slate-300">Ship the interactive stage to marketing with a single line.</p>
              </div>
              <span className="rounded-full border border-white/20 px-3 py-1 text-[11px] uppercase tracking-[0.3em]">
                Export
              </span>
            </li>
            <li className="flex items-start justify-between">
              <div>
                <p className="font-semibold text-white">AI Acoustic Mode</p>
                <p className="text-slate-300">De-noise and remaster voice focus with adaptive neural gain.</p>
              </div>
              <span className="rounded-full border border-white/20 px-3 py-1 text-[11px] uppercase tracking-[0.3em]">
                Beta
              </span>
            </li>
          </ul>
        </div>
      </section>
    </main>
  );
}
