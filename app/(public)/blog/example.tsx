"use client";
import { useState } from "react";
import { examples } from "./examples";

export default function Example({kind}:{kind:keyof typeof examples}){
  const model=examples[kind];
  const [input,setInput]=useState<number>(model.initial);
  const id="scenario-"+kind;
  return <section className="rounded-2xl border border-teal-200 bg-white p-5 sm:p-6 my-8">
    <div className="flex items-center justify-between gap-4 mb-4">
      <b className="text-teal-800 text-xs tracking-widest uppercase">Try the example</b>
      <button className="text-sm underline text-slate-600" onClick={()=>setInput(model.initial)}>Reset</button>
    </div>
    <div className="flex items-center justify-between gap-4">
      <label htmlFor={id}>{model.label}</label>
      <output htmlFor={id} className="font-bold text-teal-800">{input.toLocaleString("en-US")}</output>
    </div>
    <input id={id} type="range" className="w-full accent-teal-700 cursor-pointer" style={{padding:0,border:0,background:"transparent"}}
      min={model.min} max={model.max} step={model.step} value={input} onChange={e=>setInput(e.currentTarget.valueAsNumber)}/>
    <dl aria-live="polite" className="text-sm tabular-nums">
      {model.run(input).map(([key,value])=><div key={key} className="flex justify-between gap-3 border-t border-slate-200 py-3 last:font-bold last:text-teal-800">
        <dt>{key}</dt><dd>{key.endsWith("(%)") ? value.toFixed(2)+"%" : value.toLocaleString("en-US",{style:"currency",currency:"USD",maximumFractionDigits:key==="Gateway cost per capture"?4:2})}</dd>
      </div>)}
    </dl>
  </section>;
}
