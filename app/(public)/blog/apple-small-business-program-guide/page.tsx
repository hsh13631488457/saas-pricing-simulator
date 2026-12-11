import Link from "next/link";

export const metadata = {
  alternates: { canonical: "/blog/apple-small-business-program-guide" },
  title: "Apple App Store 30% vs 15%: Small Business Program Complete Guide",
  description: "Understand Apple’s proceeds threshold, compare 15% and 30% commission scenarios, and build a forecast using actual reports.",
};

export default function Post() {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col">
      <header className="border-b border-zinc-800 px-4 sm:px-6 py-3 sm:py-4 flex items-center gap-2 sm:gap-3 shrink-0">
        <Link href="/" className="flex items-center gap-2 sm:gap-3 hover:opacity-80 transition-opacity min-w-0">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center font-bold text-xs sm:text-sm text-slate-900 shrink-0">G$</div>
          <h1 className="text-sm sm:text-lg font-semibold tracking-tight truncate">
            <span className="sm:hidden">Revenue Simulator</span>
            <span className="hidden sm:inline">Global App &amp; SaaS Revenue Simulator</span>
          </h1>
        </Link>
      </header>

      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <Link href="/blog" className="text-sm text-teal-400 hover:text-teal-300 transition-colors">← Back to Blog</Link>

        <article className="mt-6 space-y-5 sm:space-y-6 text-sm sm:text-base text-zinc-300 leading-relaxed">
          <header>
            <h1 className="text-2xl sm:text-4xl font-bold text-zinc-100 leading-tight">Apple App Store 30% vs 15%: The Complete Small Business Program Guide</h1>
            <p className="mt-3 text-xs sm:text-sm text-zinc-500">Updated December 11, 2026</p>
          </header>

          <p>Apple’s Small Business Program offers a reduced commission for eligible developers. A financial forecast must distinguish gross customer payments from Apple-defined proceeds, and must account for associated developer accounts.</p>
          <h2 className="text-xl font-semibold text-zinc-100">How the threshold works</h2>
          <p>Apple’s <a className="text-teal-300 underline" href="https://developer.apple.com/app-store/small-business-program/">official program guidance</a> describes eligibility using total proceeds (after Apple’s commission and certain taxes and adjustments), including associated accounts, in the previous calendar year and the current year. It is not a rolling twelve-month gross-sales test. If a participant exceeds the threshold during the year, the standard commission applies to future sales under the program rules. Check the terms for requalification and special circumstances such as app transfers.</p>
          <h2 className="text-xl font-semibold text-zinc-100">Compare the rates on the same base</h2>
          <p>Consider $100,000 of sales after a hypothetical tax deduction. At 15% commission, remaining proceeds before other deductions are $85,000. At 30%, proceeds are $70,000. The reduction saves $15,000, an increase of about 21.4% in proceeds relative to the 30% scenario — not a doubling.</p>
          <h2 className="text-xl font-semibold text-zinc-100">Build a practical forecast</h2>
          <ol className="list-decimal pl-6 space-y-2">
            <li>Collect actual fiscal-period financial reports across your associated accounts.</li>
            <li>Separate customer payments, consumption taxes, platform commissions and other adjustments.</li>
            <li>Track proceeds according to Apple’s program definition, not gross sales or bank deposits.</li>
            <li>Forecast future sales under both commission scenarios; verify program status and the applicable date with Apple.</li>
          </ol>
          <p>The <Link href="/" className="text-teal-300 underline">TrueProceeds simulator</Link> uses a simplified annualized gross-sales shortcut for comparison. It does not determine eligibility or model a mid-year rate change. Check your current agreements and actual financial reports before relying on a forecast.</p>
          <p className="text-sm text-zinc-400">Source: Apple Developer, App Store Small Business Program. Reviewed December 11, 2026. Illustrative math only; not tax or legal advice.</p>
        </article>
      </main>

      <footer className="border-t border-zinc-800 px-4 sm:px-6 py-6 text-center text-sm text-zinc-500">
        <p className="text-xs sm:text-sm">&copy; 2026 Global App &amp; SaaS Revenue Simulator. All rights reserved.</p>
        <div className="mt-3 flex justify-center gap-3 sm:gap-4 flex-wrap text-xs sm:text-sm">
          <Link href="/blog" className="hover:text-zinc-300 transition-colors">Blog</Link>
          <Link href="/privacy" className="hover:text-zinc-300 transition-colors">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-zinc-300 transition-colors">Terms of Service</Link>
          <Link href="/disclaimer" className="hover:text-zinc-300 transition-colors">Disclaimer</Link>
        </div>
      </footer>
    </div>
  );
}
