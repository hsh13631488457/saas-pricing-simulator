import { Reading } from "../reading";
export const metadata = {title:"About TrueProceeds", description:"Why we model app revenue and payment costs, how examples are built and how to check a result.", alternates:{canonical:"/about"}};
export default function Page(){
  return <Reading title="About TrueProceeds" intro="We build calculators for people who need to explain the gap between a customer payment and a bank deposit.">
    <h2>Start with the decision</h2>
    <p>Imagine a $20 subscription. A founder comparing processor quotes needs a cost per successful charge. A payments team investigating a smaller payout needs to count failed attempts, refunds and settlement adjustments too. One headline percentage cannot answer both questions.</p>
    <p>TrueProceeds grew out of practical work on app monetization, payment operations and reconciliation. The project publishes under the TrueProceeds name. We use hypothetical amounts so readers can reproduce each example without sharing merchant records.</p>
    <h2>Choose the right tool</h2>
    <p>Use <a href="/">app proceeds</a> for a store commission scenario, <a href="/tools/payment-fee-calculator">payment fees</a> to compare two quotes at the same volume, or <a href="/tools/app-ad-revenue-calculator">ad revenue</a> to forecast earnings from impressions.</p>
    <h2>How we check a guide</h2>
    <p>We separate published provider terms from assumptions, show the arithmetic and identify missing costs. Public prices can differ from your contract. Check the <a href="/methodology">calculation methods</a> before comparing a result to a statement. TrueProceeds is an independent project and does not speak for any provider.</p>
    <p>Found a discrepancy? <a href="/contact">Send a correction</a> with a public source or a fictional example.</p>
  </Reading>;
}
