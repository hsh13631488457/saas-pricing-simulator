"use client";

import { useUsage } from "./usage";
import { useState, useMemo } from "react";
import Link from "next/link";
import { brazilWht, storeProceeds, paymentFees } from "./tools/formulas";
import { selectPreset } from "./tools/payment-fee-calculator/presets";
import { Summary, Jump } from "./summary";
import ToolLinks from "./tool-links";

// ─── Tax rate dictionary (value / 10000) ───
const EXAMPLE_DEDUCTION_BPS: Record<string, number> = {"HND":0,"BRN":0,"ZAF":1500,"PER":1800,"NAM":0,"MOZ":0,"JAM":0,"LVA":2101,"EGY":1400,"DEU":1900,"FRA":2000,"BRB":1751,"TUR":2632,"BRA":1445,"UGA":2421,"LUX":1699,"TUN":0,"FIN":2550,"NIC":0,"AGO":0,"HUN":2700,"BIH":1699,"MWI":0,"PLW":0,"DMA":0,"GBR":2035,"TTO":0,"BHR":999,"LTU":2101,"BHS":999,"NPL":1533,"JPN":978,"MNG":0,"SAU":1499,"MNE":0,"KAZ":1600,"SRB":2000,"AFG":0,"XKS":1800,"MEX":1600,"YEM":0,"IND":1801,"CRI":0,"ROU":2100,"GRC":2401,"GRD":0,"TKM":0,"TCD":0,"TCA":0,"MMR":0,"CIV":1800,"CAN":0,"VGB":0,"NOR":2500,"CZE":2100,"JOR":0,"BGR":2000,"LCA":0,"MUS":1500,"ZWE":2159,"NGA":750,"GAB":0,"HKG":0,"LKA":0,"LBY":0,"AUT":2000,"AUS":1000,"MDV":0,"BOL":0,"RWA":0,"LBR":0,"SYC":0,"CYP":1900,"LBN":0,"PRY":0,"CYM":0,"VNM":1111,"TJK":1400,"MLT":1800,"PRT":2299,"IDN":1100,"MDG":0,"KHM":999,"HRV":2502,"BWA":0,"MLI":0,"MDA":2000,"CPV":0,"CHN":0,"CHL":1900,"GHA":2000,"CHE":809,"KGZ":1199,"VEN":0,"UKR":2000,"SGP":899,"PAN":0,"BFA":0,"PAK":0,"LAO":999,"TZA":2041,"NER":0,"SWZ":0,"ITA":2251,"ALB":2000,"ECU":0,"VUT":0,"ATG":0,"RUS":2200,"KOR":1000,"ZMB":1598,"MSR":0,"BMU":0,"DZA":0,"BEN":1800,"KWT":0,"ISR":0,"BEL":2101,"MKD":0,"EST":2401,"ISL":2401,"ESP":2128,"USA":0,"COL":1900,"SWE":2500,"URY":165,"COG":0,"COD":0,"PHL":1200,"BLZ":0,"MRT":0,"THA":700,"SVN":2202,"SVK":2299,"IRQ":0,"BLR":2000,"NLD":2101,"VCT":0,"QAT":0,"IRL":2299,"MAR":0,"KNA":0,"SEN":1800,"BTN":499,"UZB":1199,"ARM":2000,"GNB":0,"ARG":0,"KEN":1626,"ARE":500,"TON":0,"SUR":999,"OMN":499,"GEO":1800,"MAC":0,"POL":2299,"AZE":1800,"TWN":772,"GUY":0,"CMR":1923,"MYS":800,"DOM":0,"FSM":0,"GMB":0,"SLV":0,"AIA":0,"NRU":0,"STP":0,"SLE":0,"SLB":0,"PNG":0,"FJI":0,"NZL":1501,"GTM":0,"DNK":2500};

