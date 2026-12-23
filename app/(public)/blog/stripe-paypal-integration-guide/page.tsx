import { Reading } from "../../reading";
import Link from "next/link";
const title = "Stripe and PayPal in Next.js: verify payment before fulfillment";
const intro = "A one-time checkout walkthrough for a $20 order, including retries, duplicate notifications and a browser that closes after payment.";
export const metadata = { title: title + " | TrueProceeds", description: intro, alternates: { canonical: "/blog/stripe-paypal-integration-guide" } };
export default function Page(){
  return <Reading guide title={title} intro={intro}>

    <h2>Start with one order and separate payment attempts</h2>
    <p>Suppose order A17 is a $20 one-time upgrade. Your customer starts a card payment, sees a timeout and tries PayPal. Both attempts can eventually succeed. Keep a single order record and one attempt record per provider operation. Never overwrite the first provider ID with the second.</p>
    <h2>What each route should own</h2>
    <ol>
      <li><code>POST /api/orders</code> authenticates the customer, checks the product and stores an immutable quote. Read the price on the server. A browser sends a product choice, never the amount to charge.</li>
      <li><code>POST /api/payments</code> verifies ownership and creates or resumes an attempt. Use a stable idempotency key per operation where supported. A17 is 2000 cents for Stripe and USD 20.00 for PayPal. Bind the provider identifier to the attempt before returning checkout details.</li>
      <li>For Stripe, mount the Payment Element with the relevant client secret. Confirm on the client and have the server verify the <a href="https://docs.stripe.com/payments/payment-intents/verifying-status">PaymentIntent status</a>. Processing stays pending. A redirect alone cannot authorize delivery.</li>
      <li>For PayPal, buyer approval permits a capture request. Call the <a href="https://developer.paypal.com/docs/api/orders/v2/">Orders API</a> from the server and check the actual capture in the purchase unit. For this single-capture example, require a completed capture for the full expected currency and amount.</li>
      <li><code>GET /api/orders/A17</code> returns the signed-in buyer’s order state. Show pending while confirmation is outstanding. Closing this page must not prevent delivery.</li>
    </ol>
    <h2>One fulfillment decision</h2>
    <p>Verify provider notifications using the official <a href="https://docs.stripe.com/webhooks">Stripe webhook guide</a> or <a href="https://developer.paypal.com/api/rest/webhooks/">PayPal webhook guide</a>. Reconcile the merchant account, environment, order link, amount and currency on the server. Use the same decision for a capture response and its later notification.</p>
    <aside>In one database transaction, record the event once, lock the order and record the verified payment. For the first full payment, queue fulfillment with a unique order key. For a second distinct payment, flag a possible duplicate charge for review. Never deliver twice.</aside>
    <h2>Acceptance tests before launch</h2>
    <ol><li>Close the browser during confirmation. The order should settle through a verified notification or later reconciliation.</li><li>Replay one notification twice. Expect one payment and one delivery.</li><li>Return a pending capture. Show pending until a later verified outcome.</li><li>Complete both providers for A17. Expect two payment records, one upgrade and a review task.</li></ol>
    <p>Keep sandbox and live credentials separate. This example excludes subscriptions, partial captures and refunds. Use the <Link href="/tools/payment-fee-calculator">fee calculator</Link> with successful payments, then reconcile duplicate charges separately.</p>

    <p className="text-sm text-slate-600">Examples use fictional transactions. <Link href="/methodology">Review assumptions</Link> or <Link href="/contact">report a correction</Link>.</p>
  </Reading>;
}
