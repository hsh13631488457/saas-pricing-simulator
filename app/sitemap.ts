import type { MetadataRoute } from "next";

const BASE_URL = "https://trueproceeds.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/tools/payment-fee-calculator",
    "/tools/app-ad-revenue-calculator",
    "/blog",
    "/blog/payment-gateway-chargeback-costs",
    "/blog/apple-small-business-program-guide",
    "/blog/google-play-brazil-wht-deep-dive",
    "/blog/stripe-vs-paypal-saas-independent",
    "/blog/stripe-paypal-integration-guide",
    "/about", "/contact", "/methodology",
    "/privacy",
    "/terms",
    "/disclaimer",
  ];
  return paths.map(path => ({ url: path === "/" ? BASE_URL : BASE_URL + path }));
}
