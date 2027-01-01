import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Impact & Theory of Change — Tusonge",
  description:
    "Environment, work, safety and household costs: what we know, what we do not claim, and what our study will measure.",
  alternates: { canonical: "/impact" },
};

const src = {
  owid: "https://ourworldindata.org/grapher/share-electricity-renewables?country=~KEN",
  boda: "https://www.mdpi.com/2032-6653/16/8/427",
  wg: "https://www.washingtongroup-disability.com/fileadmin/uploads/wg/Documents/Country_Disability_Reports/WG_Country_Disability_Report_-_Kenya__WG_09.25.2025_.pdf",
  ethiopia: "https://doi.org/10.1080/19439342.2015.1064986",
  chirwa: "https://europepmc.org/article/MED/33208311",
  who: "https://europepmc.org/article/PMC/PMC12370498",
};

const measures = [
  "Energy used per kilometre, and range, on real Nairobi routes",
  "Time each rider takes for their most frequent trips, before and after",
  "What riders spend on transport and what they earn, before and after",
  "Hours a family member spends pushing or accompanying a rider",
  "Faults, repairs and safety incidents for every 1,000 km ridden",
];

function Source({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className="text-black/60 dark:text-white/60 underline underline-offset-2 hover:opacity-80"
    >
      {children}
    </a>
  );
}

const list = "list-disc pl-5 text-sm text-black/80 dark:text-white/80 space-y-1";

export default function ImpactPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-12">
      <h1 className="text-3xl font-semibold tracking-tight">
        Impact & Theory of Change
      </h1>

      <section className="mt-6 space-y-3">
        <h2 className="text-xl font-medium">Core Belief</h2>
        <p>
          Mobility is fundamental to dignity and social participation.
          Removing physical barriers unlocks human potential across life
          dimensions.
        </p>
        <p className="text-sm text-black/70 dark:text-white/70">
          Below is what the evidence says, what we do not claim, and what we
          will measure ourselves. We would rather publish a small true number
          than a large guess.
        </p>
      </section>

      <section className="mt-8 space-y-6">
        <h2 className="text-xl font-medium">Four Interconnected Nexuses</h2>

        <div>
          <h3 className="font-medium">Nexus 1: Environment</h3>
          <ul className={list}>
            <li>
              About 90% of the electricity generated in Kenya comes from
              renewable sources. <Source href={src.owid}>Ember data, 2025</Source>
            </li>
            <li>
              On our assumed energy use of 15 to 25 Wh per km, which we have
              not yet measured, the electricity for one kilometre would cause
              roughly 2 to 7 g of CO2, against about 50 g from the exhaust of a
              petrol motorcycle taxi. We do not yet know which trips the device
              would replace.{" "}
              <Source href={src.boda}>Stratford and Booysen, 2025</Source>
            </li>
            <li>
              Units that people ride use new LiFePO4 batteries, not reclaimed
              cells. We plan to take every battery back and publish the
              kilograms returned.
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-medium">Nexus 2: Work and income</h3>
          <ul className={list}>
            <li>
              Kenyan adults with disabilities are as likely to be working as
              other adults (76% against 75%), but more of them work for
              themselves (53% against 49%) and half as many have a university
              education (2.8% against 5.5%).{" "}
              <Source href={src.wg}>Washington Group brief on the 2019 census</Source>
            </li>
            <li>
              A matched comparison of 261 people in Addis Ababa found that
              those with a donated manual wheelchair spent 1.75 more hours a
              day earning income than similar people without one. It is one
              study of manual chairs, and we do not assume a powered add-on
              does the same.{" "}
              <Source href={src.ethiopia}>Grider and Wydick, 2015</Source>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-medium">Nexus 3: Gender equality and safety</h3>
          <ul className={list}>
            <li>
              Across seven studies in five African and Asian countries, women
              with disabilities had about twice the odds of physical or sexual
              violence from a partner in the past year.{" "}
              <Source href={src.chirwa}>Chirwa et al., 2020</Source>
            </li>
            <li>
              In Kenya, women&apos;s access to assistive products other than
              spectacles was 27.5% lower than men&apos;s, in relative terms.{" "}
              <Source href={src.who}>Borg et al., 2025</Source>
            </li>
            <li>
              We make no claim that a device reduces violence. We will involve
              women wheelchair users in design and testing, and publish every
              safety incident that riders report.
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-medium">Nexus 4: Household costs and energy</h3>
          <ul className={list}>
            <li>
              A full charge of the planned 461 Wh battery takes about half a
              unit of electricity, roughly KSh 11 to 15 at December 2026
              household tariffs. This is our calculation, assuming 85%
              charging efficiency.
            </li>
            <li>
              We are exploring whether the same battery could safely charge a
              phone or power a light at home. It is an idea, not a feature.
            </li>
          </ul>
        </div>
      </section>

      <section className="mt-10 space-y-3">
        <h2 className="text-xl font-medium">What we will measure and publish</h2>
        <p className="text-sm text-black/80 dark:text-white/80">
          We found no published measurements of what a powered add-on changes
          for wheelchair users in Kenya, so our study will record these
          numbers:
        </p>
        <ul className={list}>
          {measures.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
        <p className="text-sm text-black/70 dark:text-white/70">
          With three to six riders, the study can describe what happened. It
          cannot prove effects on income or health, and we will not claim that
          it does.
        </p>
      </section>
    </div>
  );
}
