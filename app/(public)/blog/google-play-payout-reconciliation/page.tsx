import Link from "next/link";
import { Reading } from "../../reading";
import { POSTS } from "../../guides";
import Example from "../example";

const slug = "google-play-payout-reconciliation";
const post = POSTS.find(item=>item.slug===slug)!;
export const metadata = {title: post.title + " | TrueProceeds", description:post.excerpt, alternates:{canonical:"/blog/"+slug}};

export default function Page(){
  return <Reading guide title={post.title} intro={post.excerpt}>

    <h2>Start with the payout you want to explain</h2>
    <p>Your product dashboard shows $1,000 in orders. Your bank shows $807.50. Calling the entire $192.50 difference a platform fee would give you a misleading 19.25% rate. To find the actual rate, keep the order count, the earnings report and the bank transfer separate.</p>
    <p>Use the <a href="https://support.google.com/googleplay/android-developer/answer/2482017?hl=en">Google Play financial report instructions</a> to download the earnings report for the relevant period. Estimated sales are useful for tracking recent activity but can change as transactions arrive. Keep the original file and work on a copy.</p>
    <h2>Build a signed reconciliation</h2>
    <p>Assume all 100 payments were $10 in the same currency, with no taxes or other adjustments. Five were fully refunded. In this example the corresponding fees were credited in the same period. Use the credits actually recorded on your report.</p>
    <div className="overflow-x-auto"><table className="w-full text-sm text-right whitespace-nowrap [&_th]:p-3 [&_td]:p-3 [&_tr]:border-b">
      <thead><tr><th className="text-left">Transaction type</th><th>Signed amount</th><th>Running total</th></tr></thead>
      <tbody>{[["Charge","+$1,000.00","$1,000.00"],["Charge refund","−$50.00","$950.00"],["Google fee","−$150.00","$800.00"],["Google fee refund","+$7.50","$807.50"]].map(row=><tr key={row[0]}><th className="text-left">{row[0]}</th><td>{row[1]}</td><td>{row[2]}</td></tr>)}</tbody>
    </table></div>
    <p>Net fees are $142.50 on $950 of sales after refunds. The fee rate is 15%. Dividing by the original $1,000 would give 14.25% and hide the effect of the refunds. Move the slider to change refund volume while holding the fee rate constant.</p>
    <Example kind="payout"/>
    <h2>When your totals still disagree</h2>
    <ol><li>Group by merchant currency and transaction type. Sum the signed amounts once. Subtracting an already negative refund turns it into a sale.</li>
    <li>Check the transaction dates of both the refund and its fee credit. If the $7.50 credit lands next month, this period closes at $800. Keep the difference open until you can match the later entry.</li>
    <li>Compare the complete earnings total with the corresponding payout record, then match that payment to the bank. Check currency conversion and transfers covering multiple periods separately.</li></ol>
    <p>For <Link href="/blog/google-play-brazil-wht-deep-dive">Brazilian withholding</Link>, use eligible customer payments as the starting point. For a clean baseline here, set <Link href="/">App proceeds</Link> to 95 transactions at $10, one US market, zero tax and 15% commission. It reproduces this simplified net result without modeling individual refunds.</p>
    <p className="text-sm text-slate-600">Fictional USD transactions for planning. <Link href="/methodology">How we calculate</Link> · <Link href="/contact">Suggest a correction</Link></p>
  </Reading>;
}
