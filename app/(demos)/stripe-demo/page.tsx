"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { TestCards, STRIPE_CARDS } from "../components/TestCards";

/* ────────── Stripe.js 类型占位 ────────── */
declare global {
  interface Window {
    Stripe?: (pk: string) => any;
  }
}

const STORAGE_KEY = "stripe-demo-v1";
const SKIP_PERSIST = new Set(["secretKey", "tsAppSecret"]);

const CURRENCIES = ["usd", "hkd", "cny", "sgd", "aud", "gbp", "eur", "jpy", "nzd", "cad"];

type LogLevel = "info" | "warn" | "error" | "success";
interface LogRow { id: number; time: string; level: LogLevel; msg: string; data?: unknown; }

interface FormState {
  publishableKey: string;
  secretKey: string;
  amount: string;
  currency: string;
  productName: string;
  quantity: string;
  mode: "payment" | "subscription";
  interval: "day" | "week" | "month" | "year";
  intervalCount: string;
  customerEmail: string;
  locale: string;
  returnUrl: string;
  redirectIfRequired: boolean;
  /* 组件与支付方式 */
  showExpressCheckout: boolean;
  showPaymentElement: boolean;
  pmCard: boolean;
  pmLink: boolean;
  pmPaypal: boolean;
  /* 订单来源 */
  source: "stripe" | "tianshu";
  tsAppKey: string;
  tsAppSecret: string;
  tsDeviceId: string;
  tsCommodityId: string;
  tsPayScene: string;
}

const DEFAULTS: FormState = {
  publishableKey: "",
  secretKey: "",
  amount: "1000",
  currency: "usd",
  productName: "Demo product",
  quantity: "1",
  mode: "payment",
  interval: "month",
  intervalCount: "1",
  customerEmail: "",
  locale: "",
  returnUrl: "",
  redirectIfRequired: true,
  showExpressCheckout: true,
  showPaymentElement: true,
  pmCard: true,
  pmLink: false,
  pmPaypal: false,
  source: "stripe",
  tsAppKey: "",
  tsAppSecret: "",
  tsDeviceId: "",
  tsCommodityId: "",
  tsPayScene: "website",
};

