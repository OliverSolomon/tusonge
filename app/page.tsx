import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const stats = [
  {
    k: "385,417",
    v: "Kenyans aged five and over had a mobility difficulty in the 2019 census",
  },
  {
    k: "90%",
    v: "of Kenyans with a spinal cord injury in a 2025 rehabilitation study named long-distance transport as a barrier",
  },
  {
    k: "2.8% vs 5.5%",
    v: "of Kenyan adults with and without disabilities have a university education",
  },
  {
    k: "About 2×",
    v: "the odds of violence from a partner for women with disabilities, across seven studies in five African and Asian countries",
  },
];

const sources = [
  {
    label: "2019 census (KNBS)",
    href: "https://www.knbs.or.ke/wp-content/uploads/2023/09/2019-Kenya-population-and-Housing-Census-Volume-4-Distribution-of-Population-by-Socio-Economic-Characteristics.pdf",
  },
  {
    label: "Lijodi et al., 2025",
    href: "https://europepmc.org/article/MED/38950895",
  },
  {
    label: "Washington Group brief on the 2019 census",
    href: "https://www.washingtongroup-disability.com/fileadmin/uploads/wg/Documents/Country_Disability_Reports/WG_Country_Disability_Report_-_Kenya__WG_09.25.2025_.pdf",
  },
  {
    label: "Chirwa et al., 2020",
    href: "https://europepmc.org/article/MED/33208311",
  },
];

// Update `current` and the date under the status card as the build moves on.
const stages = [
  {
    when: "January to February 2027",
    title: "Foundations and a bench rig",
    d: "Register the company, protect the design, and test motors, wheels and tyre grip on a test stand.",
    current: true,
  },
  {
    when: "February to April 2027",
    title: "Two units, ridden only by our team",
    d: "Load, braking, tipping, kerb and water tests. A qualified engineer signs off every load-bearing part before anyone rides.",
  },
  {
    when: "From about August 2027, if approved",
    title: "A small supervised study",
    d: "Three to six experienced wheelchair users, recruited through partner organisations and supervised by a licensed therapist on a closed site.",
  },
  {
    when: "End of 2027",
    title: "Publish the results",
    d: "What worked, what broke, and what riders told us.",
  },
];

const measures = [
  "Energy used per kilometre, and range, on real Nairobi routes",
  "Time each rider takes for their most frequent trips, before and after",
  "What riders spend on transport and what they earn, before and after",
  "Hours a family member spends pushing or accompanying a rider",
  "Faults, repairs and safety incidents for every 1,000 km ridden",
];

const card = "rounded-lg border border-black/10 dark:border-white/15";
const section =
  "mx-auto max-w-7xl px-4 sm:px-6 py-12 border-t border-black/10 dark:border-white/15";
const link = "underline underline-offset-4 hover:opacity-80";

