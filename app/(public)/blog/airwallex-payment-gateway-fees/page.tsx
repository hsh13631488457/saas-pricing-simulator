import Link from "next/link";
import { Reading } from "../../reading";
import { POSTS } from "../../guides";
import Example from "../example";

const slug = "airwallex-payment-gateway-fees";
const post = POSTS.find(item=>item.slug===slug)!;
export const metadata = {title: post.title + " | TrueProceeds", description:post.excerpt, alternates:{canonical:"/blog/"+slug}};

export default function Page(){
  return <Reading guide title={post.title} intro={post.excerpt}>

    <h2>Which event triggered the charge?</h2>
    <p>Airwallex lists a gateway fee for attempted payments, including unsuccessful ones. Its <a href="https://www.airwallex.com/docs/payments/payment-operations/reporting/transaction-and-fee-types">transaction and fee definitions</a> also distinguish fraud evaluation from gateway processing. Look for those lines in your own pricing agreement. A bundled quote and a separately billed gateway can produce very different statements.</p>
    <p>Suppose a customer tries one card twice and succeeds with a second card. Your store records one paid order. If all three requests qualify as billable attempts at a fictional $0.10 each, the gateway costs $0.30 for that order. A price model based only on paid orders would miss $0.20.</p>
    <h2>Rebuild a batch of 1,000 attempts</h2>
    <p>Assume the invoice shows 800 captured attempts, 150 issuer declines and 50 risk blocks, each with a gateway charge. These groups are mutually exclusive in this example. At $0.10 per attempt the gateway costs $100, including $20 for attempts without a capture. Across 800 payments that works out to $0.125 per capture.</p>
    <Example kind="gateway"/>
    <h2>How to check a risk block</h2>
    <p>Imagine another 50 shoppers stopped by your own checkout rules before a payment request was sent. Keep them in the checkout funnel, but do not infer 50 more gateway charges. For a provider-side block, match the attempt identifier to the actual fee record. A risk decision alone cannot tell you which charges were billed.</p>
    <ol><li>Export payment attempts and fee records for the same account, billing period and currency. Keep order, attempt and fee identifiers in separate columns.</li><li>Group fees by attempt and fee type before joining to orders. Otherwise one fraud line and one gateway line can make a single payment look like two attempts.</li><li>Reconcile credits and late postings. For unmatched items, keep a short exception list with the date, fee category and amount.</li></ol>
    <aside>If only 950 attempts were billed, gateway cost would be $95. The $5 difference is worth investigating before you use this month’s cost per capture in next month’s budget.</aside>
    <p>Use the <Link href="/tools/payment-fee-calculator">payment fee calculator</Link> for successful charges. Add separate attempt costs only when the quote excludes them. To compare risk policies, see <Link href="/blog/payment-success-rate-vs-fees">how much extra acceptance is worth</Link>.</p>
    <p className="text-sm text-slate-600">Fictional USD transactions for planning. <Link href="/methodology">How we calculate</Link> · <Link href="/contact">Suggest a correction</Link></p>
  </Reading>;
}
