import Link from "next/link";

export const metadata = {
  alternates: { canonical: "/terms" },
  title: "Terms of Service — TrueProceeds",
  description: "Terms of service for TrueProceeds.",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-transparent text-slate-900 flex flex-col">
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <Link href="/" className="text-sm text-teal-800 hover:text-teal-800 transition-colors">← Back to Simulator</Link>

        <article className="mt-6 space-y-5 sm:space-y-6 text-sm sm:text-base text-slate-700 leading-relaxed">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">Terms of Service</h1>
            <p className="text-xs sm:text-sm text-slate-600 mt-2">Last updated: December 23, 2026</p>
          </div>

          <p>
            These Terms of Service (&ldquo;Terms&rdquo;) govern your access to and use of TrueProceeds (&ldquo;the Service&rdquo;). By using the Service, you agree to be bound by these Terms. If you do not agree, please do not use the Service.
          </p>

          <h2 className="text-lg sm:text-xl font-semibold text-slate-900 pt-4">1. Purpose of the Service</h2>
          <p>
            The Service is a collection of free browser-based tools and guides for estimating app proceeds, payment processing fees and advertising revenue. It is intended solely as an informational and planning aid for software developers, indie publishers, and business operators evaluating platform economics.
          </p>

          <h2 className="text-lg sm:text-xl font-semibold text-slate-900 pt-4">2. No Professional Advice</h2>
          <p>
            The Service does not provide tax advice, legal advice, accounting advice, or financial advice of any kind. Consumption tax rates, withholding tax rules, and platform commission schedules change frequently and vary by jurisdiction, entity structure, and business circumstances. You must consult a qualified tax professional, accountant, or attorney licensed in the relevant jurisdiction before making any decisions based on the calculator&apos;s output.
          </p>

          <h2 className="text-lg sm:text-xl font-semibold text-slate-900 pt-4">3. Accuracy of Data</h2>
          <p>
            We strive to keep the tax rates and platform commission data accurate, but we make no representations or warranties regarding accuracy, completeness, or timeliness. The Service&apos;s calculations are illustrative estimates based on published rates as of the &ldquo;Last updated&rdquo; date. Actual withheld amounts, remitted taxes, and net payouts may differ materially due to bilateral tax treaties, promotional rate changes, currency conversion, platform-specific rounding, and other factors outside the scope of the calculator.
          </p>

          <h2 className="text-lg sm:text-xl font-semibold text-slate-900 pt-4">4. Permitted Use</h2>
          <p>
            You may use the Service for personal, commercial, or educational purposes free of charge. You may reference the calculator&apos;s output in your own planning documents or share links to the Service. You may not: (a) attempt to reverse engineer or scrape the underlying data at scale for competing commercial redistribution; (b) misrepresent the Service&apos;s output as official guidance from Apple, Google, Stripe, PayPal, or any tax authority; (c) use the Service in any way that violates applicable law.
          </p>

          <h2 className="text-lg sm:text-xl font-semibold text-slate-900 pt-4">5. Intellectual Property</h2>
          <p>
            The Service&apos;s interface design, source code, and editorial content (including the guides and calculation methods) are the property of the site operator. Trademarks referenced in the interface — including &ldquo;App Store&rdquo;, &ldquo;Google Play&rdquo;, &ldquo;Stripe&rdquo;, and &ldquo;PayPal&rdquo; — remain the property of their respective owners. Reference to these platforms is nominative and does not imply endorsement or affiliation.
          </p>

          <h2 className="text-lg sm:text-xl font-semibold text-slate-900 pt-4">6. Limitation of Liability</h2>
          <p>
            To the maximum extent permitted by law, the Service is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo; without warranties of any kind, express or implied. In no event shall the site operator be liable for any direct, indirect, incidental, consequential, or punitive damages arising from your use of, or reliance on, the Service — including but not limited to lost revenue, tax underpayment penalties, or business decisions made in reliance on calculator output.
          </p>

          <h2 className="text-lg sm:text-xl font-semibold text-slate-900 pt-4">7. Modifications to the Service</h2>
          <p>
            We reserve the right to modify, suspend, or discontinue any part of the Service at any time without notice. Tax rates, supported countries, supported platforms, and calculation methodology may be updated to reflect regulatory changes or improved accuracy.
          </p>

          <h2 className="text-lg sm:text-xl font-semibold text-slate-900 pt-4">8. Changes to These Terms</h2>
          <p>
            We may revise these Terms from time to time. Continued use of the Service after changes are posted constitutes acceptance of the revised Terms. Material changes will be highlighted on the home page for a reasonable notice period.
          </p>

          <h2 className="text-lg sm:text-xl font-semibold text-slate-900 pt-4">9. Governing Law</h2>
          <p>
            These Terms are governed by the laws of the jurisdiction in which the site operator resides, without regard to conflict of law principles. Any disputes shall be resolved in the competent courts of that jurisdiction.
          </p>
        </article>
      </main>


    </div>
  );
}
