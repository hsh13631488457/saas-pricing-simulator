import assert from "node:assert/strict";
import { storeProceeds, brazilWht, paymentFees, adRevenue } from "../app/(public)/tools/formulas.ts";
import { selectPreset } from "../app/(public)/tools/payment-fee-calculator/presets.ts";
for (const [scenario, expected] of [["standard",51.5],["extra",41.5],["brl",76.5]]) {
  const rate = brazilWht("google","BRA",scenario);
  assert.equal(storeProceeds(100,10,15,rate).net, expected);
  assert.equal(brazilWht("apple","BRA",scenario),0);
  assert.equal(brazilWht("google","USA",scenario),0);
}
assert.equal(storeProceeds(80000,0,15,0).commission + storeProceeds(20000,0,30,0).commission,18000);
for (const [id, cost] of [["stripe",440],["paypal-checkout",594],["paypal-card",434],["airwallex",430]]) {
  const preset = selectPreset(id);
  assert.equal(paymentFees(20,500,preset.rate,preset.fixed,0).fees,cost);
}
assert.equal(paymentFees(20,0,3,0.3,49).effectiveRate,null);
assert.equal(paymentFees(20,175,2.9,0.30,0).fees,paymentFees(20,175,2.5,0.10,49).fees);
assert.equal(adRevenue(10000,4,80,3,30).revenue,2880);
console.log("Proceeds, fees and ad revenue examples passed");
