import "./public.css";
import Link from "next/link";
import type { Metadata, Viewport } from "next";
import AnalyticsPreferences from "./analytics-preferences";
import SiteHeader from "./site-header";
import "../globals.css";

export const metadata: Metadata = {
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48 64x64" },
      { url: "/favicon.svg", type: "image/svg+xml", sizes: "any" },
    ],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
  },
  metadataBase: new URL("https://trueproceeds.com"),
  title: "TrueProceeds — App Revenue & Payment Fee Calculators",
  description: "Estimate app store proceeds, compare payment processing fees, and forecast in-app advertising revenue with free, transparent calculators.",
  openGraph: { siteName: "TrueProceeds", type: "website" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#f4f8f8",
};

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta name="google-adsense-account" content="ca-pub-5204624113781742" />
      </head>
      <body className="tp antialiased">
        <SiteHeader />
        {children}
        <footer className="border-t border-slate-200 px-5 py-8 text-sm text-slate-600">
          <div className="max-w-7xl mx-auto flex flex-wrap justify-between gap-5">
            <div><b className="text-slate-800">© 2026 TrueProceeds</b><p className="mt-1 text-xs">Planning estimates only. No tax, legal or financial advice.</p></div>
            <nav aria-label="Footer" className="flex items-center flex-wrap gap-4">
              {Object.entries({"/":"Calculators","/blog":"Guides","/methodology":"Methodology","/about":"About","/contact":"Contact","/privacy":"Privacy","/terms":"Terms","/disclaimer":"Disclaimer"}).map(([href,label])=><Link className="hover:text-teal-800" key={href} href={href}>{label}</Link>)}
            </nav>
          </div>
        </footer>
        <AnalyticsPreferences />
      </body>
    </html>
  );
}
