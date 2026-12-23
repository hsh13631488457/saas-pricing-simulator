"use client";

import { useUsage } from "../../usage";
import { Summary, Jump } from "../../summary";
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
  return <><Jump label="Ad revenue" value={money(r.revenue)}/><section className="grid lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)] gap-4 sm:gap-6 items-start">
    <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-5 min-w-0">
    <h2 className="text-xl font-semibold">Ad monetization assumptions</h2>
    <div className="grid gap-4">
      <NumberField label="Average daily active users" value={dau} onChange={v => setDau(Math.floor(v))}/>
      <NumberField label="Ad requests per active user per day" value={requests} onChange={setRequests} max={1000} step={0.1}/>
      <NumberField label="Share of requests becoming impressions (%)" value={fill} onChange={setFill} max={100} step={0.1}/>
      <NumberField label="Publisher eCPM (USD per 1,000 impressions)" value={ecpm} onChange={setEcpm} max={10000} step={0.01}/>
      <NumberField label="Days in forecast" value={days} onChange={v => setDays(Math.floor(v))} max={366}/>
    </div>
    <p className="text-xs text-slate-600">Illustrative inputs only. Use observed ad performance from your own app.</p>
    </div>
    <div aria-live="polite" className="space-y-4 min-w-0 lg:sticky lg:top-6">
      <Summary label="Estimated ad revenue" value={money(r.revenue)} note={money(r.dailyRevenue)+" per day · "+days+" days"} percent={r.requests>0 ? fill : undefined} caption="shown"/>
      <div className="grid sm:grid-cols-2 gap-3">
        <Result label="Ad requests" value={r.requests.toLocaleString("en-US", {maximumFractionDigits:0})}/>
        <Result label="Estimated impressions" value={r.impressions.toLocaleString("en-US", {maximumFractionDigits:0})}/>
      </div>
      <section className="panel space-y-4"><h3>What if eCPM changes?</h3>
        {[0.5,1,1.5].map(f=><div key={f}>
          <div className="flex justify-between gap-2 text-sm mb-2"><span>{money(ecpm*f)} eCPM {f===1 && "· current"}</span><b>{money(r.revenue*f)}</b></div>
          <div className="bg-slate-100 rounded-full h-2"><div className="h-full rounded-full" style={{background:f===1?"#087c6b":"#99b9c5",width:r.revenue>0?f/1.5*100+"%":0}}/></div>
        </div>)}
      </section>
    </div>
  </section></>;
}
