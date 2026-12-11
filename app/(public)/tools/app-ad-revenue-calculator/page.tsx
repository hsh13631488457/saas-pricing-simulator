import type { Metadata } from "next";
import { ToolPage } from "../calculator-ui";
import Calculator from "./calculator";
import Link from "next/link";

export const metadata: Metadata = {
  title: "App Ad Revenue Calculator — Estimate eCPM Earnings | TrueProceeds",
  description: "Estimate mobile app and game advertising revenue with daily active users, ad requests, impressions, eCPM and forecast period. Compare eCPM scenarios.",
  alternates: { canonical: "/tools/app-ad-revenue-calculator" },
};

export default function Page() {
  return <ToolPage title="App ad revenue calculator" intro="Estimate advertising earnings for a mobile app or game. Model daily users, ad opportunities, the proportion actually shown, and publisher eCPM — then see the effect of changing ad yield." article={<>
    <h2 className="text-xl font-bold text-zinc-100">How to estimate in-app advertising earnings</h2>
    <p>Daily active users tell you how many people use the app each day, not how many have installed it. Multiply DAU by average ad requests per user and the number of days, then apply the percentage of those requests that actually become impressions. An ad request is not necessarily a displayed ad: some requests are unfilled or never shown.</p>
    <p className="rounded-lg bg-zinc-800 p-4 font-mono text-sm">Revenue = DAU × requests/user/day × days × impression rate × publisher eCPM ÷ 1,000.</p>
    <p>Use the publisher-side eCPM from your ad dashboard, meaning revenue per thousand impressions, rather than an advertiser's bid or cost. The calculator assumes steady average users and ad performance over the selected period.</p>
    <h2 className="text-xl font-bold text-zinc-100">Worked example: a free mobile game</h2>
    <p>A game with 10,000 DAU requests four ads per user each day. If 80% of requests become impressions and publisher eCPM averages $3, it earns an estimated $96 per day, or $2,880 over 30 days. At the same impressions and $1.50 eCPM, the forecast falls to $1,440. These are hypothetical values, not typical market benchmarks.</p>
    <h2 className="text-xl font-bold text-zinc-100">Make your forecast more useful</h2>
    <ul className="list-disc pl-5 space-y-2">
      <li>Run separate scenarios for rewarded video, interstitial and banner ads; add their revenue estimates instead of averaging their eCPMs without weighting.</li>
      <li>Split your audience by country when geography materially changes ad yield.</li>
      <li>For a new app without data, make conservative and optimistic scenarios instead of treating one estimate as guaranteed income.</li>
      <li>Test ad frequency against retention and session length; more requests do not always produce more long-term revenue.</li>
    </ul>
    <h2 className="text-xl font-bold text-zinc-100">Frequently asked questions</h2>
    <h3 className="font-semibold">Is fill rate the same as impression rate?</h3><p>Not always. Some networks report matched requests separately from ads shown. For this tool, enter actual impressions divided by total requests, including any gap between matched and displayed ads.</p>
    <h3 className="font-semibold">Is the result profit?</h3><p>No. It estimates publisher ad revenue before operating expenses, acquisition costs, taxes, refunds or adjustments. Actual finalized earnings may differ.</p>
    <p>For a mixed ad and subscription business, estimate paid app proceeds separately with the <Link href="/" className="underline text-teal-300">revenue simulator</Link>.</p>
  </>}><Calculator /></ToolPage>;
}
