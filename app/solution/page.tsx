import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Our Solution — Tusonge",
  description:
    "A clip-on powered front wheel for manual wheelchairs: how we are designing it, and how we work.",
  alternates: { canonical: "/solution" },
};

const principles = [
  {
    t: "Designed for real ground",
    d: "Murram, potholes, ramps and low kerbs. A powered front wheel is limited by grip more than by power, so we will publish the slopes and kerbs it actually manages, wet and dry.",
  },
  {
    t: "Safety first",
    d: "A speed limit, a mechanical brake that works without power, and a motor that stops when asked or when a signal is lost. Every load-bearing part is steel and is signed off by a qualified engineer before anyone rides.",
  },
  {
    t: "Built to be repaired",
    d: "Standard bicycle and e-bike parts wherever we can use them, so that local workshops can service the unit.",
  },
  {
    t: "Fits the chairs people use",
    d: "We are measuring the chairs Kenyans actually use and designing around them, and we will say exactly which chairs the unit fits.",
  },
];

const link = "underline underline-offset-4 hover:opacity-80";

export default function SolutionPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
      <h1 className="text-3xl font-semibold tracking-tight">Our Solution</h1>

      <section className="mt-6 space-y-4 max-w-3xl">
        <p className="text-lg text-black/80 dark:text-white/80">
          A clip-on powered front wheel for manual wheelchairs.
        </p>
        <p className="text-black/80 dark:text-white/80">
          The unit attaches to the front of a manual wheelchair and lifts the
          chair&apos;s small front castors off the ground. The rider steers
          with a handlebar, sets the speed with a thumb throttle, and can take
          the unit off to use the chair as before.
        </p>
        <p className="text-black/80 dark:text-white/80">
          We are at the prototype stage. Nothing is for sale, and no one
          outside our team has ridden a unit. We will show the device here
          once it exists and its design is protected.
        </p>
      </section>

      <section className="mt-10 grid md:grid-cols-2 gap-4">
        {principles.map((c) => (
          <div
            key={c.t}
            className="rounded-lg border border-black/10 dark:border-white/15 p-4"
          >
            <div className="font-medium">{c.t}</div>
            <p className="mt-2 text-sm text-black/70 dark:text-white/70">
              {c.d}
            </p>
          </div>
        ))}
      </section>

      <p className="mt-4 text-sm text-black/70 dark:text-white/70 max-w-3xl">
        Why the chair matters: a 2026 Nairobi pilot of imported add-ons
        concluded that donated and hospital-issued chairs are structurally
        unsuitable for powered attachments.{" "}
        <a
          href="https://www.frontiertechhub.org/s/FTHub_D24-Playbook.pdf"
          className={link}
        >
          Frontier Tech Hub playbook
        </a>
      </p>

      <section className="mt-12 space-y-3 max-w-3xl">
        <h2 className="text-xl font-medium">How we work</h2>
        <p className="text-black/80 dark:text-white/80">
          We use AI tools, including Claude, to draft calculations, models,
          wiring diagrams and code. A qualified person checks and signs every
          part that affects safety, and the bench test has the final word. We
          will publish what the tools got right and what they got wrong.
        </p>
      </section>

      <section className="mt-10 space-y-3 max-w-3xl">
        <h2 className="text-xl font-medium">Built with People, for People</h2>
        <p className="text-black/80 dark:text-white/80">
          We are designing with wheelchair users, therapists and local
          workshops. People who take part in our interviews and, once it is
          approved, our study will be reimbursed for their time and travel.
        </p>
        <div className="flex flex-wrap gap-4 text-sm pt-1">
          <Link href="/technical-specs" className={link}>
            Design targets
          </Link>
          <Link href="/#plan" className={link}>
            The 2027 plan
          </Link>
        </div>
      </section>
    </div>
  );
}
