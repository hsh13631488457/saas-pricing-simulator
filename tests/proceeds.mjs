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

import { examples } from "../app/(public)/blog/examples.ts";
function check(name, input, expected) {
  const rows = examples[name].run(input);
  expected.forEach((value, i) => assert.ok(Math.abs(rows[i][1]-value)<1e-7, name+" at "+input));
}
check("payout",5,[950,142.5,807.5]);
check("payout",100,[0,0,0]);
check("brazil",100,[76.5,51.5,41.5]);
check("brazil",200,[153,103,83]);
check("gateway",1000,[100,20,.125]);
check("gateway",950,[95,15,.11875]);
check("effective",10,[295,4705,5.9]);
check("dispute",5,[700,100,600]);
check("dispute",20,[700,400,300]);
check("acceptance",90,[173600,173200,-400]);
check("acceptance",90.21,[173600,173605.30,5.30]);
check("acceptance",91,[173600,175130,1530]);
console.log("Guide scenarios passed");
