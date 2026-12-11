export type Quote = { rate: number; fixed: number; monthly: number };

export const PRESETS = [
  { id: "stripe", name: "Stripe", label: "Stripe · Domestic cards", rate: 2.9, fixed: 0.30, monthly: 0, source: "https://stripe.com/payments/pricing", note: "US domestic online card payments, standard pricing." },
  { id: "paypal-checkout", name: "PayPal Checkout", label: "PayPal · Checkout", rate: 3.49, fixed: 0.49, monthly: 0, source: "https://www.paypal.com/us/business/paypal-business-fees", note: "US domestic PayPal Checkout; USD fixed fee." },
  { id: "paypal-card", name: "PayPal Expanded Checkout", label: "PayPal · Expanded Checkout cards", rate: 2.89, fixed: 0.29, monthly: 0, source: "https://www.paypal.com/us/business/accept-payments/checkout", note: "US Expanded Checkout credit and debit card pricing." },
  { id: "airwallex", name: "Airwallex", label: "Airwallex · Domestic cards", rate: 2.8, fixed: 0.30, monthly: 0, source: "https://www.airwallex.com/en-us/payments", note: "US domestic card quote. The basic estimate applies the fixed charge to successful payments only; billable failed attempts can increase actual costs." },
  { id: "custom", name: "Custom quote", label: "Custom quote", rate: 2.5, fixed: 0.10, monthly: 49, source: "", note: "Illustrative values. Replace with your own processor or contract quote." },
] as const;

export type PresetId = (typeof PRESETS)[number]["id"];
export type Selection = Quote & { preset: PresetId; edited: boolean };
export function selectPreset(id: PresetId): Selection {
  const p = PRESETS.find(p => p.id === id)!;
  return { preset: id, rate: p.rate, fixed: p.fixed, monthly: p.monthly, edited: false };
}
export function providerName(id: PresetId) {
  return PRESETS.find(p => p.id === id)!.name;
}
