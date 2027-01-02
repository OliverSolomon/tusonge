import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy — Tusonge",
  description:
    "What personal data the Tusonge website collects, why, how long it is kept and how to ask us about it.",
  alternates: { canonical: "/legal/privacy" },
};

export default function PrivacyPage() {
  return (
    <article className="space-y-6 text-sm leading-6 text-black/80 dark:text-white/80">
      <header className="space-y-1">
        <h2 className="text-xl font-medium text-foreground">Privacy Policy</h2>
        <p className="text-xs text-black/60 dark:text-white/60">
          Last updated 2 January 2027
        </p>
      </header>

      <p>
        This page explains what personal data the Tusonge website collects,
        why, and what you can do about it. Tusonge is a project based in
        Nairobi, Kenya, building a powered front wheel for manual wheelchairs.
        We are in the process of registering as a company. For any question
        about your data, email{" "}
        <a className="underline" href="mailto:info@tusonge.co.ke">
          info@tusonge.co.ke
        </a>
        .
      </p>

      <section className="space-y-2">
        <h3 className="text-base font-medium text-foreground">
          If you email us
        </h3>
        <p>
          We receive your name, your email address and whatever you write. We
          use them only to reply and to keep a record of the conversation. Our
          email is hosted by our web host, HostPinnacle, and some messages are
          forwarded to team members&apos; Google (Gmail) inboxes.
        </p>
      </section>

      <section className="space-y-2">
        <h3 className="text-base font-medium text-foreground">
          Analytics, only if you agree
        </h3>
        <p>
          The first time you visit, a banner asks whether we may count your
          visit with Google Analytics. If you choose &ldquo;No thanks&rdquo;,
          no analytics script loads and nothing is sent to Google.
        </p>
        <p>If you choose &ldquo;Allow analytics&rdquo;:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>
            Google Analytics sets two cookies, <code>_ga</code> and{" "}
            <code>_ga_3T3XZTH4Z5</code>, which hold a random ID so repeat
            visits can be counted.
          </li>
          <li>
            It sends Google the pages you view, how you arrived (for example
            from a search engine or a link), your approximate location (city
            level, worked out from your IP address) and your device, browser
            and screen size. Google Analytics does not store your IP address.
          </li>
          <li>
            We have turned off Google signals and ad personalisation. We do not
            use this data for advertising, and we only see totals, not
            individual people.
          </li>
        </ul>
        <p>
          Your answer is saved in your browser&apos;s local storage, not in a
          cookie, so we don&apos;t ask on every page. You can change it at any
          time with &ldquo;Cookie settings&rdquo; at the bottom of every page.
          Changing to &ldquo;No thanks&rdquo; stops collection and deletes the
          Google Analytics cookies.
        </p>
      </section>

      <section className="space-y-2">
        <h3 className="text-base font-medium text-foreground">Hosting</h3>
        <p>
          The website is hosted by Vercel. Like any web server, it processes
          your IP address and basic request details, such as the page asked
          for and your browser type, to deliver pages and protect the site from
          abuse. We do not use this to identify you.
        </p>
      </section>

      <section className="space-y-2">
        <h3 className="text-base font-medium text-foreground">
          How long data is kept
        </h3>
        <ul className="list-disc pl-5 space-y-1">
          <li>Emails: only as long as we need them to deal with your message.</li>
          <li>
            Analytics: Google keeps event-level data for 2 months and
            user-level data for 14 months. After that only totals remain.
          </li>
        </ul>
      </section>

      <section className="space-y-2">
        <h3 className="text-base font-medium text-foreground">
          Who else handles it
        </h3>
        <p>
          We do not sell personal data. It is handled only by the services that
          run this site: Vercel (hosting), HostPinnacle (domain and email) and
          Google (email forwarding, and analytics if you agree). Some of them
          process data outside Kenya, including in the United States. Google
          handles analytics data under its data processing terms, which we have
          accepted.
        </p>
      </section>

      <section className="space-y-2">
        <h3 className="text-base font-medium text-foreground">Your rights</h3>
        <p>
          Under Kenya&apos;s Data Protection Act, 2019, you can ask to see,
          correct or delete personal data we hold about you, or object to how
          we use it. Email{" "}
          <a className="underline" href="mailto:info@tusonge.co.ke">
            info@tusonge.co.ke
          </a>
          . You can also complain to the{" "}
          <a
            className="underline"
            href="https://www.odpc.go.ke"
            rel="noopener noreferrer"
            target="_blank"
          >
            Office of the Data Protection Commissioner
          </a>
          .
        </p>
      </section>

      <section className="space-y-2">
        <h3 className="text-base font-medium text-foreground">Changes</h3>
        <p>
          If we change how the site handles data, we will update this page and
          the date at the top. See also our{" "}
          <Link className="underline" href="/legal/terms">
            Terms of Use
          </Link>
          .
        </p>
      </section>
    </article>
  );
}
