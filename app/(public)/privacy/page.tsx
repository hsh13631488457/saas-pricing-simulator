import Link from "next/link";

export const metadata = {
  alternates: { canonical: "/privacy" },
  title: "Privacy Policy — Global App & SaaS Revenue Simulator",
  description: "Privacy policy for the Global App & SaaS Revenue Simulator.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col">
      <header className="border-b border-zinc-800 px-4 sm:px-6 py-3 sm:py-4 flex items-center gap-2 sm:gap-3 shrink-0">
        <Link href="/" className="flex items-center gap-2 sm:gap-3 hover:opacity-80 transition-opacity min-w-0">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center font-bold text-xs sm:text-sm text-slate-900 shrink-0">G$</div>
          <h1 className="text-sm sm:text-lg font-semibold tracking-tight truncate">
            <span className="sm:hidden">Revenue Simulator</span>
            <span className="hidden sm:inline">Global App &amp; SaaS Revenue Simulator</span>
          </h1>
        </Link>
      </header>

      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <Link href="/" className="text-sm text-teal-400 hover:text-teal-300 transition-colors">← Back to Simulator</Link>

        <article className="mt-6 space-y-5 sm:space-y-6 text-sm sm:text-base text-zinc-300 leading-relaxed">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-zinc-100">Privacy Policy</h1>
            <p className="text-xs sm:text-sm text-zinc-500 mt-2">Last updated: December 11, 2026</p>
          </div>

          <p>This policy covers the public TrueProceeds calculators and guides. They are available without registration. The site also hosts separate payment sandbox demonstrations intended for technical testing, not public calculator use.</p>
          <h2 className="text-xl font-semibold text-zinc-100">Calculator inputs</h2>
          <p>Calculator values and results are processed in your browser. The public calculators do not intentionally send those values to our servers or Google Analytics. Do not enter personal or payment credentials into the public tools.</p>
          <h2 className="text-xl font-semibold text-zinc-100">Hosting and analytics</h2>
          <p>Our hosting provider may process request information such as IP address, browser information, referring URL and time for operation, security and diagnostics. With your permission, the public site loads Google Analytics to measure visits and interactions. Google may process device, browser and usage information and use cookies. See <a className="underline text-teal-300" href="https://policies.google.com/technologies/partner-sites">how Google uses information from partner sites</a>.</p>
          <h2 className="text-xl font-semibold text-zinc-100">Cookies and preferences</h2>
          <p>We store your analytics choice locally in your browser. You can change it at any time using Analytics preferences below any public page. Declining disables future analytics collection; it does not itself delete previously collected data or existing browser cookies. You can also clear site data using your browser settings.</p>
          <h2 className="text-xl font-semibold text-zinc-100">Advertising</h2>
          <p>The public site includes an AdSense ownership verification tag and ads.txt file. Advertising scripts are not enabled in this version. If ads are introduced, this notice and applicable consent controls will be updated before ad serving is enabled.</p>
          <h2 className="text-xl font-semibold text-zinc-100">Payment sandbox demonstrations</h2>
          <p>Separate payment testing pages communicate with our testing endpoints and the selected payment provider. Payment and credential handling depends on that testing flow. Use sandbox credentials and test data only; never submit live card data or production secrets. Public analytics and advertising are not loaded on those pages.</p>
          <h2 className="text-xl font-semibold text-zinc-100">Updates</h2>
          <p>We update this notice when the service or its data handling changes. The date above identifies the current version.</p>
        </article>
      </main>

      <footer className="border-t border-zinc-800 px-4 sm:px-6 py-6 text-center text-sm text-zinc-500">
        <p className="text-xs sm:text-sm">&copy; 2026 Global App &amp; SaaS Revenue Simulator. All rights reserved.</p>
        <div className="mt-3 flex justify-center gap-3 sm:gap-4 flex-wrap text-xs sm:text-sm">
          <Link href="/privacy" className="hover:text-zinc-300 transition-colors">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-zinc-300 transition-colors">Terms of Service</Link>
          <Link href="/disclaimer" className="hover:text-zinc-300 transition-colors">Disclaimer</Link>
        </div>
      </footer>
    </div>
  );
}
