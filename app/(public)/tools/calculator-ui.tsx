"use client";

import Link from "next/link";
import type { ReactNode } from "react";

export const money = (amount: number) => amount.toLocaleString("en-US", { style: "currency", currency: "USD" });

export function NumberField({ label, value, onChange, max = 100000000, step = 1 }: {
  label: string; value: number; onChange: (value: number) => void; max?: number; step?: number;
}) {
  return <label className="block space-y-2 text-sm text-slate-700">
    <span>{label}</span>
    <input type="number" min={0} max={max} step={step} value={value}
      onChange={e => onChange(Math.min(max, Math.max(0, Number(e.target.value) || 0)))}
      className="w-full rounded-lg border border-slate-300 bg-white p-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-400 tabular-nums" />
  </label>;
}

export function Result({ label, value, detail }: { label: string; value: string; detail?: string }) {
  return <div className="rounded-xl border border-slate-200 bg-white p-4">
    <p className="text-sm text-slate-600">{label}</p>
    <p className="mt-2 text-xl sm:text-2xl font-semibold text-teal-800 break-words tabular-nums">{value}</p>
    {detail && <p className="mt-2 text-xs text-slate-600">{detail}</p>}
  </div>;
}

export function ToolPage({ title, intro, children, article }: { title: string; intro: string; children: ReactNode; article: ReactNode }) {
  return <div className="min-h-screen bg-transparent text-slate-900">
      <main className="workspace space-y-8">
      <header><h1>{title}</h1><p>{intro}</p></header>
      {children}
      <article className="max-w-4xl mx-auto space-y-4 text-slate-700 leading-relaxed text-sm sm:text-base">{article}<p><Link className="text-teal-800 underline" href="/methodology">Calculation methods and sources →</Link></p></article>
    </main>

  </div>;
}
