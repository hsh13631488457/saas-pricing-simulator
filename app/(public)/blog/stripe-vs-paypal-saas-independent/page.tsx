import { paymentFees } from "../../tools/formulas";
import { selectPreset } from "../../tools/payment-fee-calculator/presets";
import { Reading } from "../../reading";
import Link from "next/link";
const title = "Stripe vs PayPal fees for SaaS: what changes with order size?";
const intro = "Compare US domestic card and wallet quotes at the same volume, then work out how many additional payments would cover a higher fee.";
export const metadata = { title: title + " | TrueProceeds", description: intro, alternates: { canonical: "/blog/stripe-vs-paypal-saas-independent" } };
export default function Page(){
  return <Reading guide title={title} intro={intro}>

    <h2>Compare the payment product first</h2>
    <p>Take a US merchant selling in USD. We use <a href="https://stripe.com/pricing">Stripe domestic cards</a> at 2.9% + $0.30 and <a href="https://www.paypal.com/us/business/paypal-business-fees">PayPal Checkout</a> at 3.49% + $0.49. For a card-to-card comparison, <a href="https://www.paypal.com/us/business/accept-payments/checkout">PayPal Expanded Checkout cards</a> lists 2.89% + $0.29. Check availability and contracts before using any quote.</p>
    <h2>Hold monthly sales at $10,000</h2>
    <p>The percentage charge stays constant. The fixed fee grows with each successful payment. This table rounds only after summing the modeled charges.</p>
    <div className="overflow-x-auto"><table className="w-full text-right text-sm whitespace-nowrap [&_th]:p-3 [&_td]:p-3 [&_tr]:border-b [&_tr]:border-slate-200">
    <thead><tr><th>Price × payments</th><th>Stripe</th><th>PayPal Checkout</th><th>Expanded cards</th></tr></thead>
    <tbody>{[5,20,100].map(price=><tr key={price}><th>${price} × {10000/price}</th>{(["stripe","paypal-checkout","paypal-card"] as const).map(id=>{
      const q=selectPreset(id);
      return <td key={id}>${paymentFees(price,10000/price,q.rate,q.fixed,0).fees.toFixed(2)}</td>;
    })}</tr>)}</tbody></table></div>
    <p>At $20 per charge, Stripe costs $290 + $150 = $440. PayPal Checkout costs $349 + $245 = $594. Expanded cards cost $434. Substituting one PayPal product for another changes the comparison by $160.</p>
    <h2>How many extra sales cover $154?</h2>
    <aside>Each additional $20 PayPal Checkout payment retains $20 − ($20 × 3.49% + $0.49) = $18.812 before other costs. Divide $154 by $18.812 and round up to nine extra successful payments.</aside>
    <p>That threshold assumes all 500 existing charges move to Checkout. If only 100 move, the extra fee is $30.80 and two incremental payments cover it. Count new sales separately from customers switching buttons. Include marginal fulfillment costs if you want a contribution margin comparison.</p>
    <h2>Test your actual mix</h2>
    <p>Enter your own ticket size and count in the <Link href="/tools/payment-fee-calculator">payment fee calculator</Link>. Repeat for each price tier and add monthly plan charges only once. Compare the totals against captured payments, excluding test orders.</p>
    <p>Subscription billing products, foreign cards, conversion and <Link href="/blog/payment-gateway-chargeback-costs">failed attempts and disputes</Link> can change the result. Run a separate reconciliation for each of those costs.</p>

    <p className="text-sm text-slate-600">Examples use fictional transactions. <Link href="/methodology">Review assumptions</Link> or <Link href="/contact">report a correction</Link>.</p>
  </Reading>;
}
