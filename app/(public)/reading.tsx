import Link from "next/link";
import type { ReactNode } from "react";

export function Reading({ title, intro, children, guide = false }: {
  title: string; intro: string; children: ReactNode; guide?: boolean;
}) {
  return <main className="reading mx-auto max-w-3xl px-5 py-10 sm:py-14 text-slate-900">
    <Link className="text-sm text-teal-800" href={guide ? "/blog" : "/"}>← {guide ? "All guides" : "Calculators"}</Link>
    <header className="mt-6 mb-8 border-b border-slate-200 pb-7">
      <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">{title}</h1>
      <p className="mt-4 text-lg text-slate-700 leading-relaxed">{intro}</p>
      <p className="mt-4 text-xs text-slate-600">TrueProceeds · Updated December 23, 2026</p>
    </header>
    <article className="space-y-5 leading-7 text-slate-700 [&_h2]:pt-4 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-slate-900 [&_a]:underline [&_a]:underline-offset-4 [&_a]:text-teal-800 [&_li]:my-2 [&_ol]:list-decimal [&_ol]:pl-6 [&_aside]:rounded-xl [&_aside]:bg-teal-950/50 [&_aside]:p-5 [&_aside]:border [&_aside]:border-teal-200">
      {children}
    </article>
  </main>;
}
