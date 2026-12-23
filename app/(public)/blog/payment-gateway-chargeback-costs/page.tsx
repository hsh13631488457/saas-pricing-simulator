import Link from "next/link";
import type { Metadata } from "next";

const sources = [
  { title: "Airwallex — Payment fees and pricing models", href: "https://www.airwallex.com/docs/payments/about-airwallex-payments/fees-and-pricing-models" },
  { title: "Airwallex — Transaction and fee types", href: "https://www.airwallex.com/docs/payments/payment-operations/reporting/transaction-and-fee-types" },
  { title: "Airwallex — Payment acceptance rate", href: "https://www.airwallex.com/docs/payments/manage-payments/payment-acceptance-rate" },
  { title: "Airwallex — Fraud prevention", href: "https://www.airwallex.com/docs/payments/payment-operations/fraud-prevention-overview" },
  { title: "Airwallex — Pre-chargeback programs", href: "https://www.airwallex.com/docs/payments/payment-operations/disputes/pre-chargeback-programs" },
  { title: "Airwallex — How card disputes work", href: "https://www.airwallex.com/docs/payments/payment-operations/disputes/dispute-flow" },
];

export const metadata: Metadata = {
  title: "Payment Gateway Fees, Chargebacks and the True Cost of Failed Payments | TrueProceeds",
  description: "Understand per-attempt gateway fees, declined payments, chargeback fees, dispute principal, and how stricter fraud controls affect actual payment proceeds.",
  alternates: { canonical: "/blog/payment-gateway-chargeback-costs" },
};

const rows = [
  ["Billable payment attempts", "10,000", "10,000"],
  ["Captured payments", "9,000", "8,000"],
  ["Captured sales at $20 each", "$180,000", "$160,000"],
  ["Gateway fees at $0.10 per attempt", "$1,000", "$1,000"],
  ["Payment method fees at 2.5%", "$4,500", "$4,000"],
  ["Chargebacks (illustrative)", "180", "40"],
  ["Chargeback fees at $15 per case", "$2,700", "$600"],
  ["Unrecovered disputed principal (75%)", "$2,700", "$600"],
  ["Total modeled deductions", "$10,900", "$6,200"],
  ["Estimated proceeds", "$169,100", "$153,800"],
];

