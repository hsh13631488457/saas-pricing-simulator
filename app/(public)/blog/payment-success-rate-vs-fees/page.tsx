import Link from "next/link";
import { Reading } from "../../reading";
import { POSTS } from "../../guides";
import Example from "../example";

const slug = "payment-success-rate-vs-fees";
const post = POSTS.find(item=>item.slug===slug)!;
export const metadata = {title: post.title + " | TrueProceeds", description:post.excerpt, alternates:{canonical:"/blog/"+slug}};

export default function Page(){
  return <Reading guide title={post.title} intro={post.excerpt}>

    <h2>Use the same starting population</h2>
    <p>For this experiment each checkout produces one billable payment attempt and each capture is worth $20. We measure captured payments divided by attempts. A retry or an approved authorization that never settles can change the interpretation. Check your provider’s <a href="https://www.airwallex.com/docs/payments/manage-payments/payment-acceptance-rate">acceptance metrics</a> before applying the model.</p>
    <p>Quote A charges 3% of captured sales and $0.10 per attempt. Quote B charges 3.5% and $0.05 per attempt. The figures are hypothetical. Assume no monthly charges, refunds, disputes or fulfillment costs.</p>
    <aside>At 90% capture, A retains 9,000 × $19.40 − $1,000 = $173,600.<br/>At the same rate, B retains 9,000 × $19.30 − $500 = $173,200.<br/>At 91%, B retains 9,100 × $19.30 − $500 = $175,130.</aside>
    <Example kind="acceptance"/>
    <h2>Find the smallest useful improvement</h2>
    <p>At equal capture rates B trails by $400. The 10,000 attempt fees are already in the comparison. Each additional captured order under B contributes $19.30, so B needs more than $400 ÷ $19.30 = 20.73 additional captures. At 9,020 it trails by $14. At 9,021 it leads by $5.30. The threshold is a 0.21 percentage point improvement.</p>
    <p>Now add $12 of fulfillment cost to each additional sale. Each extra capture contributes only $7.30, so you need 55 additional orders. A quote that wins on proceeds can lose on contribution margin.</p>
    <h2>Before switching traffic</h2>
    <ol><li>Compare similar countries, card types, currencies and renewal stages. A provider handling mainly renewals may look better even without a routing advantage.</li><li>Assign consistent order groups to each route. Report unique paid orders alongside billable attempts so extra retries cannot hide higher gateway spend.</li><li>Revisit the same groups after refunds and disputes develop. At 91% the modeled advantage is $1,530. An extra $1,530 of losses would erase it.</li></ol>
    <p>Use the <Link href="/tools/payment-fee-calculator">quote comparison</Link> for the successful-payment components, then add <Link href="/blog/airwallex-payment-gateway-fees">attempt charges</Link> separately. Do not enter a per-attempt price as a per-capture charge.</p>
    <p className="text-sm text-slate-600">Fictional USD transactions for planning. <Link href="/methodology">How we calculate</Link> · <Link href="/contact">Suggest a correction</Link></p>
  </Reading>;
}
