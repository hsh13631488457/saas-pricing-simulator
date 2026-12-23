import { Reading } from "../reading";
export const metadata = {title:"Contact and corrections | TrueProceeds",description:"Report an outdated rate or reproduce a calculator discrepancy using public information.",alternates:{canonical:"/contact"}};
export default function Page(){
  return <Reading title="Contact and corrections" intro="Report a calculation error, flag an outdated source or suggest a scenario through our public GitHub issue tracker.">
    <aside>Issues are public and require a GitHub account. Never include customer information, payment IDs, credentials, private pricing, screenshots of statements or account details.</aside>
    <h2>What helps us reproduce a problem?</h2>
    <ol><li>Include the page URL and the name of the tool or guide.</li><li>Give a fictional example with the inputs, expected result and displayed result.</li><li>For a rule change, add the official URL, market, product and effective date.</li></ol>
    <p>For example, if a quote charges 3% plus $0.30 on ten $20 payments, the expected fee is $6 + $3 = $9. Include any monthly charge separately.</p>
    <p><a href="https://github.com/hsh13631488457/saas-pricing-simulator/issues/new">Open a public issue on GitHub ↗</a></p>
    <p>We check reported differences against the <a href="/methodology">published assumptions</a>. For a missing payout, billing dispute or confidential issue, use your payment provider’s private support channel. We cannot access or modify your account.</p>
  </Reading>;
}
