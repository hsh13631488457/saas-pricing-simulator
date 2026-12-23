"use client";

import { useUsage } from "../../usage";
import { Summary, Jump } from "../../summary";
import { useState } from "react";
import { money, NumberField } from "../calculator-ui";
import { paymentFees } from "../formulas";

import { PRESETS, selectPreset, providerName, type Selection, type PresetId } from "./presets";

export default function Calculator() {
  const [price, setPrice] = useState(20);
  const [count, setCount] = useState(500);
  const [a, setA] = useState<Selection>(() => selectPreset("stripe"));
  const [b, setB] = useState<Selection>(() => selectPreset("paypal-checkout"));
  const results = [a, b].map(q => paymentFees(price, count, q.rate, q.fixed, q.monthly));
  const track = useUsage("payment_fee", [price, count, a, b],
    price > 0 && count > 0 && results.every(r => Number.isFinite(r.proceeds)),
    a.preset !== b.preset ? [a.preset, b.preset].sort().join("_") : undefined);
  const diff = results[0].fees - results[1].fees;
  const labels = [a, b].map((q, i) => {
    const name = providerName(q.preset);
    return a.preset === b.preset || q.preset === "custom" ? `${name} ${i === 0 ? "A" : "B"}` : name;
  });
  const perPaymentDiff = price * (a.rate - b.rate) / 100 + a.fixed - b.fixed;
  const crossing = Math.abs(perPaymentDiff) > 1e-9 ? (b.monthly - a.monthly) / perPaymentDiff : -1;
  return <><Jump label="Monthly difference" value={money(Math.abs(diff))}/><section className="grid lg:grid-cols-[minmax(0,480px)_minmax(0,1fr)] gap-4 sm:gap-6 items-start">
    <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 min-w-0">
    <h2 className="font-semibold text-xl">Your monthly sales</h2>
    <div className="grid sm:grid-cols-2 gap-4">
      <NumberField label="Average payment (USD)" value={price} onChange={setPrice} step={0.01}/>
      <NumberField label="Successful payments per month" value={count} onChange={v => setCount(Math.floor(v))}/>
    </div>
    <div className="space-y-2 rounded-lg border border-teal-500/20 bg-teal-500/5 p-3">
      <p className="text-xs font-semibold text-teal-800">US domestic pricing · USD</p>
      <p className="text-xs text-slate-600">Reference rates reviewed Dec 23, 2026. Select any two products or enter your negotiated pricing. Monthly fees start at zero for named presets; add applicable plan charges.</p>
    </div>
    <div className="grid sm:grid-cols-2 gap-4">
      {([[ "Channel A", a, setA], ["Channel B", b, setB]] as const).map(([name, quote, set]) => {
        const preset = PRESETS.find(p => p.id === quote.preset)!;
        return <fieldset key={name} className="min-w-0 rounded-xl border border-slate-200 p-3 space-y-3 min-w-0">
          <legend className="font-semibold px-2">{name}</legend>
          <label className="block space-y-2 text-sm text-slate-700">
            <span>Payment provider</span>
            <select value={quote.preset} onChange={e => { const id = e.target.value as PresetId; set(selectPreset(id)); track("provider_change", { provider_id: id }); }} className="w-full min-w-0 rounded-lg border border-slate-300 bg-white px-2 py-3 text-sm text-slate-900 focus:ring-2 focus:ring-teal-400">
              {PRESETS.map(p => <option key={p.id} value={p.id}>{p.label}</option>)}
            </select>
          </label>
          <NumberField label="Percentage fee (%)" value={quote.rate} onChange={rate => { set({...quote, rate, edited: true}); track("fee_customize", { fee_type: "rate" }); }} max={100} step={0.01}/>
          <NumberField label="Fixed fee per successful payment (USD)" value={quote.fixed} onChange={fixed => { set({...quote, fixed, edited: true}); track("fee_customize", { fee_type: "fixed" }); }} step={0.01}/>
          <NumberField label="Monthly fee (USD)" value={quote.monthly} onChange={monthly => { set({...quote, monthly, edited: true}); track("fee_customize", { fee_type: "monthly" }); }} step={0.01}/>
          <div className="text-xs leading-relaxed space-y-2 text-slate-600">
            {quote.edited && <p className="text-amber-800">Custom-adjusted quote</p>}
            <p>{preset.note}</p>
            {preset.source && <a className="text-teal-800 underline" href={preset.source} target="_blank" rel="noopener noreferrer">Official pricing ↗</a>}
            {quote.edited && <button type="button" onClick={() => set(selectPreset(quote.preset))} className="block underline text-teal-800">Reset to preset</button>}
          </div>
        </fieldset>;
      })}
    </div>
    <p className="text-xs text-slate-600">Successful-payment base costs only. Excludes cross-border/FX fees, failed attempts, fraud checks, chargebacks, refunds, and any separate add-ons. Different payment products are not identical in functionality or conversion.</p>
    </div>
    <div className="space-y-4 min-w-0 lg:sticky lg:top-6" aria-live="polite">
      <Summary label="Monthly fee difference" value={money(Math.abs(diff))}
        note={Math.abs(diff)<0.005 ? "Both quotes cost the same at this volume." : labels[diff>0?1:0]+" costs less at this volume."}
        percent={Math.max(...results.map(r=>r.fees))>0 ? Math.abs(diff)/Math.max(...results.map(r=>r.fees))*100 : undefined} caption="savings"/>
      <div className="grid sm:grid-cols-2 gap-3">{results.map((r, i) => <div key={i} className="panel rounded-xl border border-slate-200 bg-white p-4 space-y-2 min-w-0">
        <h3 className="font-semibold"><small className="block uppercase tracking-wide text-xs mb-1">Channel {i===0?"A":"B"}</small>{labels[i]}</h3>
        <p className="text-sm text-slate-600 flex flex-wrap justify-between gap-x-2">Gross sales <span className="text-slate-900 break-all">{money(r.gross)}</span></p>
        <p className="text-sm text-slate-600 flex flex-wrap justify-between gap-x-2">Fees <span className="text-orange-800 break-all">{money(r.fees)}</span></p>
        <p className="text-sm text-slate-600 flex flex-wrap justify-between gap-x-2">Effective fee <span className="text-slate-900 break-all">{r.effectiveRate === null ? "N/A" : r.effectiveRate.toFixed(2) + "%"}</span></p>
        <p className="text-sm text-slate-600">Estimated proceeds</p>
        <p className="text-xl font-bold text-teal-800 tabular-nums break-words">{money(r.proceeds)}</p>
      </div>)}</div>
      <p className="text-sm text-slate-700 rounded-xl border border-slate-200 bg-white p-4">{Math.abs(perPaymentDiff) <= 1e-9 && Math.abs(a.monthly - b.monthly) < 1e-9 ? "These quotes have identical modeled costs at every payment volume." : crossing > 0 && Number.isFinite(crossing) ? `Cost crossover: approximately ${crossing.toLocaleString("en-US", {maximumFractionDigits: 1})} payments per month at this average payment size.` : "No positive-volume crossover for these quotes at this average payment size."}</p>
    </div>
  </section></>;
}
