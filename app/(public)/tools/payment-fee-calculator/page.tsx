import type { Metadata } from "next";
import { ToolPage } from "../calculator-ui";
import Calculator from "./calculator";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Payment Fee Calculator — Compare Payment Processor Costs | TrueProceeds",
  description: "Compare two payment processor quotes including percentage, per-transaction and monthly fees. Estimate net proceeds, effective fees and break-even volume.",
  alternates: { canonical: "/tools/payment-fee-calculator" },
};

export default function Page() {
  return <ToolPage title="Payment fee calculator" intro="Compare payment processing quotes side by side. Find out how much of each month's sales you keep and which quote becomes cheaper as transaction volume changes." article={<>
    <h2 className="text-xl font-bold text-zinc-100">How payment processing costs work</h2>
    <p>Enter the average amount collected per successful payment, the number of payments in a month, and both processor quotes. Use the same currency and period for a fair comparison. The percentage fee scales with sales, the fixed fee scales with payment count, and the monthly fee is charged even if there are no sales.</p>
    <p className="rounded-lg bg-zinc-800 p-4 font-mono text-sm">Total fees = sales × percentage fee + payment count × fixed fee + monthly fee. Proceeds = sales − total fees.</p>
    <h2 className="text-xl font-bold text-zinc-100">Worked example: selling a $20 subscription</h2>
    <p>With 500 successful payments, gross sales are $10,000. Example A (2.9% + $0.30) costs $440. Example B (2.5% + $0.10 + $49 monthly) costs $349. At 500 payments, B saves $91, but at 100 payments it costs $109 versus $88 for A. The two cost lines cross at 175 payments.</p>
    <h2 className="text-xl font-bold text-zinc-100">Before choosing a processor</h2>
    <ul className="list-disc pl-5 space-y-2">
      <li>Confirm whether cross-border cards, currency conversion and payout costs are included in each quote.</li>
      <li>Check what happens to original processing fees when a customer receives a refund.</li>
      <li>Ask how disputes, reserve balances and payout delays affect actual cash flow.</li>
      <li>Compare approval rates and fraud tools alongside processing costs. A cheaper payment does not automatically mean more completed sales.</li>
    </ul>
    <h2 className="text-xl font-bold text-zinc-100">Frequently asked questions</h2>
    <h3 className="font-semibold">Why can the effective fee exceed the quoted percentage?</h3><p>Fixed charges and monthly fees are additional deductions. A $0.30 fixed fee is 6% of a $5 payment, but only 0.6% of a $50 payment, before any percentage fee.</p>
    <h3 className="font-semibold">Does this include VAT, refunds or chargebacks?</h3><p>No. It only models the fee quote entered, assuming every listed payment succeeds. Use actual processor statements for accounting and separate estimates for refunds, taxes, and other adjustments. For per-attempt gateway fees, failed payments and disputes, read our <Link href="/blog/payment-gateway-chargeback-costs" className="text-teal-300 underline">full payment-cost guide</Link>.</p>
    <p>For mobile app sales and store commissions, use the <Link href="/" className="underline text-teal-300">app proceeds simulator</Link>.</p>
  </>}><Calculator /></ToolPage>;
}
