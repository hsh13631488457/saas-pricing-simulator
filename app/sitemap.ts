import { POSTS } from "./(public)/guides";
import type { MetadataRoute } from "next";

const BASE_URL = "https://trueproceeds.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/tools/payment-fee-calculator",
    "/tools/app-ad-revenue-calculator",
    "/blog",
    ...POSTS.map(post => "/blog/" + post.slug),
    "/about", "/contact", "/methodology",
    "/privacy",
    "/terms",
    "/disclaimer",
  ];
  return paths.map(path => ({ url: path === "/" ? BASE_URL : BASE_URL + path }));
}
