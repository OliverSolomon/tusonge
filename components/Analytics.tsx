"use client";

import Link from "next/link";
import Script from "next/script";
import { useEffect, useState } from "react";
import {
  CONSENT_STORAGE_KEY,
  GA_MEASUREMENT_ID,
  OPEN_CONSENT_EVENT,
  type ConsentChoice,
} from "../lib/analytics";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

function readChoice(): ConsentChoice | null {
  try {
    const value = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

function saveChoice(choice: ConsentChoice) {
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
  } catch {
    // Storage can be blocked (private windows). The choice then lasts
    // until the page is reloaded, and the banner asks again next time.
  }
}

// Deletes the cookies Google Analytics sets (_ga and _ga_<id>).
function clearAnalyticsCookies() {
  const host = window.location.hostname;
  const domains = ["", host, `.${host.replace(/^www\./, "")}`];
  for (const part of document.cookie.split(";")) {
    const name = part.split("=")[0]?.trim();
    if (!name || !name.startsWith("_ga")) continue;
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/${domain ? `; domain=${domain}` : ""}`;
    }
  }
}

/**
 * Google Analytics, loaded only after the visitor agrees.
 *
 * Until someone picks "Allow analytics", no Google script loads and nothing
 * is sent to Google. Advertising storage and Google signals stay off even
 * after consent. The footer's "Cookie settings" reopens the banner, and
 * saying no later turns collection off and deletes the _ga cookies.
 */
export default function Analytics() {
  const [choice, setChoice] = useState<ConsentChoice | null>(null);
  const [bannerOpen, setBannerOpen] = useState(false);

  useEffect(() => {
    const stored = readChoice();
    setChoice(stored);
    setBannerOpen(stored === null);
    const reopen = () => setBannerOpen(true);
    window.addEventListener(OPEN_CONSENT_EVENT, reopen);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, reopen);
  }, []);

  function decide(next: ConsentChoice) {
    saveChoice(next);
    setBannerOpen(false);
    if (next === "denied") {
      window.gtag?.("consent", "update", { analytics_storage: "denied" });
      clearAnalyticsCookies();
    } else {
      // Already loaded earlier on this page (yes, then no, then yes again).
      window.gtag?.("consent", "update", { analytics_storage: "granted" });
    }
    setChoice(next);
  }

  return (
    <>
      {choice === "granted" && (
        <>
          <Script id="ga-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('consent', 'default', {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  analytics_storage: 'granted'
});
gtag('js', new Date());
gtag('config', '${GA_MEASUREMENT_ID}', {
  allow_google_signals: false,
  allow_ad_personalization_signals: false
});`}
          </Script>
          <Script
            id="ga-lib"
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
            strategy="afterInteractive"
          />
        </>
      )}

      {bannerOpen && (
        <div
          role="region"
          aria-label="Analytics choice"
          className="fixed inset-x-0 bottom-0 z-50 border-t border-black/10 dark:border-white/15 bg-background/95 backdrop-blur"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 py-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-black/80 dark:text-white/80 max-w-3xl">
              May we count your visit with Google Analytics? It uses cookies
              to show us which pages people read. Nothing is sent to Google
              unless you agree.{" "}
              <Link href="/legal/privacy" className="underline underline-offset-2">
                Privacy policy
              </Link>
            </p>
            <div className="flex gap-2 shrink-0">
              <button
                type="button"
                onClick={() => decide("denied")}
                className="rounded-md border border-black/15 dark:border-white/20 px-3 py-1.5 text-sm font-medium hover:bg-black/5 dark:hover:bg-white/10"
              >
                No thanks
              </button>
              <button
                type="button"
                onClick={() => decide("granted")}
                className="rounded-md border border-black/15 dark:border-white/20 px-3 py-1.5 text-sm font-medium hover:bg-black/5 dark:hover:bg-white/10"
              >
                Allow analytics
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