export default function Home() {
  return (
    <div className="bg-background text-foreground">
      {/* Hero */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 grid md:grid-cols-2 gap-10 items-center pt-14 pb-16">
        <div>
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight">
            Breaking Barriers, Building Independence
          </h1>
          <p className="mt-4 text-lg text-black/75 dark:text-white/75">
            We are building a clip-on powered front wheel that turns a manual
            wheelchair into a powered one, designed in Nairobi for Kenyan roads
            and the chairs people here actually use.
          </p>
          <p className="mt-4 text-base text-black/70 dark:text-white/70">
            The first prototype is being built in 2027, and we are documenting
            the work in public: the tests, the failures and the results. It is
            not for sale, and no one outside our team will ride it until it
            has passed bench tests and the approvals a medical device needs in
            Kenya.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/get-involved"
              className="inline-flex items-center rounded-md bg-foreground text-background px-4 py-2 text-sm font-medium hover:opacity-90"
            >
              Join Our Mission
            </Link>
            <Link
              href="#plan"
              className="inline-flex items-center rounded-md border border-black/15 dark:border-white/20 px-4 py-2 text-sm font-medium hover:bg-black/5 dark:hover:bg-white/10"
            >
              See the 2027 plan
            </Link>
          </div>
        </div>
        <div className={`${card} p-6`}>
          <h2 className="text-sm font-medium uppercase tracking-wide text-black/60 dark:text-white/60">
            Where the build is
          </h2>
          <ol className="mt-4 space-y-4">
            {stages.map((s) => (
              <li key={s.title} className="flex gap-3">
                <span
                  aria-hidden
                  className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${
                    s.current
                      ? "bg-foreground"
                      : "border border-black/30 dark:border-white/40"
                  }`}
                />
                <div>
                  <div className="text-sm font-medium">
                    {s.title}
                    {s.current && (
                      <span className="ml-2 rounded bg-foreground px-1.5 py-0.5 text-xs text-background">
                        Now
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-black/60 dark:text-white/60">
                    {s.when}
                  </div>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-5 text-xs text-black/60 dark:text-white/60">
            Updated January 2027
          </p>
        </div>
      </section>

      {/* The challenge */}
      <section className={section}>
        <h2 className="text-2xl font-semibold">The Mobility Challenge in Kenya</h2>
        <p className="mt-3 text-black/75 dark:text-white/75">
          Rough roads, missing ramps and long distances make a manual
          wheelchair hard work to push, and they shape who gets to school, to
          work and to a clinic.
        </p>
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((m) => (
            <div key={m.k} className={`${card} p-4`}>
              <div className="text-2xl font-semibold">{m.k}</div>
              <div className="text-sm text-black/70 dark:text-white/70">
                {m.v}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-black/60 dark:text-white/60">
          Sources:{" "}
          {sources.map((s, i) => (
            <span key={s.href}>
              <a href={s.href} className={link}>
                {s.label}
              </a>
              {i < sources.length - 1 ? "; " : ". "}
            </span>
          ))}
          <Link href="/challenge" className={link}>
            More on why it matters
          </Link>
        </p>
      </section>

      {/* What we are building */}
      <section className={section}>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-3">
            <h2 className="text-2xl font-semibold">What we are building</h2>
            <p className="text-black/75 dark:text-white/75">
              A powered wheel that attaches to the front of a manual wheelchair
              and lifts the chair&apos;s small front castors off the ground.
              The rider steers with a handlebar, sets the speed with a thumb
              throttle, and can take the unit off to use the chair as before.
            </p>
            <p className="text-black/75 dark:text-white/75">
              Add-ons like this are made in Europe, the United States, China
              and India. Ours is designed in Kenya around measured Kenyan
              chairs, with steel for every load-bearing part and parts that
              local workshops can repair.
            </p>
            <div className="flex flex-wrap gap-4 text-sm">
              <Link href="/solution" className={link}>
                How we are designing it
              </Link>
              <Link href="/technical-specs" className={link}>
                Design targets
              </Link>
            </div>
          </div>
          <div className={`${card} p-4 self-start`}>
            <div className="font-medium">One device first</div>
            <p className="mt-2 text-sm text-black/70 dark:text-white/70">
              A rear-mounted power unit and stair climbing remain ideas for
              later. We will start on them only once this device works.
            </p>
          </div>
        </div>
      </section>

      {/* The plan */}
      <section id="plan" className={section}>
        <h2 className="text-2xl font-semibold">The 2027 plan</h2>
        <p className="mt-3 text-black/75 dark:text-white/75">
          Each stage has to pass its tests before the next one starts. The
          dates are targets, and they will move if a test fails.
        </p>
        <ol className="mt-6 grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {stages.map((s, i) => (
            <li key={s.title} className={`${card} p-4`}>
              <div className="text-xs text-black/60 dark:text-white/60">
                Stage {i + 1} · {s.when}
              </div>
              <div className="mt-1 font-medium">{s.title}</div>
              <p className="mt-2 text-sm text-black/70 dark:text-white/70">
                {s.d}
              </p>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-sm text-black/70 dark:text-white/70">
          Alongside, from January: ethics approval, a research licence,
          clearance from the Pharmacy and Poisons Board, data-protection
          registration and insurance. No one outside our team rides until all
          five are in place.
        </p>
      </section>

      {/* What we will measure */}
      <section className={section}>
        <h2 className="text-2xl font-semibold">
          What we will measure and publish
        </h2>
        <p className="mt-3 text-black/75 dark:text-white/75">
          We found no published measurements of what a powered add-on changes
          for wheelchair users in Kenya. Our study will record these numbers,
          and we will publish them in aggregate, including the ones that
          disappoint us.
        </p>
        <ul className="mt-4 list-disc pl-5 text-sm text-black/80 dark:text-white/80 space-y-1">
          {measures.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
        <Link href="/impact" className={`mt-4 inline-block text-sm ${link}`}>
          How we think about impact
        </Link>
      </section>
    </div>
  );
}