const COUNTRY_NAMES: Record<string, string> = {
  HND:"Honduras",BRN:"Brunei",ZAF:"South Africa",PER:"Peru",NAM:"Namibia",MOZ:"Mozambique",JAM:"Jamaica",LVA:"Latvia",EGY:"Egypt",DEU:"Germany",
  FRA:"France",BRB:"Barbados",TUR:"Turkey",BRA:"Brazil",UGA:"Uganda",LUX:"Luxembourg",TUN:"Tunisia",FIN:"Finland",NIC:"Nicaragua",AGO:"Angola",
  HUN:"Hungary",BIH:"Bosnia & Herzegovina",MWI:"Malawi",PLW:"Palau",DMA:"Dominica",GBR:"United Kingdom",TTO:"Trinidad & Tobago",BHR:"Bahrain",LTU:"Lithuania",BHS:"Bahamas",
  NPL:"Nepal",JPN:"Japan",MNG:"Mongolia",SAU:"Saudi Arabia",MNE:"Montenegro",KAZ:"Kazakhstan",SRB:"Serbia",AFG:"Afghanistan",XKS:"Kosovo",MEX:"Mexico",
  YEM:"Yemen",IND:"India",CRI:"Costa Rica",ROU:"Romania",GRC:"Greece",GRD:"Grenada",TKM:"Turkmenistan",TCD:"Chad",TCA:"Turks & Caicos",MMR:"Myanmar",
  CIV:"Côte d'Ivoire",CAN:"Canada",VGB:"British Virgin Islands",NOR:"Norway",CZE:"Czechia",JOR:"Jordan",BGR:"Bulgaria",LCA:"Saint Lucia",MUS:"Mauritius",ZWE:"Zimbabwe",
  NGA:"Nigeria",GAB:"Gabon",HKG:"Hong Kong",LKA:"Sri Lanka",LBY:"Libya",AUT:"Austria",AUS:"Australia",MDV:"Maldives",BOL:"Bolivia",RWA:"Rwanda",
  LBR:"Liberia",SYC:"Seychelles",CYP:"Cyprus",LBN:"Lebanon",PRY:"Paraguay",CYM:"Cayman Islands",VNM:"Vietnam",TJK:"Tajikistan",MLT:"Malta",PRT:"Portugal",
  IDN:"Indonesia",MDG:"Madagascar",KHM:"Cambodia",HRV:"Croatia",BWA:"Botswana",MLI:"Mali",MDA:"Moldova",CPV:"Cape Verde",CHN:"China",CHL:"Chile",
  GHA:"Ghana",CHE:"Switzerland",KGZ:"Kyrgyzstan",VEN:"Venezuela",UKR:"Ukraine",SGP:"Singapore",PAN:"Panama",BFA:"Burkina Faso",PAK:"Pakistan",LAO:"Laos",
  TZA:"Tanzania",NER:"Niger",SWZ:"Eswatini",ITA:"Italy",ALB:"Albania",ECU:"Ecuador",VUT:"Vanuatu",ATG:"Antigua & Barbuda",RUS:"Russia",KOR:"South Korea",
  ZMB:"Zambia",MSR:"Montserrat",BMU:"Bermuda",DZA:"Algeria",BEN:"Benin",KWT:"Kuwait",ISR:"Israel",BEL:"Belgium",MKD:"North Macedonia",EST:"Estonia",
  ISL:"Iceland",ESP:"Spain",USA:"United States",COL:"Colombia",SWE:"Sweden",URY:"Uruguay",COG:"Congo (Brazzaville)",COD:"DR Congo",PHL:"Philippines",BLZ:"Belize",
  MRT:"Mauritania",THA:"Thailand",SVN:"Slovenia",SVK:"Slovakia",IRQ:"Iraq",BLR:"Belarus",NLD:"Netherlands",VCT:"Saint Vincent",QAT:"Qatar",IRL:"Ireland",
  MAR:"Morocco",KNA:"Saint Kitts & Nevis",SEN:"Senegal",BTN:"Bhutan",UZB:"Uzbekistan",ARM:"Armenia",GNB:"Guinea-Bissau",ARG:"Argentina",KEN:"Kenya",ARE:"UAE",
  TON:"Tonga",SUR:"Suriname",OMN:"Oman",GEO:"Georgia",MAC:"Macau",POL:"Poland",AZE:"Azerbaijan",TWN:"Taiwan",GUY:"Guyana",CMR:"Cameroon",
  MYS:"Malaysia",DOM:"Dominican Republic",FSM:"Micronesia",GMB:"Gambia",SLV:"El Salvador",AIA:"Anguilla",NRU:"Nauru",STP:"São Tomé & Príncipe",SLE:"Sierra Leone",SLB:"Solomon Islands",
  PNG:"Papua New Guinea",FJI:"Fiji",NZL:"New Zealand",GTM:"Guatemala",DNK:"Denmark",
};

