import Link from "next/link";
import { Reading } from "../../reading";
import { POSTS } from "../../guides";
import Example from "../example";

const slug = "chargeback-cost-per-case";
const post = POSTS.find(item=>item.slug===slug)!;
export const metadata = {title: post.title + " | TrueProceeds", description:post.excerpt, alternates:{canonical:"/blog/"+slug}};

export default function Page(){
  return <Reading guide title={post.title} intro={post.excerpt}>

    <h2>Keep two numbers for each case</h2>
    <p>A $20 payment is disputed. Under a hypothetical agreement with a $15 fee, the first debit is $35. That is the amount unavailable today. A later $20 credit would reduce the final loss to $15 if the fee stays charged. Your cash forecast needs the first number and your pricing analysis needs the second.</p>
    <p><a href="https://docs.stripe.com/disputes/how-disputes-work">Stripe’s dispute documentation</a> describes the debit of the disputed amount and applicable fees. Check the balance entries for your market and agreement. The $15 used here is an example, and we assume no additional countering fee or fee reversal in this batch.</p>
    <h2>Follow a closed group of cases</h2>
    <p>Twenty full disputes at $20 temporarily remove $400 of principal, plus $300 in fees. Five full recoveries return $100. The final loss is $600, or $30 per opened case. Dividing by only the 15 lost cases gives $40 per lost case because it also allocates fees from the five recovered cases.</p>
    <Example kind="dispute"/>
    <p>With all 20 payments recovered, the model still shows $300 in fees. A fee credit on the actual statement reduces that amount. Keep unresolved cases separate from losses until you know the outcome.</p>
    <h2>Is contesting a particular case worthwhile?</h2>
    <p>Consider a separate $20 case. Preparing evidence takes 12 minutes at $25 per hour, or $5. If you estimate a 40% chance of recovering the principal, the expected recovery is $8. That leaves $3 after labor. An extra nonrefundable $4 contest fee would turn that into a $1 expected loss. A fee already paid either way does not change this decision.</p>
    <h2>Avoid counting the same loss twice</h2>
    <ol><li>Link each debit and credit to the original payment and dispute ID. Check for an earlier refund before assigning the full principal loss.</li><li>Separate merchant labor, shipping and unrecovered product cost from processor debits. Include them only when measuring business impact.</li><li>When starting from a net balance that already includes the dispute, do not subtract the case total again.</li></ol>
    <p>Use the <Link href="/tools/payment-fee-calculator">processing fee estimate</Link> as the baseline before disputes. Compare the resulting loss with the <Link href="/blog/payment-gateway-chargeback-costs">cost of stricter fraud controls</Link>.</p>
    <p className="text-sm text-slate-600">Fictional USD transactions for planning. <Link href="/methodology">How we calculate</Link> · <Link href="/contact">Suggest a correction</Link></p>
  </Reading>;
}
