export const ANALYTICS_CONSENT_EVENT = "metropol:analytics-consent";

export type AnalyticsEvent =
  | "registration_started"
  | "registration_completed"
  | "license_selected"
  | "location_selected"
  | "price_viewed"
  | "calculator_completed"
  | "phone_click"
  | "whatsapp_click"
  | "callback_requested"
  | "contact_form_submitted";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const hasAnalyticsConsent = () =>
  typeof window !== "undefined" && window.localStorage.getItem("cookie-consent") === "all";

const loadGoogleAnalytics = () => {
  const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined;
  if (!measurementId || typeof window === "undefined") return;
  (window as unknown as Record<string, unknown>)[`ga-disable-${measurementId}`] = !hasAnalyticsConsent();
  if (!hasAnalyticsConsent()) return;

  window.dataLayer = window.dataLayer ?? [];
  window.gtag = window.gtag ?? ((...args: unknown[]) => window.dataLayer?.push(args));
  window.gtag("js", new Date());
  window.gtag("config", measurementId, { anonymize_ip: true });

  if (!document.querySelector(`script[data-ga-id="${measurementId}"]`)) {
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
    script.dataset.gaId = measurementId;
    document.head.appendChild(script);
  }
};

export const initialiseAnalytics = () => {
  loadGoogleAnalytics();
  window.addEventListener(ANALYTICS_CONSENT_EVENT, loadGoogleAnalytics);
  return () => window.removeEventListener(ANALYTICS_CONSENT_EVENT, loadGoogleAnalytics);
};

export const trackEvent = (event: AnalyticsEvent, parameters: Record<string, string | number | boolean> = {}) => {
  if (!hasAnalyticsConsent()) return;
  loadGoogleAnalytics();
  window.gtag?.("event", event, parameters);
};
