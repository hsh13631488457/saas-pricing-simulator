import Link from "next/link";

export const metadata = {
  alternates: { canonical: "/privacy" },
  title: "Privacy Policy — TrueProceeds",
  description: "Privacy policy for the TrueProceeds.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-transparent text-slate-900 flex flex-col">
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <Link href="/" className="text-sm text-teal-800 hover:text-teal-800 transition-colors">← Back to Simulator</Link>

        <article className="mt-6 space-y-5 sm:space-y-6 text-sm sm:text-base text-slate-700 leading-relaxed">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">Privacy Policy</h1>
            <p className="text-xs sm:text-sm text-slate-600 mt-2">Last updated: December 23, 2026</p>
          </div>

          <p>This policy covers the public TrueProceeds calculators and guides. They are available without registration. The site also hosts separate payment sandbox demonstrations intended for technical testing, not public calculator use.</p>
          <p>Public feedback links open GitHub. Issues are visible to others and subject to GitHub’s privacy policy. Do not post personal or financial information.</p>
          <h2 className="text-xl font-semibold text-slate-900">Calculator inputs</h2>
          <p>Numeric inputs and calculated results are processed in your browser. The public calculators do not intentionally send those values to our servers or Google Analytics. Do not enter personal or payment credentials into the public tools.</p>
          <h2 className="text-xl font-semibold text-slate-900">Hosting and analytics</h2>
          <p>Our hosting provider may process request information such as IP address, browser information, referring URL and time for operation, security and diagnostics. With your permission, the public site loads Google Analytics to measure visits and interactions. This includes calculator use, selected platforms, target markets, payment provider comparisons, types of fees edited and clicks from guides to calculators. Google may process device, browser and usage information and use cookies. See <a className="underline text-teal-800" href="https://policies.google.com/technologies/partner-sites">how Google uses information from partner sites</a>.</p>
          <h2 className="text-xl font-semibold text-slate-900">Cookies and preferences</h2>
          <p>We store your analytics choice locally in your browser. You can change it at any time using Analytics preferences below any public page. Declining disables future analytics collection; it does not itself delete previously collected data or existing browser cookies. You can also clear site data using your browser settings.</p>
          <h2 className="text-xl font-semibold text-slate-900">Advertising</h2>
          <p>The public site includes an AdSense ownership verification tag and ads.txt file. Advertising scripts are not enabled in this version. If ads are introduced, this notice and applicable consent controls will be updated before ad serving is enabled.</p>
          <h2 className="text-xl font-semibold text-slate-900">Payment sandbox demonstrations</h2>
          <p>Separate payment testing pages communicate with our testing endpoints and the selected payment provider. Payment and credential handling depends on that testing flow. Use sandbox credentials and test data only; never submit live card data or production secrets. Public analytics and advertising are not loaded on those pages.</p>
          <h2 className="text-xl font-semibold text-slate-900">Updates</h2>
          <p>We update this notice when the service or its data handling changes. The date above identifies the current version.</p>
        </article>
      </main>


    </div>
  );
}
