"use client";

import { useState } from "react";
import { money, NumberField, Result } from "../calculator-ui";
import { paymentFees } from "../formulas";

type Quote = { rate: number; fixed: number; monthly: number };

export default function Calculator() {
  const [price, setPrice] = useState(20);
  const [count, setCount] = useState(500);
  const [a, setA] = useState<Quote>({ rate: 2.9, fixed: 0.30, monthly: 0 });
  const [b, setB] = useState<Quote>({ rate: 2.5, fixed: 0.10, monthly: 49 });
  const results = [a, b].map(q => paymentFees(price, count, q.rate, q.fixed, q.monthly));
  const diff = results[0].fees - results[1].fees;
  const perPaymentDiff = price * (a.rate - b.rate) / 100 + a.fixed - b.fixed;
  const crossing = Math.abs(perPaymentDiff) > 1e-9 ? (b.monthly - a.monthly) / perPaymentDiff : -1;
  return <section className="grid lg:grid-cols-[minmax(0,480px)_minmax(0,1fr)] gap-4 sm:gap-6 items-start">
    <div className="space-y-5 rounded-2xl border border-zinc-700 bg-zinc-800/60 p-4 sm:p-5 min-w-0">
    <p className="text-xs uppercase tracking-widest font-semibold text-zinc-400">Configuration</p>
    <h2 className="font-semibold text-xl">Your monthly sales</h2>
    <div className="grid sm:grid-cols-2 gap-4">
      <NumberField label="Average payment (USD)" value={price} onChange={setPrice} step={0.01}/>
      <NumberField label="Successful payments per month" value={count} onChange={v => setCount(Math.floor(v))}/>
    </div>
    <div className="grid sm:grid-cols-2 gap-4">
      {([["Processor A", a, setA], ["Processor B", b, setB]] as const).map(([name, quote, set]) => <fieldset key={name} className="rounded-xl border border-zinc-700 p-4 space-y-3">
        <legend className="font-semibold px-2">{name}</legend>
        <NumberField label="Percentage fee (%)" value={quote.rate} onChange={rate => set({...quote, rate})} max={100} step={0.01}/>
        <NumberField label="Fixed fee per payment (USD)" value={quote.fixed} onChange={fixed => set({...quote, fixed})} step={0.01}/>
        <NumberField label="Monthly fee (USD)" value={quote.monthly} onChange={monthly => set({...quote, monthly})} step={0.01}/>
      </fieldset>)}
    </div>
    <p className="text-xs text-zinc-400">Default quotes are fictional examples, not live processor pricing.</p>
    </div>
    <div className="space-y-4 min-w-0" aria-live="polite">
      <h2 className="text-xs uppercase tracking-widest font-semibold text-zinc-400">Estimated results</h2>
      <Result label="Monthly fee difference" value={money(Math.abs(diff))} detail={Math.abs(diff) < 0.005 ? "Both quotes cost the same at this volume." : `Processor ${diff > 0 ? "B" : "A"} costs less at this volume.`}/>
      <div className="grid sm:grid-cols-2 gap-3">{results.map((r, i) => <div key={i} className="rounded-xl border border-zinc-700 bg-zinc-800/60 p-4 space-y-2 min-w-0">
        <h3 className="font-semibold">Processor {i === 0 ? "A" : "B"}</h3>
        <p className="text-sm text-zinc-400 flex flex-wrap justify-between gap-x-2">Gross sales <span className="text-zinc-100 break-all">{money(r.gross)}</span></p>
        <p className="text-sm text-zinc-400 flex flex-wrap justify-between gap-x-2">Fees <span className="text-orange-300 break-all">{money(r.fees)}</span></p>
        <p className="text-sm text-zinc-400 flex flex-wrap justify-between gap-x-2">Effective fee <span className="text-zinc-100 break-all">{r.effectiveRate === null ? "N/A" : r.effectiveRate.toFixed(2) + "%"}</span></p>
        <p className="text-sm text-zinc-400">Estimated proceeds</p>
        <p className="text-xl font-bold text-teal-300 tabular-nums break-words">{money(r.proceeds)}</p>
      </div>)}</div>
      <p className="text-sm text-zinc-300 rounded-xl border border-zinc-700 bg-zinc-800/60 p-4">{crossing >= 0 && Number.isFinite(crossing) ? `Cost crossover: approximately ${crossing.toLocaleString("en-US", {maximumFractionDigits: 1})} payments per month at this average payment size.` : "No positive-volume crossover for these quotes at this average payment size."}</p>
    </div>
  </section>;
}
