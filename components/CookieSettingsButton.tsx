"use client";

import { OPEN_CONSENT_EVENT } from "../lib/analytics";

// Reopens the analytics banner so a visitor can change their answer.
export default function CookieSettingsButton() {
  return (
    <button
      type="button"
      className="hover:underline"
      onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))}
    >
      Cookie settings
    </button>
  );
}
