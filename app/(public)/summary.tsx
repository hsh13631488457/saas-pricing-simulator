import type { ReactNode } from "react";

export function Summary({label,value,note,percent,caption}:{
  label:string; value:string; note:ReactNode; percent?:number; caption:string
}){
  const share = Math.min(100, Math.max(0, percent ?? 0));
  return <section className="estimate" id="estimate" aria-live="polite" tabIndex={-1}>
    <div><h2>{label}</h2><strong>{value}</strong><p>{note}</p></div>
    {percent !== undefined && <div className="meter">
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <circle cx="60" cy="60" r="53" stroke="#ffffff29"/>
        <circle cx="60" cy="60" r="53" pathLength="100" stroke="#74efc6" strokeDasharray={share+" 100"} transform="rotate(-90 60 60)"/>
      </svg>
      <b>{percent.toFixed(1)}%</b><span>{caption}</span>
    </div>}
  </section>;
}

export function Jump({label,value}:{label:string;value:string}){
  return <a className="jump" href="#estimate"><span>{label}</span><b>{value} ↓</b></a>;
}
