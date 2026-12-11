import type { Metadata, Viewport } from "next";
import AnalyticsPreferences from "./analytics-preferences";
import SiteHeader from "./site-header";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://trueproceeds.com"),
  title: "TrueProceeds — App Revenue & Payment Fee Calculators",
  description: "Estimate app store proceeds, compare payment processing fees, and forecast in-app advertising revenue with free, transparent calculators.",
  openGraph: { siteName: "TrueProceeds", type: "website" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0f172a",
};

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta name="google-adsense-account" content="ca-pub-5204624113781742" />
      </head>
      <body className="antialiased bg-slate-900">
        <SiteHeader />
        {children}
        <AnalyticsPreferences />
      </body>
    </html>
  );
}