const POPULAR_MARKETS: { code: string; name: string }[] = Object.keys(EXAMPLE_DEDUCTION_BPS)
  .map((code) => ({ code, name: COUNTRY_NAMES[code] ?? code }))
  .sort((a, b) => a.name.localeCompare(b.name));

type Platform = "apple" | "google" | "stripe" | "paypal";
type Scenario = "brl" | "standard" | "extra";

interface CountryResult {
  code: string;
  name: string;
  gross: number;
  tax: number;
  commission: number;
  wht: number;
  net: number;
}

function fmt(n: number) {
  return n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

import { POSTS as BLOG_POSTS } from "./guides";

// ─── SVG Icons ───
function IconGlobe() {
  return (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>);
}
function IconChevron({ open }: { open: boolean }) {
  return (<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}><path d="M6 9l6 6 6-6"/></svg>);
}
function IconCheck() {
  return (<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5"/></svg>);
}


export default function Home() {
  const [scenario, setScenario] = useState<Scenario>("standard");
  const [platform, setPlatform] = useState<Platform>("apple");
  const [rates, setRates] = useState<Record<string, number>>({});
  const [unitPrice, setUnitPrice] = useState(20);
  const [transactions, setTransactions] = useState(2);
  const grossSales = unitPrice * transactions;
  const [selectedMarkets, setSelectedMarkets] = useState<string[]>(["USA", "JPN"]);
  const [commissionPct, setCommission] = useState(15);
  const [marketsOpen, setMarketsOpen] = useState(false);

  const isAppStore = platform === "apple" || platform === "google";

  const toggleMarket = (code: string) => {
    setSelectedMarkets((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]
    );
  };

  const results = useMemo(() => {
    const n = selectedMarkets.length || 1;
    const perGross = grossSales / n;
    const perTx = transactions / n;

    return selectedMarkets.map((code): CountryResult => {
      const mkt = POPULAR_MARKETS.find((m) => m.code === code);
      const store = storeProceeds(perGross, rates[code] ?? EXAMPLE_DEDUCTION_BPS[code] / 100,
        commissionPct, brazilWht(platform, code, scenario));
      const quote = selectPreset(platform === "stripe" ? "stripe" : "paypal-checkout");
      const { tax, commission, wht } = isAppStore ? store : {
        tax: 0, wht: 0, commission: paymentFees(unitPrice, perTx, quote.rate, quote.fixed, 0).fees
      };

      return {
        code,
        name: mkt?.name ?? code,
        gross: perGross,
        tax,
        commission,
        wht,
        net: perGross - tax - commission - wht,
      };
    });
  }, [grossSales, transactions, selectedMarkets, platform, scenario, rates, commissionPct, unitPrice, isAppStore]);

  const totals = useMemo(() => {
    const t = { gross: 0, tax: 0, commission: 0, wht: 0, net: 0 };
    for (const r of results) {
      t.gross += r.gross;
      t.tax += r.tax;
      t.commission += r.commission;
      t.wht += r.wht;
      t.net += r.net;
    }
    return t;
  }, [results]);

  const track = useUsage("app_proceeds",
    [scenario, platform, rates, unitPrice, transactions, selectedMarkets, commissionPct],
    selectedMarkets.length > 0 && unitPrice > 0 && Number.isFinite(totals.net));
  const margin = totals.gross > 0 ? (totals.net / totals.gross) * 100 : 0;

  const waterfallItems = totals.gross > 0 ? [
    { label: "Net Proceeds", value: totals.net, pct: (totals.net / totals.gross) * 100, color: "#0b967c", textColor: "#064e3b" },
    { label: "Consumption Tax", value: totals.tax, pct: (totals.tax / totals.gross) * 100, color: "#eb8056", textColor: "#450a0a" },
    { label: "Commission", value: totals.commission, pct: (totals.commission / totals.gross) * 100, color: "#6383dc", textColor: "#431407" },
    { label: "Withholding Tax", value: totals.wht, pct: (totals.wht / totals.gross) * 100, color: "#9c72c8", textColor: "#3b0764" },
  ] : [];

  return (
    <div className="min-h-screen bg-transparent text-slate-900 flex flex-col">
      <main className="workspace space-y-8">
        <header><h1>App revenue calculator</h1>
          <p>Estimate what you keep after taxes and fees. Compare markets with an equal share of sales.</p>
        </header>
        <Jump label="Net proceeds" value={selectedMarkets.length ? "$"+fmt(totals.net) : "Select markets"}/>
        <section className="grid lg:grid-cols-[420px_minmax(0,1fr)] gap-4 sm:gap-6">

          {/* ═══ LEFT: FORM ═══ */}
          <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-4 sm:space-y-5 self-start min-w-0">
            <h2 className="formtitle">Sales assumptions</h2>

            {/* Platform */}
            <div className="space-y-1.5">
              <label className="text-sm text-slate-700">Platform</label>
              <select aria-label="Platform" value={platform} onChange={(e) => { setPlatform(e.target.value as Platform); track("platform_change", { selected_platform: e.target.value }); }} className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500/50">
                <option value="apple">Apple App Store</option>
                <option value="google">Google Play</option>
                <option value="stripe">Stripe (Web)</option>
                <option value="paypal">PayPal (Web)</option>
              </select>
            </div>

            {/* Unit Price + Transactions */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-sm text-slate-700">Unit Price ($)</label>
                <input type="number" min={0} step="0.01" aria-label="Unit Price" value={unitPrice} onChange={(e) => setUnitPrice(Math.max(0, Number(e.target.value)))} className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-900 tabular-nums focus:outline-none focus:ring-2 focus:ring-teal-500/50" />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm text-slate-700">Transactions</label>
                <input type="number" min={1} aria-label="Transactions" value={transactions} onChange={(e) => setTransactions(Math.max(1, Math.floor(Number(e.target.value))))} className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-900 tabular-nums focus:outline-none focus:ring-2 focus:ring-teal-500/50" />
              </div>
            </div>
            <div className="text-sm rounded-lg bg-teal-50 text-teal-900 p-3">
              Gross sales = <span className="text-slate-700 tabular-nums">${fmt(grossSales)}</span> ({transactions.toLocaleString("en-US")} × ${fmt(unitPrice)})
            </div>

            {/* Target Markets Multi-select */}
            <div className="space-y-1.5">
              <label className="text-sm text-slate-700 flex items-center gap-1.5">
                <IconGlobe /> Target Markets
                <span className="text-slate-600 text-xs ml-auto">{selectedMarkets.length} selected</span>
              </label>
              <button aria-expanded={marketsOpen} onClick={() => setMarketsOpen(!marketsOpen)} className="w-full flex items-center justify-between bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-900 hover:border-slate-300 transition-colors">
                <span className="truncate">
                  {selectedMarkets.length === 0 ? "Select markets..." : selectedMarkets.map((c) => POPULAR_MARKETS.find((m) => m.code === c)?.name ?? c).join(", ")}
                </span>
                <IconChevron open={marketsOpen} />
              </button>
              {marketsOpen && (
                <div className="bg-white border border-slate-200 rounded-lg max-h-52 overflow-y-auto">
                  <div className="flex gap-2 px-3 py-2 border-b border-slate-200 sticky top-0 bg-white z-10">
                    <button
                      onClick={() => { setSelectedMarkets(POPULAR_MARKETS.map((m) => m.code)); track("market_change", { market_code: "all", market_action: "all" }); }}
                      className="text-xs text-teal-800 hover:text-teal-800 transition-colors"
                    >
                      Select All
                    </button>
                    <span className="text-zinc-600">|</span>
                    <button
                      onClick={() => { setSelectedMarkets([]); track("market_change", { market_code: "all", market_action: "clear" }); }}
                      className="text-xs text-slate-600 hover:text-slate-700 transition-colors"
                    >
                      Deselect All
                    </button>
                  </div>
                  {POPULAR_MARKETS.map((m) => {
                    const checked = selectedMarkets.includes(m.code);
                    const rate = rates[m.code] ?? EXAMPLE_DEDUCTION_BPS[m.code] / 100;
                    return (
                      <button key={m.code} onClick={() => { toggleMarket(m.code); track("market_change", { market_code: m.code, market_action: checked ? "remove" : "add" }); }} className={`w-full flex items-center gap-2 px-3 py-1.5 text-sm hover:bg-slate-50 transition-colors ${checked ? "text-teal-800" : "text-slate-700"}`}>
                        <span className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${checked ? "bg-teal-500 border-teal-500" : "border-slate-300"}`}>
                          {checked && <IconCheck />}
                        </span>
                        <span className="text-left flex-1">{m.name}</span>
                        <span className="text-slate-600 text-xs tabular-nums">{!isAppStore ? "" : rate > 0 ? `${rate.toFixed(2)}%` : "0%"}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {isAppStore ? <div className="space-y-4 text-sm">
              <label className="block">Commission scenario
                <select className="block mt-2 w-full rounded-lg bg-white border border-slate-200 p-2" value={commissionPct} onChange={e=>setCommission(Number(e.target.value))}>
                  <option value={15}>15% of sales after tax</option><option value={30}>30% of sales after tax</option>
                </select>
              </label>
              <p className="text-xs text-slate-700">Choose the rate in your agreement. Run different rate periods separately. We do not infer eligibility from gross sales.</p>
              {platform === "google" && selectedMarkets.includes("BRA") && <label className="block">Brazil · Google Play withholding
                <select className="block w-full mt-2 rounded-lg bg-white border border-slate-200 p-2" value={scenario} onChange={e=>setScenario(e.target.value as Scenario)}>
                  <option value="standard">Non-BRL payout · 25% default</option>
                  <option value="extra">Non-BRL · listed jurisdiction · 35%</option>
                  <option value="brl">BRL payout · exclude this WHT</option>
                </select>
                <Link className="block mt-2 text-xs text-teal-800 underline" href="/blog/google-play-brazil-wht-deep-dive">Check the additional 10% and see an example</Link>
              </label>}
              <details className="rounded-xl border border-slate-300 p-3" open={selectedMarkets.length === 1}>
                <summary className="cursor-pointer text-teal-800">Edit tax deductions by market</summary>
                <p className="text-xs text-slate-700 my-2">Example shares of gross sales only. Replace with tax deducted ÷ customer payments × 100 from your statement.</p>
                <div className="max-h-48 overflow-auto space-y-2">{selectedMarkets.map(code=>
                  <label key={code} className="flex items-center justify-between gap-2">{COUNTRY_NAMES[code] ?? code} (%)
                    <input type="number" min="0" max="100" step="0.01" className="w-24 rounded bg-white border border-slate-300 p-2" value={rates[code] ?? EXAMPLE_DEDUCTION_BPS[code]/100}
                      onChange={e=>setRates({...rates,[code]:Math.min(100,Math.max(0,Number(e.target.value)))})}/>
                  </label>)}</div>
                <button className="text-xs underline mt-2" onClick={()=>setRates({})}>Reset all market examples</button>
              </details>
              <p className="text-xs leading-relaxed text-slate-700">Market rates are illustrative. Only Google Play Brazil withholding is modeled. Zero elsewhere means excluded.</p>
            </div> : <p className="text-sm text-slate-700">US domestic {platform === "stripe" ? "Stripe cards · 2.9% + $0.30" : "PayPal Checkout · 3.49% + $0.49"} per successful payment across all selected markets. Tax, FX and international charges excluded.</p>}
            <Link className="block text-sm text-teal-800 underline" href="/methodology">How these estimates work →</Link>
          </div>

          {/* ═══ RIGHT: DASHBOARD ═══ */}
          <div className="min-w-0 space-y-6">
            <Summary label="Estimated net proceeds" value={selectedMarkets.length ? "$"+fmt(totals.net) : "—"}
              note={!selectedMarkets.length ? "Select a market to calculate proceeds." : totals.net<0 ? "Deductions exceed gross sales." : "$"+fmt(totals.net / transactions)+" per sale · $"+fmt(totals.gross - totals.net)+" in deductions"}
              percent={margin >= 0 && totals.gross>0 ? margin : undefined} caption="retained"/>
            {totals.gross > 0 && <section className="panel">
              <div className="flex items-center justify-between flex-wrap gap-2"><h3>Revenue breakdown</h3><small>${fmt(totals.gross)} gross</small></div>
              {margin >= 0 && <div className="flex rounded-full overflow-hidden h-3 mt-5 mb-4" aria-hidden="true">{waterfallItems.map(x=><i key={x.label} style={{width:x.pct+"%",backgroundColor:x.color}}/>)}</div>}
              {waterfallItems.map(x=><div key={x.label} className="ledger"><i style={{background:x.color}}/><span>{x.label}</span><span>{x.pct.toFixed(1)}%</span><b>${fmt(x.value)}</b></div>)}
            </section>}

            {/* Country Detail Table */}
            {results.length > 0 && (
              <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                <div className="px-4 py-3 border-b border-slate-200">
                  <h3 className="text-xs font-semibold text-slate-600 uppercase tracking-widest">By market</h3>
                </div>
                <div className="overflow-auto max-h-[320px]">
                  <table className="w-full text-xs sm:text-sm border-separate border-spacing-0">
                    <thead className="sticky top-0 z-10">
                      <tr className="text-slate-600 text-[10px] sm:text-xs uppercase tracking-wider bg-slate-50">
                        <th className="text-left px-2 sm:px-4 py-2 sm:py-2.5 font-medium bg-slate-50 border-b border-slate-200">Market</th>
                        <th className="text-right px-2 sm:px-4 py-2 sm:py-2.5 font-medium bg-slate-50 border-b border-slate-200">Gross</th>
                        <th className="text-right px-2 sm:px-4 py-2 sm:py-2.5 font-medium bg-slate-50 border-b border-slate-200">Tax</th>
                        <th className="text-right px-2 sm:px-4 py-2 sm:py-2.5 font-medium bg-slate-50 border-b border-slate-200">Comm.</th>
                        <th className="text-right px-2 sm:px-4 py-2 sm:py-2.5 font-medium bg-slate-50 border-b border-slate-200">WHT</th>
                        <th className="text-right px-2 sm:px-4 py-2 sm:py-2.5 font-medium bg-slate-50 border-b border-slate-200">Net</th>
                        <th className="text-right px-2 sm:px-4 py-2 sm:py-2.5 font-medium bg-slate-50 border-b border-slate-200 hidden sm:table-cell">Retained</th>
                      </tr>
                    </thead>
                    <tbody>
                      {results.map((r) => (
                        <tr key={r.code} className="hover:bg-slate-50 transition-colors">
                          <td className="px-2 sm:px-4 py-2 sm:py-2.5 text-slate-800 font-medium border-b border-slate-200 whitespace-nowrap">{r.name} <span className="text-slate-600 hidden sm:inline">({r.code})</span></td>
                          <td className="px-2 sm:px-4 py-2 sm:py-2.5 text-right tabular-nums text-slate-800 border-b border-slate-200 whitespace-nowrap">${fmt(r.gross)}</td>
                          <td className="px-2 sm:px-4 py-2 sm:py-2.5 text-right tabular-nums text-red-700 border-b border-slate-200 whitespace-nowrap">{r.tax > 0 ? `−$${fmt(r.tax)}` : "—"}</td>
                          <td className="px-2 sm:px-4 py-2 sm:py-2.5 text-right tabular-nums text-orange-800 border-b border-slate-200 whitespace-nowrap">−${fmt(r.commission)}</td>
                          <td className="px-2 sm:px-4 py-2 sm:py-2.5 text-right tabular-nums text-purple-800 border-b border-slate-200 whitespace-nowrap">{r.wht > 0 ? `−$${fmt(r.wht)}` : "—"}</td>
                          <td className="px-2 sm:px-4 py-2 sm:py-2.5 text-right tabular-nums text-emerald-700 font-medium border-b border-slate-200 whitespace-nowrap">${fmt(r.net)}</td>
                          <td className="px-2 sm:px-4 py-2 sm:py-2.5 text-right tabular-nums text-slate-700 border-b border-slate-200 whitespace-nowrap hidden sm:table-cell">{r.gross > 0 ? `${((r.net / r.gross) * 100).toFixed(1)}%` : "—"}</td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot className="sticky bottom-0 z-10">
                      <tr className="font-semibold">
                        <td className="px-2 sm:px-4 py-2 sm:py-2.5 text-slate-800 bg-white border-t-2 border-slate-300 whitespace-nowrap">Total</td>
                        <td className="px-2 sm:px-4 py-2 sm:py-2.5 text-right tabular-nums text-slate-800 bg-white border-t-2 border-slate-300 whitespace-nowrap">${fmt(totals.gross)}</td>
                        <td className="px-2 sm:px-4 py-2 sm:py-2.5 text-right tabular-nums text-red-700 bg-white border-t-2 border-slate-300 whitespace-nowrap">{totals.tax > 0 ? `−$${fmt(totals.tax)}` : "—"}</td>
                        <td className="px-2 sm:px-4 py-2 sm:py-2.5 text-right tabular-nums text-orange-800 bg-white border-t-2 border-slate-300 whitespace-nowrap">−${fmt(totals.commission)}</td>
                        <td className="px-2 sm:px-4 py-2 sm:py-2.5 text-right tabular-nums text-purple-800 bg-white border-t-2 border-slate-300 whitespace-nowrap">{totals.wht > 0 ? `−$${fmt(totals.wht)}` : "—"}</td>
                        <td className="px-2 sm:px-4 py-2 sm:py-2.5 text-right tabular-nums text-emerald-700 bg-white border-t-2 border-slate-300 whitespace-nowrap">${fmt(totals.net)}</td>
                        <td className="px-2 sm:px-4 py-2 sm:py-2.5 text-right tabular-nums text-slate-700 bg-white border-t-2 border-slate-300 whitespace-nowrap hidden sm:table-cell">{margin.toFixed(1)}%</td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </div>
            )}
          </div>
        </section>

        <ToolLinks />

        {/* ═══ LATEST BLOG POSTS ═══ */}
        <section className="max-w-full mx-auto">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">Featured Guides</h2>
            <Link href="/blog" className="text-sm text-teal-800 hover:text-teal-800 transition-colors shrink-0">View all →</Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {BLOG_POSTS.filter(p=>["google-play-payout-reconciliation","airwallex-payment-gateway-fees","google-play-brazil-wht-deep-dive","payment-success-rate-vs-fees"].includes(p.slug)).map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="tile group bg-white border border-slate-200 rounded-xl p-4 hover:border-teal-500/50 hover:bg-white transition-all flex flex-col"
              >
                <div className="flex items-center gap-2 text-[11px] text-slate-600 mb-2">
                  <span>{post.date}</span>
                  <span>·</span>
                  <span>{post.readTime}</span>
                </div>
                <h3 className="text-sm font-semibold text-slate-900 group-hover:text-teal-800 transition-colors leading-snug flex-1">
                  {post.title}
                </h3>
                <div className="mt-3 text-xs text-teal-800 group-hover:text-teal-800 transition-colors">Read →</div>
              </Link>
            ))}
          </div>
        </section>

        <article className="max-w-full mx-auto space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">How to interpret your revenue estimate</h2>
          <p>Gross sales are what customers pay before deductions. Proceeds are the amount left after the modeled consumption tax, commission or processing fee, and withholding tax. Neither is necessarily cash deposited in your bank account: refunds, reserves, exchange rates and payout timing can create further differences.</p>
          <h3 className="text-lg font-semibold text-slate-900">A worked example</h3>
          <p>For $100 in customer payments, a $10 tax deduction leaves $90. A 15% commission costs $13.50. With no withholding in this example, estimated proceeds are $76.50.</p>
          <h3 className="text-lg font-semibold text-slate-900">What this simulator can and cannot tell you</h3>
          <ul className="list-disc pl-5 space-y-2">
            <li>Selected markets receive equal shares of total sales. Run markets individually if your actual distribution is uneven.</li>
            <li>Platform fee and country tax inputs are simplified reference assumptions, not verified live rates. Tax-inclusive price treatment, developer location, contracts and eligibility may differ.</li>
            <li>Commission scenarios do not predict program eligibility. See <a className="underline text-teal-800" href="https://developer.apple.com/app-store/small-business-program/">Apple’s program terms</a> and <a className="underline text-teal-800" href="https://support.google.com/googleplay/android-developer/answer/112622">Google Play’s service fee guidance</a>.</li>
            <li>Use actual financial reports and processor quotes before forecasting a business decision. This model excludes refunds, chargebacks, currency conversion and reserves.</li>
          </ul>
          <h3 className="text-lg font-semibold text-slate-900">Where to go next</h3>
          <p>Matching a bank transfer? <Link href="/blog/google-play-payout-reconciliation">Reconcile a Google Play payout</Link> using charges, refunds and fee credits.</p>
          <p>If you sell through a website, use the <Link className="underline text-teal-800" href="/tools/payment-fee-calculator">payment fee calculator</Link> with your own fee quotes. If your app is ad-supported, the <Link className="underline text-teal-800" href="/tools/app-ad-revenue-calculator">advertising revenue calculator</Link> estimates income using impressions and eCPM.</p>
        </article>
      </main>

      {/* Footer */}

    </div>
  );
}
