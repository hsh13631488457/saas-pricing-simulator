"use client";

import { useEffect, useState } from "react";
import { GoogleAnalytics } from "@next/third-parties/google";
import { articleClick, setTrackingConsent } from "./usage";
import Link from "next/link";

const KEY = "trueproceeds-analytics-choice";
const GA_ID = "G-ZF08SH29GM";

export default function AnalyticsPreferences() {
  const [choice, setChoice] = useState<"allow" | "decline" | null>(null);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(KEY);
      if (saved === "allow" || saved === "decline") setChoice(saved);
    } catch { /* Analytics remains off without consent. */ }
    setReady(true);
  }, []);

  useEffect(() => {
    if (choice !== "allow") return;
    setTrackingConsent(true);
    document.addEventListener("click", articleClick, true);
    return () => {
      setTrackingConsent(false);
      document.removeEventListener("click", articleClick, true);
    };
  }, [choice]);

  function choose(next: "allow" | "decline") {
    try { localStorage.setItem(KEY, next); } catch { /* Preference is session-only. */ }
    if (choice === "allow" && next === "decline") {
      setTrackingConsent(false);
      Object.assign(window, { [`ga-disable-${GA_ID}`]: true });
      setChoice(next);
      setOpen(false);
      return;
    }
    if (next === "allow") Object.assign(window, { [`ga-disable-${GA_ID}`]: false });
    setChoice(next);
    setOpen(false);
  }

  if (!ready) return null;
  return (
    <div className="bg-slate-900 border-t border-zinc-800 text-zinc-400 text-xs px-4 py-4">
      {choice === "allow" && <GoogleAnalytics gaId={GA_ID} />}
      <div className="max-w-4xl mx-auto">
        {choice === null || open ? (
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xl leading-relaxed">Optional analytics help us understand which tools are useful. Calculators work without analytics. <Link href="/privacy" className="underline text-teal-300">Privacy policy</Link>.</p>
            <div className="flex gap-2 flex-wrap">
              <button onClick={() => choose("decline")} className="border border-zinc-600 rounded-lg px-3 py-2 text-zinc-200">Decline</button>
              <button onClick={() => choose("allow")} className="bg-teal-400 text-slate-900 font-semibold rounded-lg px-3 py-2">Allow analytics</button>
            </div>
          </div>
        ) : <button className="underline hover:text-zinc-100" onClick={() => setOpen(true)}>Analytics preferences</button>}
      </div>
    </div>
  );
}
