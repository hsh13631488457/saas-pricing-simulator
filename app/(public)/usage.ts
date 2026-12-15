"use client";

import { sendGAEvent } from "@next/third-parties/google";
import { useEffect, useRef } from "react";
import type { PresetId } from "./tools/payment-fee-calculator/presets";

type Tool = "app_proceeds" | "payment_fee" | "ad_revenue";
type Interaction =
  | ["platform_change", { selected_platform: string }]
  | ["market_change", { market_code: string; market_action: "add" | "remove" | "all" | "clear" }]
  | ["provider_change", { provider_id: PresetId }]
  | ["fee_customize", { fee_type: "rate" | "fixed" | "monthly" }];

let allowed = false;
let generation = 0;
export function setTrackingConsent(next: boolean) {
  if (allowed !== next) generation++;
  allowed = next;
}

function emit(name: string, calculator_type: Tool, fields: Record<string, string> = {}) {
  if (allowed) sendGAEvent("event", name, { calculator_type, ...fields });
}

export function articleClick(event: MouseEvent) {
  const link = event.target instanceof Element ? event.target.closest("article a") : null;
  if (!(link instanceof HTMLAnchorElement) || link.origin !== location.origin) return;
  const article_slug = location.pathname.match(/^\/blog\/([a-z0-9-]+)\/?$/)?.[1];
  const tool = new Map<string, Tool>([
    ["/", "app_proceeds"], ["/tools/payment-fee-calculator", "payment_fee"],
    ["/tools/app-ad-revenue-calculator", "ad_revenue"],
  ]).get(link.pathname);
  if (article_slug && tool) emit("article_to_calculator", tool, { article_slug });
}

// Only compare the local input snapshot. Never include it in event payloads.
export function useUsage(tool: Tool, inputs: unknown[], valid: boolean, pair?: string) {
  const snapshot = JSON.stringify(inputs);
  const previous = useRef(snapshot);
  const started = useRef(false);
  const customized = useRef(new Set<string>());
  useEffect(() => {
    if (previous.current === snapshot) return;
    previous.current = snapshot;
    if (!allowed) return;
    if (!started.current) {
      started.current = true;
      emit("calculator_start", tool);
    }
    if (!valid) return;
    const consent = generation;
    const timer = setTimeout(() => {
      if (!allowed || generation !== consent) return;
      emit("calculator_result", tool);
      if (pair) emit("provider_compare", tool, { provider_pair: pair });
    }, 1000);
    return () => clearTimeout(timer);
  }, [snapshot, valid, pair, tool]);

  return (...[name, fields]: Interaction) => {
    if (!allowed) return;
    if (name === "fee_customize") {
      if (customized.current.has(fields.fee_type)) return;
      customized.current.add(fields.fee_type);
    }
    emit(name, tool, fields);
  };
}
