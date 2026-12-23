"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
  { href: "/", label: "App proceeds" },
  { href: "/tools/payment-fee-calculator", label: "Payment fees" },
  { href: "/tools/app-ad-revenue-calculator", label: "Ad revenue" },
  { href: "/blog", label: "Guides" },
  { href: "/methodology", label: "Methods" },
  { href: "/about", label: "About" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  return (
    <header className="border-b border-zinc-800 bg-slate-900 text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col lg:flex-row lg:items-center lg:gap-10">
        <Link href="/" className="inline-flex items-center gap-3 py-4 shrink-0 self-start lg:self-auto" aria-label="TrueProceeds home">
          <span className="flex items-center justify-center h-9 w-9 rounded-xl bg-teal-400 text-slate-950" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 5h5v4H4zM10 10h5v4h-5zM16 15h4v4h-4zM7 9v10M13 14v5" />
            </svg>
          </span>
          <span><span className="block font-semibold text-lg leading-tight tracking-tight">TrueProceeds</span><span className="block text-[11px] text-zinc-400">Business calculators</span></span>
        </Link>
        <nav aria-label="Main navigation" className="grid grid-cols-2 md:flex gap-1 pb-3 lg:pb-0 lg:self-stretch lg:items-stretch">
          {navigation.map(({ href, label }) => {
            const active = href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");
            return (
              <Link key={href} href={href} aria-current={active ? "page" : undefined}
                className={`flex items-center justify-center whitespace-nowrap rounded-lg lg:rounded-none lg:border-b-2 px-3 sm:px-4 py-2.5 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-400 ${active ? "text-teal-300 bg-teal-400/10 lg:bg-transparent lg:border-teal-400" : "text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/60 lg:border-transparent"}`}>
                {label}
              </Link>
            );
          })}
        </nav>
        <div className="hidden xl:flex ml-auto text-xs text-zinc-400 items-center gap-2"><span className="h-1.5 w-1.5 bg-teal-400 rounded-full" /> Free · No account needed</div>
      </div>
    </header>
  );
}
