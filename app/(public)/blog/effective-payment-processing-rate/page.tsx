import Link from "next/link";
import { Reading } from "../../reading";
import { POSTS } from "../../guides";
import Example from "../example";

const slug = "effective-payment-processing-rate";
const post = POSTS.find(item=>item.slug===slug)!;
export const metadata = {title: post.title + " | TrueProceeds", description:post.excerpt, alternates:{canonical:"/blog/"+slug}};

export default function Page(){
  return <Reading guide title={post.title} intro={post.excerpt}>

    <h2>Find the missing three percentage points</h2>
    <p>Consider the US domestic card example on <a href="https://stripe.com/pricing">Stripe’s pricing page</a>. A $10 successful payment at 2.9% plus $0.30 costs $0.29 in percentage fees and $0.30 in fixed fees. That leaves $9.41. The effective rate is $0.59 divided by $10, or 5.9%.</p>
    <p>For 500 payments the merchant collects $5,000. Percentage charges total $145, fixed charges total $150 and the modeled fee is $295. No foreign cards or disputes are needed to explain the difference.</p>
    <Example kind="effective"/>
    <h2>Where does the rate cross 5%?</h2>
    <aside>Let P be the ticket price in dollars. Solve 0.029 + 0.30 ÷ P = 0.05. The result is $14.2857, so the first whole-cent price below 5% in this unrounded model is $14.29.</aside>
    <p>A processor that rounds each individual charge can produce a slightly different boundary. For an invoice audit, aggregate the actual fee rows and divide by the matching captured sales. The model rounds at the end.</p>
    <h2>Why averaging your plan rates misleads</h2>
    <p>Suppose you have 400 payments of $5 and 100 of $30. The two modeled rates are 8.9% and 3.9%. Their simple average is 6.4%. But the two plans contribute $2,000 and $3,000 in sales, respectively. Weighting by sales produces 5.9%, exactly the same result as the $10 average ticket.</p>
    <p>This shortcut works with one linear quote and no per-charge rounding. If the $30 plan uses a different provider, calculate each group separately, sum the fees and divide by total sales. Include a monthly plan fee just once. A $25 monthly fee on $5,000 adds another half percentage point.</p>
    <p>Run both plans in the <Link href="/tools/payment-fee-calculator">payment fee calculator</Link>. For a different comparison, hold gross sales constant and <Link href="/blog/stripe-vs-paypal-saas-independent">vary order count across Stripe and PayPal</Link>.</p>
    <p className="text-sm text-slate-600">Fictional USD transactions for planning. <Link href="/methodology">How we calculate</Link> · <Link href="/contact">Suggest a correction</Link></p>
  </Reading>;
}
