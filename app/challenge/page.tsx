import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "The Challenge — Tusonge",
  description:
    "Mobility, work, safety and batteries: the facts behind Tusonge, with sources.",
  alternates: { canonical: "/challenge" },
};

const src = {
  census:
    "https://www.knbs.or.ke/wp-content/uploads/2023/09/2019-Kenya-population-and-Housing-Census-Volume-4-Distribution-of-Population-by-Socio-Economic-Characteristics.pdf",
  wg: "https://www.washingtongroup-disability.com/fileadmin/uploads/wg/Documents/Country_Disability_Reports/WG_Country_Disability_Report_-_Kenya__WG_09.25.2025_.pdf",
  who: "https://europepmc.org/article/PMC/PMC12370498",
  lijodi: "https://europepmc.org/article/MED/38950895",
  chirwa: "https://europepmc.org/article/MED/33208311",
  ewaste:
    "https://ewastemonitor.info/wp-content/uploads/2026/09/National_E-waste_Monitor_Kenya_2026.pdf",
};

function Source({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className="text-sm text-black/60 dark:text-white/60 underline underline-offset-2 hover:opacity-80"
    >
      {children}
    </a>
  );
}

export default function ChallengePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
      <h1 className="text-3xl font-semibold tracking-tight">Why It Matters</h1>

      <section className="mt-6">
        <div className="relative rounded-lg overflow-hidden border border-black/10 dark:border-white/15 min-h-[60vh]">
          <Image
            src="/Sample-why-side-view-dreamy-man-wheelchair-african-american-man-casual-clothes-embankment-looking-water-city-background-portrait-beauty-happiness-concept.jpg"
            alt=""
            aria-hidden
            fill
            sizes="100vw"
            className="object-cover blur-lg scale-110 opacity-50"
            priority={false}
          />
          <Image
            src="/Sample-why-side-view-dreamy-man-wheelchair-african-american-man-casual-clothes-embankment-looking-water-city-background-portrait-beauty-happiness-concept.jpg"
            alt="A man in a wheelchair by the water, looking out over a city"
            fill
            sizes="100vw"
            className="object-contain"
            priority={false}
          />
        </div>
      </section>

      <section className="mt-8 space-y-4">
        <h2 className="text-xl font-medium">Who is affected</h2>
        <p>
          Kenya&apos;s 2019 census counted 918,270 people aged five and over
          with a disability (2.2%), of whom 385,417 had a mobility difficulty.
          Difficulty walking is the most common disability among Kenyan
          adults: 2.1% of adults, 2.6% of women and 1.6% of men.{" "}
          <Source href={src.census}>2019 census</Source>;{" "}
          <Source href={src.wg}>Washington Group brief</Source>
        </p>
        <p>
          The census counts only people who report a lot of difficulty or who
          cannot do an activity at all, so it is not a count of wheelchair
          users. No survey has counted them. We estimate that about 45,000
          people in Kenya use a manual wheelchair, within a range of 25,000 to
          80,000.
        </p>
        <p>
          In a WHO survey of 12,253 people in Kenya, access to assistive
          products other than spectacles was 20.4% lower in rural areas than
          in towns, and 27.5% lower for women than for men, in relative terms.{" "}
          <Source href={src.who}>Borg et al., 2025</Source>
        </p>
      </section>

      <section className="mt-8 space-y-3">
        <h2 className="text-xl font-medium">Getting around</h2>
        <p>
          Among Kenyans with a traumatic spinal cord injury who had inpatient
          rehabilitation, 96% named lack of money, 92% inaccessible public
          places and 90% long-distance transport as barriers.{" "}
          <Source href={src.lijodi}>Lijodi et al., 2025</Source>
        </p>
        <ul className="list-disc pl-5 text-sm text-black/80 dark:text-white/80">
          <li>Public buildings lack accessible entrances and facilities</li>
          <li>Public transport and stations remain largely inaccessible</li>
          <li>
            Rough roads and absent sidewalks make manual navigation exhausting
          </li>
          <li>Schools and workplaces lack basic accessibility modifications</li>
        </ul>
      </section>

      <section className="mt-8 space-y-3">
        <h2 className="text-xl font-medium">Work and income</h2>
        <p>
          Kenyan adults with disabilities are as likely to be working as other
          adults (76% against 75%), but more of them work for themselves (53%
          against 49%) and half as many have a university education (2.8%
          against 5.5%).{" "}
          <Source href={src.wg}>Washington Group brief on the 2019 census</Source>
        </p>
        <p>
          Longer trips often depend on a family member or a paid helper, which
          costs a household time and money. Nobody has published how many hours
          this takes for wheelchair users in Kenya. Our study will measure it.
        </p>
      </section>

      <section className="mt-8 space-y-3">
        <h2 className="text-xl font-medium">Safety</h2>
        <p>
          Across seven studies in five African and Asian countries, women with
          disabilities had about twice the odds of physical or sexual violence
          from a partner in the past year. No national estimate exists for
          Kenya.{" "}
          <Source href={src.chirwa}>Chirwa et al., 2020</Source>
        </p>
        <p>
          We make no claim that a device reduces violence. We will involve
          women wheelchair users in design and testing, and we will publish
          every safety incident that riders report.
        </p>
      </section>

      <section className="mt-8 space-y-3">
        <h2 className="text-xl font-medium">Batteries and electronic waste</h2>
        <p>
          Kenya generated about 56,000 tonnes of electronic waste in 2025,
          about 1 kg per person, and about 5% of it went through formal
          collection and recycling.{" "}
          <Source href={src.ewaste}>National E-waste Monitor Kenya 2026</Source>
        </p>
        <p>
          A powered add-on adds a battery to that stream. Units that people
          ride will use new lithium iron phosphate (LiFePO4) batteries, not
          reclaimed cells, and we plan to take every battery back at the end
          of its life and publish the kilograms returned.
        </p>
      </section>
    </div>
  );
}
