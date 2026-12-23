import Link from "next/link";

export const TOOLS = [
  { href: "/tools/payment-fee-calculator", title: "Payment fee calculator", label: "WEB SALES", description: "Compare two processor quotes, including fixed per-payment and monthly costs." },
  { href: "/tools/app-ad-revenue-calculator", title: "App ad revenue calculator", label: "APP MONETIZATION", description: "Forecast monthly ad earnings from active users, fill rate, and eCPM." },
];

export default function ToolLinks() {
  return <section className="max-w-full mx-auto">
    <h2 className="text-xl font-bold text-slate-900 mb-4">More free calculators</h2>
    <div className="grid gap-3 sm:grid-cols-2">
      {TOOLS.map(tool => <Link key={tool.href} href={tool.href} className="tile block rounded-xl border border-slate-200 bg-white p-5 hover:border-teal-400">
        <p className="text-xs tracking-widest text-teal-800">{tool.label}</p>
        <h3 className="text-lg font-semibold mt-2 text-slate-900">{tool.title}</h3>
        <p className="text-sm mt-2 text-slate-600">{tool.description}</p>
        <p className="text-sm text-teal-800 mt-3">Open calculator →</p>
      </Link>)}
    </div>
  </section>;
}
