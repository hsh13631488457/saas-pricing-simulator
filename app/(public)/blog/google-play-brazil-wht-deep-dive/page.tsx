import Example from "../example";
import { Reading } from "../../reading";
import Link from "next/link";
const title = "Google Play Brazil withholding tax: when do 25% and 35% apply?";
const intro = "Check the payout currency and seller jurisdiction before estimating Brazilian withholding. A $100 example shows why the base matters.";
export const metadata = { title: title + " | TrueProceeds", description: intro, alternates: { canonical: "/blog/google-play-brazil-wht-deep-dive" } };
export default function Page(){
  return <Reading guide title={title} intro={intro}>

    <h2>Check the payout before the rate</h2>
    <p>A buyer pays in reais. That alone does not tell you how much Google will withhold. Open your payments profile and check the currency in which Google pays you. Then check the seller location associated with that profile.</p>
    <ol>
      <li>Filter to Google Play app and in-app purchases by customers in Brazil. Do not include your worldwide sales.</li>
      <li>For payouts in BRL, exclude this non-BRL withholding scenario. Other deductions may still apply.</li>
      <li>For non-BRL payouts, Google describes a default 15% IRRF plus 10% CIDE. Both use the customer price as the base.</li>
      <li>Check the <a href="https://support.google.com/paymentscenter/answer/15152514?hl=en">Google Payments list of jurisdictions</a>. Listed sellers, including Hong Kong at review, face another 10 percentage points of IRRF, bringing the total to 35%. The list covers more than Hong Kong.</li>
    </ol>
    <h2>Reproduce a $100 batch</h2>
    <p>Use ten $10 purchases expressed in USD for illustration. Assume a $10 consumption-tax deduction for the batch and 15% commission on the remaining $90. The $10 is a scenario input, not a Brazilian statutory rate.</p>
    <aside>Customer payments $100 − tax $10 − commission $13.50 = $76.50 before withholding.<br/>Default non-BRL case: $76.50 − $25 = <strong>$51.50</strong>.<br/>Additional IRRF case: $76.50 − $35 = <strong>$41.50</strong>.</aside>
    <p>Keep the assumed consumption deduction at 10% and commission at 15%. Move the sales total to see the gap between the two non-BRL cases. Only the Brazilian share belongs in this example.</p>
    <Example kind="brazil"/>
    <h2>Isolate Brazil in a mixed-market statement</h2>
    <p>A $1,000 batch includes $200 of eligible Brazilian sales and $800 from other markets. On the Brazilian portion, default withholding is $50 and the additional IRRF case totals $70. The $20 difference equals 10% of eligible sales. Applying those rates to the entire batch would incorrectly predict a $100 difference.</p>
    <p>Keep the buyer market, payout currency and seller jurisdiction in separate columns. First <Link href="/blog/google-play-payout-reconciliation">match charges and refunds to the statement</Link>, then compare withholding with the eligible base. A difference that scales with gross sales can indicate a different rate or a different base.</p>
    <p>A common reconciliation error is applying 25% to $76.50. That gives about $19.13 withheld and overstates proceeds by about $5.88 before rounding. Check which column your spreadsheet uses as the base before changing any rate.</p>
    <h2>Check your own statement</h2>
    <p>In <Link href="/">App proceeds</Link>, choose Google Play, clear the markets and select only Brazil. Set the price to 10, transactions to 10 and commission to 15%. Edit the tax deduction to 10%. Change only the withholding selector to isolate the $10 difference.</p>
    <p>When comparing with a payout, match dates, transaction currency, exchange rates and refunds first. Keep a separate line for each adjustment. Ask a qualified adviser about your specific entity and any credits. These examples cannot determine your legal obligations.</p>

    <p className="text-sm text-slate-600">Examples use fictional transactions. <Link href="/methodology">Review assumptions</Link> or <Link href="/contact">report a correction</Link>.</p>
  </Reading>;
}
