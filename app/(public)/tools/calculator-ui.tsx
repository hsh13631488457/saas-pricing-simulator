"use client";

import Link from "next/link";
import type { ReactNode } from "react";

export const money = (amount: number) => amount.toLocaleString("en-US", { style: "currency", currency: "USD" });

export function NumberField({ label, value, onChange, max = 100000000, step = 1 }: {
  label: string; value: number; onChange: (value: number) => void; max?: number; step?: number;
}) {
  return <label className="block space-y-2 text-sm text-zinc-300">
    <span>{label}</span>
    <input type="number" min={0} max={max} step={step} value={value}
      onChange={e => onChange(Math.min(max, Math.max(0, Number(e.target.value) || 0)))}
      className="w-full rounded-lg border border-zinc-600 bg-slate-950 p-3 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-teal-400 tabular-nums" />
  </label>;
}

export function Result({ label, value, detail }: { label: string; value: string; detail?: string }) {
  return <div className="rounded-xl border border-zinc-700 bg-slate-950/60 p-4">
    <p className="text-sm text-zinc-400">{label}</p>
    <p className="mt-2 text-xl sm:text-2xl font-semibold text-teal-300 break-words tabular-nums">{value}</p>
    {detail && <p className="mt-2 text-xs text-zinc-400">{detail}</p>}
  </div>;
}

export function ToolPage({ title, intro, children, article }: { title: string; intro: string; children: ReactNode; article: ReactNode }) {
  return <div className="min-h-screen bg-slate-900 text-zinc-100">
    <header className="border-b border-zinc-800">
      <nav className="max-w-5xl mx-auto px-4 py-4 flex flex-wrap items-center gap-4 text-sm">
        <Link href="/" className="font-bold text-teal-300 text-lg">TrueProceeds</Link>
        <Link href="/" className="hover:text-teal-300">App proceeds</Link>
        <Link href="/tools/payment-fee-calculator" className="hover:text-teal-300">Payment fees</Link>
        <Link href="/tools/app-ad-revenue-calculator" className="hover:text-teal-300">Ad revenue</Link>
        <Link href="/blog" className="hover:text-teal-300">Guides</Link>
      </nav>
    </header>
    <main className="max-w-5xl mx-auto px-4 py-8 sm:py-12 space-y-8">
      <div className="space-y-3"><p className="text-xs tracking-widest font-semibold text-teal-300 uppercase">Free business calculator</p>
        <h1 className="text-3xl sm:text-4xl font-bold">{title}</h1>
        <p className="text-zinc-400 max-w-3xl leading-relaxed">{intro}</p>
        <p className="text-xs text-zinc-400">No login · Inputs stay in your browser · Illustrative estimates only</p>
      </div>
      {children}
      <article className="max-w-3xl space-y-4 text-zinc-300 leading-relaxed text-sm sm:text-base">{article}</article>
    </main>
    <footer className="border-t border-zinc-800 text-sm text-zinc-400 px-4 py-6 flex flex-wrap justify-center gap-4">
      <Link href="/">Home</Link><Link href="/blog">Guides</Link><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><Link href="/disclaimer">Disclaimer</Link>
    </footer>
  </div>;
}
