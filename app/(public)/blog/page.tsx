import Link from "next/link";
import ToolLinks from "../tool-links";

export const metadata = {
  alternates: { canonical: "/blog" },
  title: "Guides | TrueProceeds",
  description: "In-depth guides on app store commissions, withholding tax, and payment platform economics for indie developers.",
};

import { POSTS } from "../guides";
export default function Guides(){
  return <main className="frame py-12 space-y-10">
    <header><h1 className="text-4xl">Guides</h1><p className="mt-3 text-slate-600">Follow a payment from checkout to payout with worked examples.</p></header>
    {["App stores & taxes","Payment processing"].map((category,i)=><section key={category}>
      <h2 className="text-xl font-semibold mb-4">{category}</h2>
      <div className="grid md:grid-cols-2 gap-4">{POSTS.filter(p=>/^(apple|google)/.test(p.slug)===(i===0)).map(p=>
        <Link className="tile" key={p.slug} href={"/blog/"+p.slug}>
          <small className="text-slate-600">{p.date} · {p.readTime}</small>
          <h3>{p.title}</h3><p className="text-sm text-slate-600 leading-relaxed">{p.excerpt}</p>
          <span className="block mt-5 text-teal-800 font-semibold text-sm">Read guide →</span>
        </Link>)}</div>
    </section>)}
    <ToolLinks/>
  </main>;
}
