import Link from "next/link";
import ToolLinks from "../tool-links";

export const metadata = {
  alternates: { canonical: "/blog" },
  title: "Guides | TrueProceeds",
  description: "In-depth guides on app store commissions, withholding tax, and payment platform economics for indie developers.",
};

const POSTS = [
  {
    slug: "payment-gateway-chargeback-costs",
    title: "Payment Gateway Fees, Chargebacks and the True Cost of Failed Payments",
    excerpt: "Understand per-attempt gateway costs, risk blocks, disputed principal and fees — and compare how changes in acceptance and chargebacks affect retained proceeds.",
    date: "December 23, 2026",
    readTime: "6 min read",
  },
  {
    slug: "apple-small-business-program-guide",
    title: "Apple App Store 30% vs 15%: Small Business Program Guide",
    excerpt: "How the proceeds threshold works, how to compare commission scenarios, and how to build a forecast from financial reports.",
    date: "December 23, 2026",
    readTime: "3 min read",
  },
  {
    slug: "google-play-brazil-wht-deep-dive",
    title: "Google Play Brazil withholding tax: when do 25% and 35% apply?",
    excerpt: "Check the payout currency and seller jurisdiction before estimating Brazilian withholding. A $100 example shows why the base matters.",
    date: "Dec 23, 2026",
    readTime: "2 min read",
  },
  {
    slug: "stripe-vs-paypal-saas-independent",
    title: "Stripe vs PayPal fees for SaaS: what changes with order size?",
    excerpt: "Compare US domestic card and wallet quotes at the same volume, then work out how many additional payments would cover a higher fee.",
    date: "Dec 23, 2026",
    readTime: "2 min read",
  },
  {
    slug: "stripe-paypal-integration-guide",
    title: "Stripe and PayPal in Next.js: verify payment before fulfillment",
    excerpt: "A one-time checkout walkthrough for a $20 order, including retries, duplicate notifications and a browser that closes after payment.",
    date: "Dec 23, 2026",
    readTime: "2 min read",
  },
];

export default function BlogIndexPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col">
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <Link href="/" className="text-sm text-teal-400 hover:text-teal-300 transition-colors">← Back to Simulator</Link>

        <div className="mt-6 mb-8 sm:mb-10">
          <h1 className="text-3xl sm:text-4xl font-bold text-zinc-100">Guides</h1>
          <p className="mt-3 text-sm sm:text-base text-zinc-400">
            Deep-dive guides on platform economics, cross-border taxation, and payment infrastructure for independent software developers and SaaS founders.
          </p>
        </div>

        <div className="space-y-4">
          {POSTS.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="block bg-zinc-800/70 border border-zinc-700/50 rounded-xl p-4 sm:p-6 hover:border-teal-500/50 hover:bg-zinc-800/90 transition-all group"
            >
              <div className="flex items-center gap-2 sm:gap-3 text-[11px] sm:text-xs text-zinc-500 mb-2 flex-wrap">
                <span>{post.date}</span>
                <span>·</span>
                <span>{post.readTime}</span>
              </div>
              <h2 className="text-lg sm:text-xl font-semibold text-zinc-100 group-hover:text-teal-300 transition-colors leading-snug">
                {post.title}
              </h2>
              <p className="mt-2 text-zinc-400 text-sm leading-relaxed">{post.excerpt}</p>
              <div className="mt-3 text-sm text-teal-400 group-hover:text-teal-300 transition-colors">Read article →</div>
            </Link>
          ))}
        </div>
        <div className="mt-10"><ToolLinks /></div>
      </main>


    </div>
  );
}
