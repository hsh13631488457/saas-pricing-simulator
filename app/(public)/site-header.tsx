"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const tools = [
  ["/","App proceeds","M5 4h14v16H5z M9 16v-3m3 3V8m3 8v-5"],
  ["/tools/payment-fee-calculator","Payment fees","M3 5h18v14H3z M3 10h18M7 15h3"],
  ["/tools/app-ad-revenue-calculator","Ad revenue","M3 3v18h18M6 15l5-6 4 3 6-8"],
];

export default function SiteHeader() {
  const path = usePathname();
  const current = tools.some(([url])=>url===path);
  return <>
    <header className="mast">
      <div className="frame">
        <Link href="/" className="brand" aria-label="TrueProceeds home">
          <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true"><rect width="34" height="34" rx="10" fill="#093c40"/><path d="M7 10h20M10 17h14m-11 7h8" stroke="#75f2cb" strokeWidth="4" strokeLinecap="round"/></svg>
          TrueProceeds
        </Link>
        <nav aria-label="Site">{[["/","Calculators"],["/blog","Guides"],["/methodology","Methods"],["/about","About"]].map(([href,label])=>
          <Link key={href} href={href} aria-current={(href==="/" ? current : path===href || path.startsWith(href+"/"))?"location":undefined}>{label}</Link>)}</nav>
      </div>
    </header>
    {current && <nav className="frame toolnav" aria-label="Calculators">
      {tools.map(([url,label,icon])=><Link key={url} href={url} aria-current={url===path?"page":undefined}>
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round"><path d={icon}/></svg>{label}</Link>)}
    </nav>}
  </>;
}
