'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import SceneCanvas from './SceneCanvas';

const layers = [
  { name: 'Hero / Airflow Shell', depth: 'Group', accent: true },
  { name: 'AI Voice Field', depth: 'Frame' },
  { name: 'Shadow Catcher', depth: 'Layer' },
  { name: 'Spec Highlights', depth: 'Variant' },
];

const specs = [
  { label: 'Adaptive ANC', value: 'Auto-tunes in 120ms' },
  { label: 'Spatial Canvas', value: 'Head tracked 360° audio.' },
  { label: 'Lifeline Battery', value: '36h w/ neural charging case.' },
];

export default function HeroStage() {
  const renderLayers = useMemo(
    () =>
      layers.map((layer, index) => (
        <motion.button
          key={layer.name}
          className={`group flex items-center justify-between rounded-xl border border-white/5 px-4 py-3 text-left transition-colors duration-200 ${
            layer.accent
              ? 'bg-gradient-to-r from-accent/20 via-accent/5 to-transparent text-white'
              : 'hover:bg-white/5 text-slate-200'
          }`}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 + index * 0.08, duration: 0.4 }}
        >
          <span className="text-sm font-medium tracking-tight">{layer.name}</span>
          <span className="text-xs uppercase tracking-[0.2em] text-slate-400">
            {layer.depth}
          </span>
        </motion.button>
      )),
    []
  );

  return (
    <section className="relative mx-auto flex w-full max-w-[1200px] flex-1 flex-col gap-6 px-6 py-16 md:px-10 lg:py-20">
      <motion.div
        className="flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-slate-300"
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <span className="h-2 w-2 rounded-full bg-emerald-400" />
        Live Prototype
      </motion.div>

      <div className="glass-panel grid min-h-[560px] grid-cols-1 gap-6 rounded-[32px] p-6 shadow-soft backdrop-blur-3xl lg:grid-cols-[280px_minmax(0,1fr)_300px] lg:p-8">
        <aside className="hidden flex-col gap-3 text-sm text-slate-200 lg:flex">
          <div className="flex items-center justify-between text-xs uppercase tracking-[0.28em] text-slate-400">
            <span>Layers</span>
            <span>⌘L</span>
          </div>
          <div className="flex flex-col gap-2">{renderLayers}</div>
          <div className="mt-auto rounded-2xl bg-white/5 px-4 py-5 text-xs leading-6 text-slate-300">
            Drag the stage, or press <span className="font-semibold text-white">Shift</span> to
            duplicate design elements in the AI playground.
          </div>
        </aside>

        <div className="relative flex min-h-[400px] items-center justify-center overflow-hidden rounded-[28px] border border-white/10 bg-slate-900/35 shadow-soft">
          <div className="pointer-events-none absolute inset-12 rounded-[24px] border border-dashed border-white/20 backdrop-blur-lg" />
          <div className="pointer-events-none absolute -left-20 top-1/3 hidden h-32 w-32 rounded-full bg-accent-soft blur-3xl lg:block" />
          <div className="pointer-events-none absolute -right-16 top-8 hidden h-40 w-40 rounded-full bg-cyan-400/10 blur-3xl lg:block" />
          <div className="absolute left-6 top-6 flex items-center gap-3 rounded-full bg-white/10 px-4 py-2 text-xs font-medium uppercase tracking-[0.3em] text-slate-100 backdrop-blur-xl">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            Real-time Render
          </div>
          <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white/5 px-4 py-3 text-xs text-slate-200 backdrop-blur-xl">
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-accent/30 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.24em] text-slate-100">
                AI Sculpt
              </span>
              <span className="font-semibold text-white">Aurora Air Buds Prototype</span>
            </div>
            <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-slate-400">
              <span>Perspective</span>
              <span>1/60</span>
              <span>Synced</span>
            </div>
          </div>

          <motion.div
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <SceneCanvas />
          </motion.div>
        </div>

        <aside className="hidden flex-col gap-4 text-sm text-slate-200 lg:flex">
          <div className="flex items-center justify-between text-xs uppercase tracking-[0.28em] text-slate-400">
            <span>Inspector</span>
            <span>⌘I</span>
          </div>
          <div className="flex flex-col gap-3 rounded-2xl border border-white/5 bg-white/5 px-4 py-5">
            <span className="text-xs uppercase tracking-[0.3em] text-slate-400">Surface</span>
            <div className="flex items-center justify-between text-sm">
              <span>Material</span>
              <span className="font-medium text-white">Liquid Pearl</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span>Sheen</span>
              <span className="font-medium text-white">72%</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span>Ambient</span>
              <span className="font-medium text-white">City Neon</span>
            </div>
            <div className="mt-4 h-[1px] bg-white/10" />
            <span className="text-xs uppercase tracking-[0.3em] text-slate-400">AI Blend</span>
            <div className="flex items-center justify-between text-sm">
              <span>Mode</span>
              <span className="font-medium text-white">Adaptive</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span>Latency</span>
              <span className="font-medium text-white">5ms</span>
            </div>
          </div>

          <div className="grid gap-3">
            {specs.map((spec, index) => (
              <motion.div
                key={spec.label}
                className="rounded-2xl border border-white/5 bg-white/5 px-4 py-4"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.08, duration: 0.35 }}
              >
                <span className="text-xs uppercase tracking-[0.3em] text-slate-400">
                  {spec.label}
                </span>
                <p className="mt-2 text-sm text-slate-100">{spec.value}</p>
              </motion.div>
            ))}
          </div>
        </aside>
      </div>

      <motion.div
        className="flex flex-col gap-3 rounded-3xl border border-white/10 bg-white/5 p-6 text-slate-200 shadow-soft backdrop-blur-3xl md:flex-row md:items-center md:justify-between"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.45 }}
      >
        <div>
          <h2 className="text-lg font-semibold text-white md:text-xl">
            Sync the AeroBuds prototype into your product UI.
          </h2>
          <p className="text-sm text-slate-300 md:text-base">
            Export responsive scenes, tweak materials, and let the AI acoustics engine tune itself
            to your listeners.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <button className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition hover:drop-shadow-glow">
            Launch in Figma
          </button>
          <button className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white/80 transition hover:bg-white/10">
            Download Scene
          </button>
        </div>
      </motion.div>
    </section>
  );
}
