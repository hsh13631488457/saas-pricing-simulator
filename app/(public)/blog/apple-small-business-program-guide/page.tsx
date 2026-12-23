import Link from "next/link";

export const metadata = {
  alternates: { canonical: "/blog/apple-small-business-program-guide" },
  title: "Apple App Store 30% vs 15%: Small Business Program Guide",
  description: "Understand Apple’s proceeds threshold, compare 15% and 30% commission scenarios, and build a forecast using actual reports.",
};

export default function Post() {
  return (
    <div className="min-h-screen bg-transparent text-slate-900 flex flex-col">
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <Link href="/blog" className="text-sm text-teal-800 hover:text-teal-800 transition-colors">← Back to Blog</Link>

        <article className="mt-6 space-y-5 sm:space-y-6 text-sm sm:text-base text-slate-700 leading-relaxed">
          <header>
            <h1 className="text-2xl sm:text-4xl font-bold text-slate-900 leading-tight">Apple App Store 30% vs 15%: Small Business Program Guide</h1>
            <p className="mt-3 text-xs sm:text-sm text-slate-600">Updated December 23, 2026</p>
          </header>

          <p>Apple’s Small Business Program offers a reduced commission for eligible developers. A financial forecast must distinguish gross customer payments from Apple-defined proceeds, and must account for associated developer accounts.</p>
          <h2 className="text-xl font-semibold text-slate-900">How the threshold works</h2>
          <p>Apple’s <a className="text-teal-800 underline" href="https://developer.apple.com/app-store/small-business-program/">official program guidance</a> describes eligibility using total proceeds (after Apple’s commission and certain taxes and adjustments), including associated accounts, in the previous calendar year and the current year. For existing developers the prior calendar year limit is US$1 million in combined proceeds. New developers can also qualify. Check enrollment status before forecasting the reduced rate. If a participant exceeds the threshold during the year, the standard commission applies to future sales under the program rules. Check the terms for requalification and special circumstances such as app transfers.</p>
          <h2 className="text-xl font-semibold text-slate-900">Compare the rates on the same base</h2>
          <p>Consider $100,000 of sales after a hypothetical tax deduction. At 15% commission, remaining proceeds before other deductions are $85,000. At 30%, proceeds are $70,000. The reduction saves $15,000, an increase of about 21.4% in proceeds relative to the 30% scenario — not a doubling.</p>
          <div className="rounded-xl border border-teal-200 p-5 bg-teal-50"><h2 className="text-lg font-bold text-slate-900">What if the rate changes during the year?</h2>
            <p className="mt-2">Suppose your reports show $80,000 of commissionable sales at 15% and $20,000 at 30%. The fee is $12,000 + $6,000 = $18,000. Applying 15% to the full period would overstate proceeds by $3,000. Use the actual effective date from Apple, then reconcile any corrections in later reports.</p>
          </div>
          <h2 className="text-xl font-semibold text-slate-900">Build a practical forecast</h2>
          <ol className="list-decimal pl-6 space-y-2">
            <li>Collect actual fiscal-period financial reports across your associated accounts.</li>
            <li>Separate customer payments, consumption taxes, platform commissions and other adjustments.</li>
            <li>Track proceeds according to Apple’s program definition, not gross sales or bank deposits.</li>
            <li>Forecast future sales under both commission scenarios; verify program status and the applicable date with Apple.</li>
          </ol>
          <p>The <Link href="/" className="text-teal-800 underline">TrueProceeds simulator</Link> lets you select either commission scenario manually. It does not determine eligibility or model a mid-year rate change. Check your current agreements and actual financial reports before relying on a forecast.</p>
          <p className="text-sm text-slate-600">Source: Apple Developer, App Store Small Business Program. Reviewed December 23, 2026. Illustrative math only; not tax or legal advice.</p>
        </article>
      </main>


    </div>
  );
}
