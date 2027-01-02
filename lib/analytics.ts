// Google Analytics 4 property "tusonge.co.ke" (account "Tusonge").
// The ID is public by design: every page that loads the tag shows it.
export const GA_MEASUREMENT_ID = "G-3T3XZTH4Z5";

// Where the visitor's answer is kept. It is localStorage, not a cookie,
// so remembering a "no" does not itself need consent.
export const CONSENT_STORAGE_KEY = "tusonge-analytics-consent";

// The footer's "Cookie settings" button fires this to reopen the banner.
export const OPEN_CONSENT_EVENT = "tusonge:open-consent";

export type ConsentChoice = "granted" | "denied";
