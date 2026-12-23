import { Reading } from "../reading";
export const metadata = {title:"Calculation methods and sources | TrueProceeds",description:"Reproduce the store proceeds, processing fee and advertising estimates and identify excluded costs.",alternates:{canonical:"/methodology"}};
export default function Page(){
  return <Reading title="How we calculate proceeds" intro="Every estimate starts from a different unit. Match your statement period, currency and transaction population before comparing numbers.">
    <h2>1. App stores · customer payments</h2>
    <p>The <a href="/">app calculator</a> splits sales evenly across selected markets. A single $20 sale split over two markets represents two $10 allocations. For actual sales of $18 and $2, run each market separately and add the results.</p>
    <aside>Gross = unit price × transactions<br/>Tax = gross × effective deduction share<br/>Commission = (gross − tax) × selected rate<br/>Proceeds = gross − tax − commission − withholding</aside>
    <p>Market percentages are inherited example inputs with no verified effective dates. They are not a current tax table. Edit each share using the consumption tax deducted divided by customer payments. For a tax-inclusive price of $110 with $10 tax, enter 9.09%, even if the tax on the underlying $100 was 10%. Enter zero if the price already excludes that deduction.</p>
    <p>Select 15% or 30% as a scenario. <a href="https://developer.apple.com/app-store/small-business-program/">Apple’s program</a> uses proceeds and related accounts. <a href="https://support.google.com/googleplay/android-developer/answer/112622?hl=en">Google Play</a> distinguishes enrollment, revenue tiers and auto-renewing subscriptions. Split mixed rates into separate runs.</p>
    <p>Only <a href="/blog/google-play-brazil-wht-deep-dive">Google Play sales in Brazil</a> include a withholding scenario. A zero elsewhere means no deduction modeled. Check your reports for other withholding, credits or adjustments.</p>
    <h2>2. Web sales · successful payments</h2>
    <aside>Cost = sales × percentage + successful payments × fixed fee + monthly fee<br/>Effective fee = cost ÷ sales, undefined at zero sales</aside>
    <p>The <a href="/tools/payment-fee-calculator">comparison tool</a> uses US domestic USD examples from <a href="https://stripe.com/pricing">Stripe</a>, <a href="https://www.paypal.com/us/business/paypal-business-fees">PayPal Checkout</a>, <a href="https://www.paypal.com/us/business/accept-payments/checkout">PayPal Expanded Checkout</a> and <a href="https://www.airwallex.com/en-us/payments">Airwallex</a>. The home page uses the first two without monthly charges. Changing markets does not localize these quotes.</p>
    <p>At $20, a 2.9% + $0.30 quote costs $0.88 per payment. A 2.5% + $0.10 quote costs $0.60. A $49 monthly charge on the second quote is recovered at $49 ÷ $0.28 = 175 payments. Calculate <a href="/blog/payment-gateway-chargeback-costs">failed attempts and disputes</a> separately.</p>
    <h2>3. Advertising · impressions</h2>
    <p>The <a href="/tools/app-ad-revenue-calculator">ad forecast</a> multiplies daily users by requests per user, the share that produce impressions and days. Multiply impressions by publisher eCPM and divide by 1,000. With 40,000 requests and 32,000 impressions, use 80%. A filled request that never displays earns no impression in this model.</p>
    <h2>Reconcile the difference</h2>
    <p>We round for display after computing totals. Providers may round per charge. Match refunds, FX, reserves and payouts by settlement period before treating a variance as a fee. Public prices were checked December 23, 2026. <a href="/contact">Report a change</a> with a dated source.</p>
  </Reading>;
}