export default function Page() {
  return <div className="min-h-screen bg-transparent text-slate-900 flex flex-col">
    <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <Link href="/blog" className="text-sm text-teal-800 hover:underline">← All guides</Link>
      <article className="mt-6 space-y-5 text-sm sm:text-base text-slate-700 leading-relaxed">
        <header className="space-y-3">
          <p className="text-xs uppercase tracking-widest font-semibold text-teal-800">Payment economics · Risk management</p>
          <h1 className="text-2xl sm:text-4xl font-bold text-slate-900">Payment gateway fees, chargebacks and the true cost of failed payments</h1>
          <p className="text-slate-600">December 23, 2026 · 6 min read</p>
        </header>
        <p>A payment provider quoting a lower successful-payment rate does not necessarily leave a business with more cash. The full picture includes which attempts cost money, which payments complete, what is refunded or disputed after capture, and which fees are recovered.</p>
        <h2 className="text-xl font-bold text-slate-900">1. A payment attempt is not a successful payment</h2>
        <p>Payment events pass through different stages: a shopper attempts checkout; a gateway receives the request; risk checks or authentication may run; the payment provider approves or declines it; an accepted payment may then be captured. A merchant-side block before submission is different from a provider-side block after it receives the attempt.</p>
        <p>Airwallex describes its gateway charge as applying to an attempted payment whether approved or not. It separately identifies payment method, fraud evaluation and 3D Secure charges. Your actual fee agreement, payment method, billable-event definition and settlement report determine what you pay. For example, not every invalid or duplicate request necessarily forms a chargeable event.</p>
        <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-2">
          <p className="font-semibold text-slate-900">A simple gateway example</p>
          <p>Suppose 10,000 attempts are billable at $0.10 each and 8,000 result in captured payments. Total gateway cost is $1,000, of which $200 relates to the other 2,000 attempts; effective gateway cost per captured payment is $0.125. The $200 is part of the $1,000 total, not an additional charge.</p>
        </div>
        <h2 className="text-xl font-bold text-slate-900">2. Separate a dispute from a chargeback, a refund and the fees</h2>
        <p>A customer can contest a card payment through their issuer, and the case may become a formal chargeback. Some disputes can be resolved through pre-chargeback programs such as Visa Rapid Dispute Resolution, if the merchant is enrolled and the case qualifies. Other cases proceed directly to chargeback. A merchant-initiated refund is a different event.</p>
        <p>At the chargeback stage, the disputed amount can be debited from the merchant balance along with a chargeback fee. Winning may recover the principal; do not assume that disputed principal and every associated fee are both automatically refunded. Airwallex's published fee taxonomy distinguishes chargeback fees, pre-chargeback resolution charges, and other stage-specific charges. Check your contract and actual reports for fee reversals.</p>
        <ul className="list-disc pl-5 space-y-2">
          <li><strong>Disputed principal:</strong> the payment amount at risk; model only the portion ultimately unrecovered for a long-run proceeds estimate.</li>
          <li><strong>Chargeback fees:</strong> fixed or method-dependent charges when formal cases arise, adjusted for actual fee reversals.</li>
          <li><strong>Pre-chargeback resolution:</strong> principal refunded and service fee, tracked separately from formal chargebacks.</li>
          <li><strong>Cash timing:</strong> temporary reserves and unresolved cases can affect liquidity even before the final financial outcome is known.</li>
        </ul>
        <h2 className="text-xl font-bold text-slate-900">3. High chargeback rates, fraud controls and acceptance</h2>
        <p>Card schemes monitor fraud and chargebacks. Elevated ratios can result in restrictions or penalties. Providers also use risk decisions to block suspicious attempts, request authentication or adapt monitoring. A merchant might tighten risk rules to reduce future fraudulent captures, while legitimate customers can also be declined. There is no universal rule that a particular dispute percentage automatically blocks all payments.</p>
        <p>For internal forecasting, use captured payments divided by comparable checkout attempts and report the chargeback rate separately. Scheme monitoring definitions can use specific dates, denominators and fraud signals; use the applicable network and provider reporting definitions rather than applying a generic threshold.</p>
        <h2 className="text-xl font-bold text-slate-900">4. Worked example: a lower dispute rate is not the full business outcome</h2>
        <p>Compare two hypothetical merchant scenarios using the same 10,000 billable checkout attempts. Assume all captured orders have a $20 value, the same payment pricing, full-amount disputes, and 25% recovery of disputed principal. Assume all chargeback fees are retained. The fee values below are invented for illustration, not an Airwallex quote or prediction of how risk controls behave.</p>
        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="text-sm w-full min-w-[540px]">
            <thead className="bg-slate-50"><tr><th scope="col" className="text-left px-4 py-3">Metric</th><th scope="col" className="text-right px-4 py-3">Scenario A</th><th scope="col" className="text-right px-4 py-3">Scenario B</th></tr></thead>
            <tbody>{rows.map(([label,a,b])=><tr key={label} className="border-t border-slate-200"><th scope="row" className="font-normal text-left px-4 py-3">{label}</th><td className="text-right px-4 py-3 tabular-nums">{a}</td><td className="text-right px-4 py-3 tabular-nums">{b}</td></tr>)}</tbody>
          </table>
        </div>
        <p>Scenario B has fewer chargebacks and lower deductions relative to captured sales, but also $20,000 less captured revenue. Modeled proceeds fall by $15,300. This illustrates why risk, conversion and costs must be evaluated together. Avoid treating blocked attempts as necessarily recoverable sales: many are fraudulent, invalid or repeat attempts. Risk controls may be necessary regardless of the modeled short-term proceeds.</p>
        <aside className="p-5 border border-teal-200 rounded-xl bg-teal-50">
          <h3 className="font-semibold text-slate-900">How much acceptance could you afford to lose?</h3>
          <p className="mt-2">The two dispute lines fall by $4,200 in total. At $20 less a 2.5% payment fee, an additional capture contributes $19.50 before disputes. Holding attempt costs and the $4,200 saving fixed, losing 215 captures costs $4,192.50. Losing 216 costs $4,212 and wipes out the saving. Scenario B loses 1,000. Recalculate this boundary if the disputed amounts or mix change.</p>
        </aside>
        <h2 className="text-xl font-bold text-slate-900">5. Build a total payment-cost model from actual data</h2>
        <div className="rounded-xl border border-slate-200 p-4 bg-white space-y-2">
          <p className="font-semibold text-slate-900">Estimated retained proceeds</p>
          <p>Captured sales − payment method fees − billable-attempt gateway fees − risk/verification fees − monthly fees − unrecovered refunds and disputed principal − net dispute and resolution fees.</p>
        </div>
        <p>Use disjoint refund, resolution and chargeback amounts to avoid subtracting the same principal twice. Do not add the value of all failed attempts as an expense when no corresponding revenue was recognized. Model potential lost legitimate sales separately, after accounting for retries and alternate payment methods.</p>
        <p>For a simple side-by-side processing fee estimate, use our <Link href="/tools/payment-fee-calculator" className="text-teal-800 underline">payment fee calculator</Link>. It currently compares captured-payment pricing, not dispute exposure or per-attempt fees.</p>
        <p>Investigate one item at a time with the <Link href="/blog/airwallex-payment-gateway-fees">gateway invoice walkthrough</Link>, <Link href="/blog/chargeback-cost-per-case">dispute recovery example</Link> and <Link href="/blog/payment-success-rate-vs-fees">capture rate comparison</Link>.</p>
        <h2 className="text-xl font-bold text-slate-900">Official references</h2>
        <ul className="space-y-2 list-disc pl-5">{sources.map(source=><li key={source.href}><a href={source.href} className="text-teal-800 underline">{source.title}</a></li>)}</ul>
        <p className="text-xs text-slate-600">Reviewed December 23, 2026. Illustrative planning guidance, not contractual pricing, accounting or legal advice.</p>
      </article>
    </main>

  </div>;
}
