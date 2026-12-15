"use client";

import { useUsage } from "../../usage";
import { useState } from "react";
import { NumberField, Result, money } from "../calculator-ui";
import { adRevenue } from "../formulas";

export default function Calculator() {
  const [dau, setDau] = useState(10000);
  const [requests, setRequests] = useState(4);
  const [fill, setFill] = useState(80);
  const [ecpm, setEcpm] = useState(3);
  const [days, setDays] = useState(30);
  const r = adRevenue(dau, requests, fill, ecpm, days);
  useUsage("ad_revenue", [dau, requests, fill, ecpm, days], dau > 0 && days > 0 && Number.isFinite(r.revenue));
  return <section className="grid lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)] gap-4 sm:gap-6 items-start">
    <div className="rounded-2xl border border-zinc-700 bg-zinc-800/60 p-4 sm:p-5 space-y-5 min-w-0">
    <p className="text-xs uppercase tracking-widest font-semibold text-zinc-400">Configuration</p>
    <h2 className="text-xl font-semibold">Ad monetization assumptions</h2>
    <div className="grid gap-4">
      <NumberField label="Average daily active users" value={dau} onChange={v => setDau(Math.floor(v))}/>
      <NumberField label="Ad requests per active user per day" value={requests} onChange={setRequests} max={1000} step={0.1}/>
      <NumberField label="Share of requests becoming impressions (%)" value={fill} onChange={setFill} max={100} step={0.1}/>
      <NumberField label="Publisher eCPM (USD per 1,000 impressions)" value={ecpm} onChange={setEcpm} max={10000} step={0.01}/>
      <NumberField label="Days in forecast" value={days} onChange={v => setDays(Math.floor(v))} max={366}/>
    </div>
    <p className="text-xs text-zinc-400">Illustrative inputs only. Use observed ad performance from your own app.</p>
    </div>
    <div aria-live="polite" className="space-y-4 min-w-0">
      <h2 className="text-xs uppercase tracking-widest font-semibold text-zinc-400">Estimated results</h2>
      <Result label="Estimated ad revenue over period" value={money(r.revenue)} detail={`${money(r.dailyRevenue)} per day on these assumptions`}/>
      <div className="grid sm:grid-cols-2 gap-3">
        <Result label="Ad requests" value={r.requests.toLocaleString("en-US", {maximumFractionDigits:0})}/>
        <Result label="Estimated impressions" value={r.impressions.toLocaleString("en-US", {maximumFractionDigits:0})}/>
      </div>
      <h3 className="font-medium pt-2">Sensitivity to eCPM</h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">{[0.5, 1, 1.5].map(f => <Result key={f} label={`${money(ecpm*f)} eCPM`} value={money(r.revenue*f)} />)}</div>
    </div>
  </section>;
}
