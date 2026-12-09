// Checkout e Meta Pixel configuráveis. Defina VITE_META_PIXEL_ID para ativar o Pixel.
export const CHECKOUT_URL = "https://pay.cakto.com.br/bra5f5d_1434515";
export const PRICE = 19.9;

type Fbq = ((...args: unknown[]) => void) & { callMethod?: unknown; queue?: unknown[]; loaded?: boolean; version?: string; push?: unknown };
declare global { interface Window { fbq?: Fbq; _fbq?: Fbq } }

export function initPixel() {
  const id = import.meta.env["VITE_META_PIXEL_ID"] as string | undefined;
  if (!id || window.fbq) return;
  const n: Fbq = function (...args: unknown[]) {
    if (n.callMethod) (n.callMethod as (...a: unknown[]) => void)(...args);
    else n.queue?.push(args);
  } as Fbq;
  n.queue = []; n.loaded = true; n.version = "2.0"; n.push = n;
  window.fbq = n; window._fbq = n;
  const s = document.createElement("script");
  s.async = true; s.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(s);
  n("init", id); n("track", "PageView");
}

export function track(event: "ViewContent" | "InitiateCheckout" | "Purchase" | "InitiateDownsellCheckout") {
  const value = event === "InitiateDownsellCheckout" ? 12.5 : PRICE;
  const pixelEvent = event === "InitiateDownsellCheckout" ? "InitiateCheckout" : event;
  window.fbq?.("track", pixelEvent, {
    content_name: event === "InitiateDownsellCheckout" ? "Projeto Cachos Livres - Downsell" : "Projeto Cachos Livres",
    value,
    currency: "BRL",
  });
}