export default function StripeDemoPage() {
  const [f, setF] = useState<FormState>(DEFAULTS);
  const [logs, setLogs] = useState<LogRow[]>([]);
  const [restored, setRestored] = useState(false);
  const [browserInfo, setBrowserInfo] = useState(false);
  const [busy, setBusy] = useState<string | null>(null);
  const [sdkReady, setSdkReady] = useState<"loading" | "ok" | "err">("loading");
  const [mounted, setMounted] = useState(false);
  const [canConfirm, setCanConfirm] = useState(false);
  const [totalLabel, setTotalLabel] = useState<string>("");
  const [sessionId, setSessionId] = useState<string>("");
  const [clientSecret, setClientSecret] = useState<string>("");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const logIdRef = useRef(1);
  const stripeRef = useRef<any>(null);
  const checkoutRef = useRef<any>(null);
  const paymentElRef = useRef<any>(null);
  const expressElRef = useRef<any>(null);
  const actionsRef = useRef<any>(null);
  const elementsRef = useRef<any>(null);
  // "checkout" = Checkout Sessions SDK（cs_...）；"intent" = stripe.elements() + confirmPayment/Setup
  const flowRef = useRef<"checkout" | "intent" | null>(null);
  // intent 模式下记录是 payment 还是 setup，决定 confirm 走哪条
  const intentKindRef = useRef<"payment" | "setup" | null>(null);

  /** 按前缀判定密钥类型 */
  const detectSecretKind = (s: string): "checkout" | "payment" | "setup" | "unknown" => {
    const v = s.trim();
    if (v.startsWith("cs_")) return "checkout";
    if (v.startsWith("pi_")) return "payment";
    if (v.startsWith("seti_")) return "setup";
    return "unknown";
  };

  const set = <K extends keyof FormState>(k: K, v: FormState[K]) =>
    setF((prev) => ({ ...prev, [k]: v }));

  const pushLog = (level: LogLevel, msg: string, data?: unknown) =>
    setLogs((prev) => [
      ...prev,
      { id: logIdRef.current++, time: new Date().toLocaleTimeString(), level, msg, data },
    ]);

  /* ── 本地存储 ── */
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw);
        setF((prev) => {
          const merged: FormState = { ...prev };
          Object.keys(saved).forEach((k) => {
            if (SKIP_PERSIST.has(k) || !(k in merged)) return;
            (merged as any)[k] = saved[k];
          });
          return merged;
        });
      }
    } catch {}
    setBrowserInfo(true);
    setRestored(true);
  }, []);

  useEffect(() => {
    if (!restored) return;
    const toSave: Record<string, unknown> = {};
    (Object.keys(f) as (keyof FormState)[]).forEach((k) => {
      if (SKIP_PERSIST.has(k as string)) return;
      toSave[k as string] = f[k];
    });
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave)); } catch {}
  }, [f, restored]);

  /* ── Stripe.js 就绪检测 ── */
  useEffect(() => {
    if (window.Stripe) { setSdkReady("ok"); return; }
    const t = setInterval(() => {
      if (window.Stripe) { setSdkReady("ok"); clearInterval(t); }
    }, 400);
    const timeout = setTimeout(() => {
      if (!window.Stripe) setSdkReady("err");
      clearInterval(t);
    }, 15000);
    return () => { clearInterval(t); clearTimeout(timeout); };
  }, []);

  useEffect(() => () => { try { paymentElRef.current?.destroy?.(); } catch {} }, []);

  const callApi = async (path: string, body: any) => {
    const res = await fetch(path, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const text = await res.text();
    let data: any = null;
    try { data = text ? JSON.parse(text) : null; } catch { data = { raw: text }; }
    return { ok: res.ok, status: res.status, data };
  };

  const effectiveReturnUrl = useMemo(() => {
    if (f.returnUrl.trim()) return f.returnUrl.trim();
    if (!browserInfo) return "";
    return `${window.location.origin}/stripe-demo/complete?session_id={CHECKOUT_SESSION_ID}`;
  }, [f.returnUrl, browserInfo]);

  /** 挂载后才渲染依赖 location 的内容，避免 SSR / 客户端不一致 */
  const displayReturnUrl = browserInfo
    ? (effectiveReturnUrl || "—")
    : "…";

  /* ── 支付方式列表 ── */
  const paymentMethodTypes = useMemo(() => {
    const list: string[] = [];
    if (f.pmCard) list.push("card");
    if (f.pmLink) list.push("link");
    if (f.pmPaypal) list.push("paypal");
    return list;
  }, [f.pmCard, f.pmLink, f.pmPaypal]);

  /* ── 天枢下单（Stripe）── */
  const tianshuCreateStripeOrder = async () => {
    if (!f.tsAppKey.trim() || !f.tsAppSecret.trim()) return pushLog("error", "天枢 App Key / App Secret 必填");
    if (!f.tsDeviceId.trim()) return pushLog("error", "设备 ID 必填");
    if (!f.tsCommodityId.trim()) return pushLog("error", "商品 ID (commodityId) 必填");

    setBusy("ts-order");
    pushLog("info", "POST /api/tianshu/create-stripe-order …");
    const r = await callApi("/api/tianshu/create-stripe-order", {
      appKey: f.tsAppKey.trim(),
      appSecret: f.tsAppSecret.trim(),
      deviceId: f.tsDeviceId.trim(),
      commodityId: f.tsCommodityId.trim(),
      payScene: f.tsPayScene,
    });
    setBusy(null);

    if (!r.ok) {
      const msg = r.data?.msg ?? r.data?.error ?? "未知错误";
      return pushLog("error",
        `天枢下单失败 · HTTP ${r.status} · code=${r.data?.code ?? "?"} · ${msg}`,
        r.data);
    }
    if (r.data?.code !== 0) {
      return pushLog("error",
        `天枢返回异常 · code=${r.data?.code ?? "?"} · ${r.data?.msg ?? "无 msg"}`,
        r.data);
    }

    // 天枢响应结构：{ code, msg, data: { clientSecret, publishableKey, ... } }
    const d = r.data?.data ?? {};
    // clientSecret 与 setupClientSecret 二者取有值的那个
    const cs = d.clientSecret || d.setupClientSecret || "";

    if (!cs) {
      return pushLog("error",
        "天枢返回里没有 clientSecret / setupClientSecret，无法挂载",
        r.data);
    }

    setClientSecret(cs);
    if (d.publishableKey) set("publishableKey", d.publishableKey);
    if (d.currency) set("currency", String(d.currency).toLowerCase());
    if (d.orderAmount != null) set("amount", String(Math.round(Number(d.orderAmount) * 100)));
    if (d.commodityName) set("productName", d.commodityName);
    if (d.invoiceId) setSessionId(d.invoiceId);

    pushLog("success",
      `天枢下单成功 · subscription=${d.subscriptionId ?? "?"} · status=${d.status ?? "?"} · 已回填 clientSecret / publishableKey`,
      r.data);
    pushLog("info", "本次下单请求参数", r.data?._debug?.requestSent);
  };

  /* ── 创建 Checkout Session ── */
  const createSession = async () => {
    if (!f.secretKey.trim()) return pushLog("error", "Secret Key 必填（服务端使用，不会暴露给前端）");
    if (!f.publishableKey.trim()) return pushLog("error", "Publishable Key 必填（客户端初始化 Stripe.js 用）");
    if (!effectiveReturnUrl) return pushLog("error", "returnUrl 无法确定");

    setBusy("session");
    pushLog("info", "POST /api/stripe/create-session …");
    const r = await callApi("/api/stripe/create-session", {
      secretKey: f.secretKey.trim(),
      amount: Number(f.amount) || 1000,
      currency: (f.currency || "usd").toLowerCase(),
      productName: f.productName.trim() || "Demo product",
      quantity: Number(f.quantity) || 1,
      mode: f.mode,
      interval: f.interval,
      intervalCount: Number(f.intervalCount) || 1,
      customerEmail: f.customerEmail.trim() || undefined,
      locale: f.locale.trim() || undefined,
      returnUrl: effectiveReturnUrl,
      paymentMethodTypes: paymentMethodTypes.length ? paymentMethodTypes : undefined,
    });
    setBusy(null);
    if (!r.ok) return pushLog("error", `创建 Session 失败 (${r.status})`, r.data);

    setSessionId(r.data?.id ?? "");
    setClientSecret(r.data?.clientSecret ?? "");
    // 存一份到 sessionStorage，供 /stripe-demo/complete 自动查询状态；
    // 仅当前标签页有效，关闭即清除，且不进 localStorage。
    try { sessionStorage.setItem(STORAGE_KEY + ":secret", f.secretKey.trim()); } catch {}
    pushLog("success", `Checkout Session 已创建 · ${r.data?.id ?? "?"}`, {
      id: r.data?.id,
      mode: r.data?.mode,
      amount: r.data?.amount,
      currency: r.data?.currency,
    });
    return r.data;
  };

  /* ── 挂载 Payment Element ── */
  const mountElements = async () => {
    if (!window.Stripe) return pushLog("error", "Stripe.js 尚未加载完成");
    if (!f.publishableKey.trim()) return pushLog("error", "Publishable Key 必填（天枢模式下单时会自动回填）");
    // 天枢模式用后端返回的 clientSecret，不需要 Secret Key
    if (f.source === "stripe" && !f.secretKey.trim()) {
      return pushLog("error", "Secret Key 必填（服务端使用，不会暴露给前端）");
    }
    if (f.source === "tianshu" && !clientSecret) {
      return pushLog("error", "请先点「天枢下单」拿到 clientSecret");
    }

    try {
      setBusy("mount");
      // 每次挂载都清掉旧实例，确保用当前的 clientSecret / publishableKey
      try { paymentElRef.current?.destroy(); } catch {}
      try { expressElRef.current?.destroy?.(); } catch {}
      try { expressElRef.current?.unmount?.(); } catch {}
      paymentElRef.current = null;
      expressElRef.current = null;
      actionsRef.current = null;
      checkoutRef.current = null;
      elementsRef.current = null;
      flowRef.current = null;
      intentKindRef.current = null;

      // 1) 取得 client_secret
      //    - 天枢模式：必须已经通过「天枢下单」拿到，不再自行建单
      //    - 直连模式：已有则复用，否则现场创建
      if (f.source === "tianshu") {
        if (!clientSecret) {
          pushLog("error", "天枢模式请先点「天枢下单」拿到 clientSecret");
          setBusy(null);
          return;
        }
        pushLog("info", "使用天枢返回的 clientSecret");
      } else if (!clientSecret) {
        const created = await createSession();
        if (!created?.clientSecret) { setBusy(null); return; }
      } else {
        pushLog("info", `复用已有 clientSecret · session=${sessionId || "?"}`);
      }

      const secretForInit = f.source === "tianshu"
        ? clientSecret
        : (clientSecret || checkoutRef.current?.clientSecret);

      // 2) 初始化 Stripe.js
      const pk = f.publishableKey.trim();
      if (!pk) {
        pushLog("error", "Publishable Key 必填（天枢模式下单时会自动回填）");
        setBusy(null);
        return;
      }
      stripeRef.current = window.Stripe(pk);
      pushLog("info", `Stripe(publishableKey) 已初始化 · ${pk.slice(0, 12)}…`);

      // 3) 按密钥前缀分流
      //    cs_...   → Checkout Sessions SDK（一次性+已有订阅会话）
      //    pi_...   → stripe.elements() + Payment Element → confirmPayment
      //    seti_... → stripe.elements() + Payment Element → confirmSetup（订阅建卡）
      const kind = detectSecretKind(secretForInit);
      pushLog("info", `检测到 clientSecret 类型 = ${kind} · 前缀 ${secretForInit.slice(0, 5)}…`);

      if (kind === "unknown") {
        pushLog("error", `无法识别的 clientSecret 前缀：${secretForInit.slice(0, 8)}… · 需 cs_ / pi_ / seti_ 之一`);
        setBusy(null);
        return;
      }

      if (kind === "checkout") {
        /* ── Checkout Sessions 分支 ── */
        flowRef.current = "checkout";
        intentKindRef.current = null;

        pushLog("info", "stripe.initCheckoutElementsSdk({ clientSecret })");
        checkoutRef.current = stripeRef.current.initCheckoutElementsSdk({ clientSecret: secretForInit });

        checkoutRef.current.on("change", (session: any) => {
          const label = session?.total?.total?.amount ?? "";
          setTotalLabel(label);
          setCanConfirm(!!session?.canConfirm);
          pushLog("info", `event: change — total=${label || "?"} canConfirm=${!!session?.canConfirm}`);
        });

        const loaded = await checkoutRef.current.loadActions();
        if (loaded?.type === "error") {
          pushLog("error", "loadActions 失败", loaded.error);
          setBusy(null);
          return;
        }
        actionsRef.current = loaded.actions ?? loaded;
        pushLog("info", "checkout.loadActions() 完成");

        if (f.showExpressCheckout) {
          pushLog("info", "checkout.createExpressCheckoutElement() + mount()");
          const ece = checkoutRef.current.createExpressCheckoutElement({
            buttonType: { applePay: "check-out", googlePay: "checkout", paypal: "buynow" },
            buttonHeight: 48,
          });

          ece.on("availablepaymentmethodschange", (ev: any) => {
            const pm = ev?.paymentMethods;
            const names = pm ? Object.keys(pm).filter((k) => pm[k]) : [];
            pushLog("info", `event: availablepaymentmethodschange — ${
              names.length ? names.join(", ") : "当前环境没有可用的一键支付按钮"
            }`);
          });

          ece.on("confirm", async (ev: any) => {
            pushLog("info", "event: expressCheckout confirm — 调用 actions.confirm()");
            try {
              const res = await actionsRef.current.confirm({ expressCheckoutConfirmEvent: ev });
              if (res?.type === "error") {
                pushLog("error", `Express Checkout 支付失败 — ${res.error?.message ?? "unknown"}`, res.error);
                ev?.paymentFailed?.({ reason: "fail" });
              } else {
                pushLog("success", "Express Checkout confirm 完成", res);
              }
            } catch (e: any) {
              pushLog("error", "Express Checkout confirm 异常：" + (e?.message || String(e)));
              ev?.paymentFailed?.({ reason: "fail" });
            }
          });

          ece.mount("#stripe-express-checkout");
          expressElRef.current = ece;
          pushLog("info", "Express Checkout Element 已挂载");
        }

        if (f.showPaymentElement) {
          pushLog("info", "checkout.createPaymentElement() + mount()");
          const pe = checkoutRef.current.createPaymentElement();
          pe.mount("#stripe-payment-element");
          paymentElRef.current = pe;
        }
      } else {
        /* ── Intent（PaymentIntent / SetupIntent）分支 ──
         *   天枢订阅商品走这里 —— seti_ 开头。
         *   Checkout Sessions SDK 不认 pi_/seti_，必须用 stripe.elements()。
         */
        flowRef.current = "intent";
        intentKindRef.current = kind === "setup" ? "setup" : "payment";

        pushLog("info", `stripe.elements({ clientSecret }) · 后续 confirm${kind === "setup" ? "Setup" : "Payment"}`);
        const elements = stripeRef.current.elements({ clientSecret: secretForInit });
        elementsRef.current = elements;

        // Express Checkout 需要 amount/currency，而 SetupIntent 没有金额；只在 PaymentIntent 下挂
        if (f.showExpressCheckout) {
          if (kind === "setup") {
            pushLog("info", "SetupIntent 没有金额，跳过 Express Checkout Element（Apple Pay 一键按钮需要金额）");
          } else {
            const ece = elements.create("expressCheckout", {
              buttonType: { applePay: "check-out", googlePay: "checkout", paypal: "buynow" },
              buttonHeight: 48,
            });

            ece.on("ready", (ev: any) => {
              const pm = ev?.availablePaymentMethods;
              const names = pm ? Object.keys(pm).filter((k: string) => pm[k]) : [];
              pushLog("info", `event: expressCheckout ready — ${names.length ? names.join(", ") : "无可用一键支付"}`);
            });

            ece.on("confirm", async () => {
              pushLog("info", "event: expressCheckout confirm — stripe.confirmPayment()");
              const res = await stripeRef.current.confirmPayment({
                elements,
                clientSecret: secretForInit,
                confirmParams: { return_url: `${window.location.origin}/stripe-demo/complete` },
                redirect: "if_required",
              });
              if (res?.error) {
                pushLog("error", `confirmPayment 失败 — ${res.error.message}`, res.error);
              } else {
                pushLog("success", "confirmPayment 完成", res);
              }
            });

            ece.mount("#stripe-express-checkout");
            expressElRef.current = ece;
            pushLog("info", "Express Checkout Element 已挂载（PaymentIntent 流）");
          }
        }

        if (f.showPaymentElement) {
          pushLog("info", "elements.create('payment') + mount()");
          const pe = elements.create("payment");
          pe.mount("#stripe-payment-element");
          paymentElRef.current = pe;
          setCanConfirm(true);
        }
      }

      setMounted(true);
      pushLog("success", `组件已挂载（flow=${flowRef.current}${intentKindRef.current ? `, intent=${intentKindRef.current}` : ""}）`);
    } catch (e: any) {
      pushLog("error", "挂载失败：" + (e?.message || String(e)));
    } finally {
      setBusy(null);
    }
  };

  /* ── 提交支付 ── */
  const confirmPayment = async () => {
    const flow = flowRef.current;
    if (!flow) return pushLog("error", "请先挂载 Payment Element");

    try {
      setBusy("confirm");

      /* ── Checkout Sessions（cs_）流：actions.confirm() ── */
      if (flow === "checkout") {
        const actions = actionsRef.current;
        if (!actions) return pushLog("error", "actions 未就绪");

        const opts: any = {};
        if (f.redirectIfRequired) opts.redirect = "if_required";
        pushLog("info", `actions.confirm(${JSON.stringify(opts)}) …`);

        const timeout = new Promise((_, reject) =>
          setTimeout(() => reject(new Error("confirm() 超过 60 秒未返回")), 60000)
        );
        const result: any = await Promise.race([actions.confirm(opts), timeout]);

        if (result?.type === "error") {
          pushLog("error", `支付失败 — ${result.error?.message ?? "unknown"}`, result.error);
        } else {
          pushLog("success", "confirm 返回成功（无即时错误）", result);
          if (sessionId) {
            const st = await callApi("/api/stripe/session-status", {
              secretKey: f.secretKey.trim(),
              sessionId,
            });
            if (st.ok) pushLog("info", `Session 状态：${st.data?.status} / payment_status=${st.data?.paymentStatus}`, st.data);
          }
        }
        return;
      }

      /* ── PaymentIntent / SetupIntent 流：stripe.confirmPayment / confirmSetup ── */
      const elements = elementsRef.current;
      const stripe = stripeRef.current;
      if (!elements || !stripe) return pushLog("error", "elements / stripe 未就绪");

      // Payment Element 要求先 submit() 把表单数据提交到 Stripe，再 confirm
      pushLog("info", "elements.submit() …");
      const sub = await elements.submit();
      if (sub?.error) {
        pushLog("error", `elements.submit() 失败 — ${sub.error.message}`, sub.error);
        return;
      }

      const confirmArgs: any = {
        elements,
        clientSecret,
        confirmParams: { return_url: `${window.location.origin}/stripe-demo/complete` },
      };
      if (f.redirectIfRequired) confirmArgs.redirect = "if_required";

      const isSetup = intentKindRef.current === "setup";
      pushLog("info", `stripe.${isSetup ? "confirmSetup" : "confirmPayment"}({ elements, clientSecret, … })`);

      const res: any = isSetup
        ? await stripe.confirmSetup(confirmArgs)
        : await stripe.confirmPayment(confirmArgs);

      if (res?.error) {
        pushLog("error", `${isSetup ? "confirmSetup" : "confirmPayment"} 失败 — ${res.error.message}`, res.error);
      } else {
        pushLog("success", `${isSetup ? "confirmSetup" : "confirmPayment"} 完成`, res);
      }
    } catch (e: any) {
      pushLog("error", "confirm 失败：" + (e?.message || String(e)));
    } finally {
      setBusy(null);
    }
  };

  const resetFlow = () => {
    try { paymentElRef.current?.destroy?.(); } catch {}
    try { expressElRef.current?.destroy?.(); } catch {}
    try { expressElRef.current?.unmount?.(); } catch {}
    paymentElRef.current = null;
    expressElRef.current = null;
    checkoutRef.current = null;
    actionsRef.current = null;
    elementsRef.current = null;
    flowRef.current = null;
    intentKindRef.current = null;
    setMounted(false);
    setCanConfirm(false);
    setTotalLabel("");
    setSessionId("");
    // clientSecret 与 sessionId 是一对，留着旧 secret 会让「重置后改金额再挂载」
    // 静默复用旧单，必须一起清掉才会重新建单
    setClientSecret("");
    pushLog("info", "已重置");
  };

  const copyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey((k) => (k === key ? null : k)), 1200);
    } catch (e: any) { pushLog("warn", "复制失败：" + e.message); }
  };

  const diag = useMemo(() => {
    if (!browserInfo) return null;
    return [
      { ok: true, label: "Stripe.js", detail: sdkReady === "ok" ? "已加载" : sdkReady === "err" ? "加载失败" : "加载中" },
      { ok: !!f.publishableKey.trim(), label: "Publishable Key", detail: f.publishableKey.trim() ? "已填写" : "未填写" },
      { ok: !!f.secretKey.trim(), label: "Secret Key", detail: f.secretKey.trim() ? "已填写（仅存内存）" : "未填写" },
      { ok: window.location.protocol === "https:", label: "HTTPS", detail: window.location.origin },
    ];
  }, [browserInfo, sdkReady, f.publishableKey, f.secretKey]);

  const fieldCls = "input";

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <h1 className="mt-1 text-base font-semibold tracking-tight sm:text-xl">
              Stripe Checkout Sessions + Payment Element · 测试台
            </h1>
          </div>
          <div className="flex shrink-0 items-center gap-3 text-xs">
            <span className={`rounded px-2 py-1 ${
              sdkReady === "ok" ? "bg-emerald-100 text-emerald-700"
              : sdkReady === "err" ? "bg-red-100 text-red-700"
              : "bg-slate-100 text-slate-700"
            }`}>
              {sdkReady === "ok" ? "Stripe.js 已就绪" : sdkReady === "err" ? "Stripe.js 加载失败" : "Stripe.js 加载中…"}
            </span>
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-7xl gap-6 px-4 py-6 lg:grid-cols-[minmax(0,1fr)_360px]">
        {/* 左：表单 */}
        <div className="min-w-0 space-y-4">
          <Card title="订单来源">
            <div className="flex flex-wrap gap-4 text-sm">
              <label className="inline-flex cursor-pointer items-center gap-2">
                <input type="radio" name="stripe-source"
                  checked={f.source === "stripe"}
                  onChange={() => set("source", "stripe")} />
                <span>直连 Stripe（用下面的 Secret Key 自己建 Session）</span>
              </label>
              <label className="inline-flex cursor-pointer items-center gap-2">
                <input type="radio" name="stripe-source"
                  checked={f.source === "tianshu"}
                  onChange={() => set("source", "tianshu")} />
                <span>天枢后端下单（store=5 Stripe，返回 clientSecret + publishableKey）</span>
              </label>
            </div>
            <p className="mt-2 text-xs text-slate-500">
              {f.source === "stripe"
                ? "当前：调 /api/stripe/create-session 建 Checkout Session。"
                : "当前：调 /api/tianshu/create-stripe-order（createStripeSubscription，store=5），密钥在下方填写，不会写进代码或本地存储。"}
            </p>
          </Card>

          {f.source === "tianshu" && (
          <Card title="天枢后端下单（测试环境 · Stripe）">
            <Row>
              <Field label="App Key">
                <input className="input font-mono" value={f.tsAppKey}
                  onChange={(e) => set("tsAppKey", e.target.value)}
                  placeholder="ef7o…" autoComplete="off" spellCheck={false} />
              </Field>
              <Field label="App Secret（不写入本地存储）">
                <input className="input font-mono" type="password" value={f.tsAppSecret}
                  onChange={(e) => set("tsAppSecret", e.target.value)}
                  placeholder="•••" autoComplete="off" spellCheck={false} />
              </Field>
              <Field label="设备 ID（deviceId）">
                <input className="input font-mono" value={f.tsDeviceId}
                  onChange={(e) => set("tsDeviceId", e.target.value)}
                  placeholder="例如 20220615-001" />
              </Field>
              <Field label="商品 ID（commodityId）">
                <input className="input font-mono" value={f.tsCommodityId}
                  onChange={(e) => set("tsCommodityId", e.target.value)}
                  placeholder="例如 10001" />
              </Field>
              <Field label="payScene">
                <select className="input" value={f.tsPayScene} onChange={(e) => set("tsPayScene", e.target.value)}>
                  <option value="website">website（官网）</option>
                  <option value="inapp">inapp（应用内）</option>
                </select>
              </Field>
            </Row>
            <div className="mt-3 flex flex-wrap gap-2">
              <button onClick={tianshuCreateStripeOrder} disabled={busy === "ts-order"} className="btn-primary">
                {busy === "ts-order" ? "…" : "天枢下单 → 回填 clientSecret + publishableKey"}
              </button>
            </div>
            <p className="mt-2 text-xs text-slate-500">
              固定参数：store=5（Stripe）、prdId=99999962、包名 com.faxing.open、渠道 61。
              下单成功后 clientSecret 与 publishableKey 会自动回填，再点 ② 挂载即可。
            </p>
          </Card>
          )}

          <Card title={
            f.source === "tianshu"
              ? "Stripe Publishable Key（天枢下单时自动回填）"
              : "Stripe 密钥（Secret Key 只 POST 给本项目的 /api/stripe/*，不会进前端 SDK）"
          }>
            <Row>
              <Field label="Publishable Key">
                <input className="input font-mono" value={f.publishableKey}
                  onChange={(e) => set("publishableKey", e.target.value)}
                  placeholder="pk_test_…" autoComplete="off" spellCheck={false} />
              </Field>
              {f.source === "stripe" && (
              <Field label="Secret Key（不写入本地存储）">
                <input className="input font-mono" type="password" value={f.secretKey}
                  onChange={(e) => set("secretKey", e.target.value)}
                  placeholder="sk_test_…" autoComplete="off" spellCheck={false} />
              </Field>
              )}
            </Row>
            {f.source === "tianshu" && (
              <p className="mt-1 text-xs text-slate-500">
                天枢模式不需要 Secret Key —— clientSecret 由你们后端创建，前端只负责挂载。
              </p>
            )}
          </Card>

          <Card title="商品与金额">
            <Row>
              <Field label="productName">
                <input className="input" value={f.productName}
                  onChange={(e) => set("productName", e.target.value)} />
              </Field>
              <Field label="amount（最小货币单位，1000 = $10.00）">
                <input className="input" value={f.amount}
                  onChange={(e) => set("amount", e.target.value)} />
              </Field>
              <Field label="currency">
                <select className="input" value={f.currency}
                  onChange={(e) => set("currency", e.target.value)}>
                  {CURRENCIES.map((c) => <option key={c} value={c}>{c.toUpperCase()}</option>)}
                </select>
              </Field>
              <Field label="quantity">
                <input className="input" value={f.quantity}
                  onChange={(e) => set("quantity", e.target.value)} />
              </Field>
              <Field label="mode">
                <select className="input" value={f.mode}
                  onChange={(e) => set("mode", e.target.value as any)}>
                  <option value="payment">payment（单次付款）</option>
                  <option value="subscription">subscription（订阅）</option>
                </select>
              </Field>
              {f.mode === "subscription" && (
                <>
                  <Field label="recurring.interval">
                    <select className="input" value={f.interval}
                      onChange={(e) => set("interval", e.target.value as any)}>
                      <option value="day">day</option>
                      <option value="week">week</option>
                      <option value="month">month</option>
                      <option value="year">year</option>
                    </select>
                  </Field>
                  <Field label="recurring.interval_count">
                    <input className="input" value={f.intervalCount}
                      onChange={(e) => set("intervalCount", e.target.value)} />
                  </Field>
                </>
              )}
              <Field label="customer_email（可选）">
                <input className="input" value={f.customerEmail}
                  onChange={(e) => set("customerEmail", e.target.value)}
                  placeholder="customer@example.com" />
              </Field>
              <Field label="locale（可选）">
                <input className="input" value={f.locale}
                  onChange={(e) => set("locale", e.target.value)}
                  placeholder="zh / en / auto" />
              </Field>
            </Row>
          </Card>

          <Card title="支付方式与组件">
            <div className="mb-3">
              <p className="mb-2 text-xs font-medium text-slate-700">挂载哪些组件</p>
              <div className="flex flex-wrap gap-4 text-sm">
                <label className="inline-flex cursor-pointer items-center gap-2">
                  <input type="checkbox" checked={f.showExpressCheckout}
                    onChange={(e) => set("showExpressCheckout", e.target.checked)} />
                  <span>Express Checkout（Apple Pay / Google Pay / Link 一键支付）</span>
                </label>
                <label className="inline-flex cursor-pointer items-center gap-2">
                  <input type="checkbox" checked={f.showPaymentElement}
                    onChange={(e) => set("showPaymentElement", e.target.checked)} />
                  <span>Payment Element（卡号 / 更多支付方式表单）</span>
                </label>
              </div>
            </div>

            <div>
              <p className="mb-2 text-xs font-medium text-slate-700">
                payment_method_types（<code>card</code> 会自动启用 Apple Pay 与 Google Pay）
              </p>
              <div className="flex flex-wrap gap-4 text-sm">
                <label className="inline-flex cursor-pointer items-center gap-2">
                  <input type="checkbox" checked={f.pmCard}
                    onChange={(e) => set("pmCard", e.target.checked)} />
                  <span>card</span>
                </label>
                <label className="inline-flex cursor-pointer items-center gap-2">
                  <input type="checkbox" checked={f.pmLink}
                    onChange={(e) => set("pmLink", e.target.checked)} />
                  <span>link</span>
                </label>
                <label className="inline-flex cursor-pointer items-center gap-2">
                  <input type="checkbox" checked={f.pmPaypal}
                    onChange={(e) => set("pmPaypal", e.target.checked)} />
                  <span>paypal</span>
                </label>
              </div>
              <p className="mt-2 text-xs text-slate-500">
                都不勾选则使用 Stripe 后台的默认支付方式设置。当前：{paymentMethodTypes.join(", ") || "（用后台默认）"}
              </p>
            </div>
          </Card>

          <Card title="结算">
            <Field label="return_url（留空则自动使用本页域名下的 /stripe-demo/complete）">
              <input className="input font-mono" value={f.returnUrl}
                onChange={(e) => set("returnUrl", e.target.value)}
                placeholder="/stripe-demo/complete?session_id={CHECKOUT_SESSION_ID}" />
            </Field>
            <div className="mt-3 flex flex-wrap gap-2">
              {f.source === "stripe" && (
                <button onClick={createSession} disabled={busy === "session"} className="btn-secondary">
                  {busy === "session" ? "…" : "① 创建 Checkout Session"}
                </button>
              )}
              <button onClick={mountElements} disabled={busy === "mount"} className="btn-primary">
                {busy === "mount" ? "…" : f.source === "stripe" ? "② 创建并挂载" : "② 挂载（用天枢的 clientSecret）"}
              </button>
              <button onClick={resetFlow} className="btn">重置</button>
            </div>
            <p className="mt-2 text-xs text-slate-500">
              {f.source === "stripe"
                ? "② 会先建 Session 再挂载。若已有 Session 则会复用；换金额请先点「重置」。"
                : "先在上面点「天枢下单」拿到 clientSecret，再点 ② 挂载。换单请先点「重置」。"}
            </p>
          </Card>

          <Card title="支付">
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={confirmPayment}
                disabled={!mounted || busy === "confirm"}
                className="btn-primary"
              >
                {busy === "confirm" ? "…" : totalLabel ? `支付 ${totalLabel}` : "提交支付 confirm()"}
              </button>
              <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-slate-700">
                <input type="checkbox" checked={f.redirectIfRequired}
                  onChange={(e) => set("redirectIfRequired", e.target.checked)} />
                redirect: &quot;if_required&quot;（卡支付不跳转）
              </label>
            </div>
            <p className="mt-2 text-xs text-slate-500">
              不勾选时，Stripe 默认**总是**跳转到 return_url。测试卡付款建议勾选。
            </p>
          </Card>
        </div>

        {/* 右：预览 + 日志 */}
        <aside className="min-w-0 space-y-4">
          <Card title="支付组件预览">
            {f.showExpressCheckout && (
              <div className="mb-3">
                <p className="mb-1 text-[11px] text-slate-500">Express Checkout（Apple Pay / Google Pay）</p>
                <div className="rounded-md border border-dashed border-slate-300 bg-white p-3">
                  <div id="stripe-express-checkout" className="min-h-[48px]" />
                  <p className="hidden py-3 text-center text-xs text-slate-400" id="ece-hint">
                    挂载后一键支付按钮会出现在这里。按钮只在支持的浏览器 + 已注册域名 + 钱包有卡时才显示。
                  </p>
                </div>
              </div>
            )}

            {f.showPaymentElement && (
              <div>
                <p className="mb-1 text-[11px] text-slate-500">Payment Element</p>
                <div className="rounded-md border border-dashed border-slate-300 bg-white p-3">
                  <div id="stripe-payment-element" className="min-h-[120px]" />
                  {!mounted && (
                    <p className="py-6 text-center text-xs text-slate-400">
                      挂载后 Stripe 的支付表单会出现在这里
                    </p>
                  )}
                </div>
              </div>
            )}

            {!f.showExpressCheckout && !f.showPaymentElement && (
              <p className="py-6 text-center text-xs text-slate-400">
                至少勾选一个组件才能挂载
              </p>
            )}

            <p className="mt-2 text-xs text-slate-500">
              {mounted
                ? `已挂载${totalLabel ? ` · 金额 ${totalLabel}` : ""}${canConfirm ? " · 可提交" : " · 信息未填完"}`
                : "填好密钥后点左侧「② 创建并挂载」"}
            </p>
          </Card>

          <Card title="测试卡号（Stripe 测试模式）">
            <TestCards cards={STRIPE_CARDS} />
          </Card>

          <Card title="环境自检">
            <ul className="space-y-1 text-xs">
              {diag?.map((d) => (
                <li key={d.label} className="flex items-start gap-2">
                  <span className={d.ok ? "text-emerald-600" : "text-red-600"}>{d.ok ? "✓" : "✗"}</span>
                  <span className="text-slate-600"><b>{d.label}</b>：{d.detail}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card title="事件日志"
            action={<button onClick={() => setLogs([])} className="text-xs text-slate-500 hover:text-slate-800">清空</button>}>
            <div className="max-h-72 space-y-2 overflow-auto text-xs">
              {logs.length === 0 && <p className="text-slate-400">还没有事件…</p>}
              {logs.map((l) => (
                <div key={l.id} className="rounded border border-slate-200 bg-white p-2">
                  <div className="flex items-center gap-2">
                    <span className={`rounded px-1.5 py-0.5 text-[10px] font-medium uppercase ${
                      l.level === "error" ? "bg-red-100 text-red-700"
                      : l.level === "warn" ? "bg-amber-100 text-amber-700"
                      : l.level === "success" ? "bg-emerald-100 text-emerald-700"
                      : "bg-slate-100 text-slate-700"
                    }`}>{l.level}</span>
                    <span className="text-slate-500">{l.time}</span>
                    <span className="text-slate-800">{l.msg}</span>
                  </div>
                  {l.data !== undefined && (
                    <pre className="mt-1 overflow-auto rounded bg-slate-50 p-2 text-[11px] leading-4 text-slate-700">
{JSON.stringify(l.data, null, 2)}
                    </pre>
                  )}
                </div>
              ))}
            </div>
          </Card>

          <Card title="当前会话">
            <div className="space-y-1 text-xs text-slate-600">
              <div><b>session_id</b>：{sessionId || "—"}</div>
              <div className="break-all"><b>clientSecret</b>：{clientSecret ? clientSecret.slice(0, 28) + "…" : "—"}</div>
              <div><b>total</b>：{totalLabel || "—"}</div>
              <div><b>canConfirm</b>：{String(canConfirm)}</div>
              <div className="break-all"><b>return_url</b>：{displayReturnUrl}</div>
            </div>
            <button
              onClick={() => copyText("sid", sessionId)}
              disabled={!sessionId}
              className="mt-2 text-xs text-slate-500 hover:text-slate-800 disabled:opacity-40"
            >{copiedKey === "sid" ? "已复制" : "复制 session_id"}</button>
          </Card>
        </aside>
      </main>

      <style jsx global>{`
        .input {
          width: 100%;
          border-radius: 6px;
          border: 1px solid rgb(203 213 225);
          background: white;
          padding: 6px 10px;
          font-size: 13px;
          outline: none;
        }
        .input:focus { border-color: rgb(15 23 42); box-shadow: 0 0 0 2px rgba(15,23,42,0.08); }
        .btn {
          border-radius: 6px; border: 1px solid rgb(203 213 225);
          padding: 6px 12px; font-size: 13px; background: white;
        }
        .btn:disabled { opacity: 0.5; cursor: not-allowed; }
        .btn-primary {
          border-radius: 6px; padding: 6px 12px; font-size: 13px;
          background: rgb(15 23 42); color: white; border: 1px solid rgb(15 23 42);
        }
        .btn-primary:disabled { opacity: 0.5; cursor: not-allowed; }
        .btn-secondary {
          border-radius: 6px; padding: 6px 12px; font-size: 13px;
          background: white; color: rgb(15 23 42); border: 1px solid rgb(203 213 225);
        }
        .btn-secondary:disabled { opacity: 0.5; cursor: not-allowed; }
      `}</style>
    </div>
  );
}

/* ────────── 辅助组件 ────────── */
function Card({ title, action, children }: { title: string; action?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4">
      <div className="mb-3 flex items-center justify-between gap-2">
        <h2 className="text-sm font-semibold text-slate-800">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}

function Row({ children }: { children: React.ReactNode }) {
  return <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">{children}</div>;
}

function Field({ label, children }: { label: React.ReactNode; children: React.ReactNode }) {
  return (
    <label className="block text-xs text-slate-600">
      <span className="mb-1 block">{label}</span>
      {children}
    </label>
  );
}
