import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Support — Tusonge",
  description:
    "How to help Tusonge build its first prototype: workshops, therapists, wheelchair users' organisations, funders and volunteers.",
  alternates: { canonical: "/support" },
};

const asks = [
  {
    t: "Workshops and engineers",
    d: "Welding, machining and test witnessing in Nairobi, as paid work under written terms. Qualified mechanical and electrical engineers to review and sign safety-critical parts.",
  },
  {
    t: "Therapists",
    d: "Registered occupational therapists and physiotherapists to advise on rider screening now and, once approvals are in place, to supervise study sessions.",
  },
  {
    t: "Wheelchair users and their organisations",
    d: "Paid interviews about daily trips, chairs and what a powered add-on would need to do. We are not offering devices or places in a trial.",
  },
  {
    t: "Funders and programmes",
    d: "Grants, prizes and accelerators for prototype-stage assistive technology.",
  },
  {
    t: "Suppliers",
    d: "Quotes and in-kind parts for the bench rig: motors, controllers, batteries with their test documents, and steel. We credit every supplier in our build log.",
  },
  {
    t: "Volunteers",
    d: "Filming, editing, writing and research for the build log.",
  },
];

export default function SupportPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
      <h1 className="text-3xl font-semibold tracking-tight">Support Tusonge</h1>

      <section className="mt-6 grid md:grid-cols-3 gap-8 items-start">
        <div className="md:col-span-2 space-y-5">
          <h2 className="text-xl font-medium">
            Back bold ideas that move people
          </h2>
          <p className="text-black/75 dark:text-white/75">
            We are at the start of the build. The most useful help right now
            is skills, access and introductions.
          </p>
          <div className="grid sm:grid-cols-2 gap-3">
            {asks.map((a) => (
              <div
                key={a.t}
                className="rounded-lg border border-black/10 dark:border-white/15 p-4"
              >
                <div className="font-medium">{a.t}</div>
                <div className="mt-1 text-sm text-black/70 dark:text-white/70">
                  {a.d}
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href="mailto:partnerships@tusonge.co.ke"
              className="inline-flex items-center rounded-md bg-foreground text-background px-4 py-2 text-sm font-medium hover:opacity-90"
            >
              Partner with us
            </Link>
            <Link
              href="mailto:volunteers@tusonge.co.ke"
              className="inline-flex items-center rounded-md border border-black/15 dark:border-white/20 px-4 py-2 text-sm font-medium hover:bg-black/5 dark:hover:bg-white/10"
            >
              Volunteer
            </Link>
          </div>
        </div>

        <div className="rounded-lg border border-black/10 dark:border-white/15 p-5 space-y-3">
          <h2 className="font-medium">Donations</h2>
          <p className="text-sm text-black/70 dark:text-white/70">
            We are not taking donations yet, because Tusonge is still being
            registered as a company. When we open a fund, it will run through
            a public platform and we will report how the money is spent.
          </p>
          <p className="text-sm text-black/70 dark:text-white/70">
            A gift will never buy a device or a place in a study.
          </p>
          <Link
            href="mailto:donations@tusonge.co.ke"
            className="inline-block text-sm underline underline-offset-4 hover:opacity-80"
          >
            Ask to be told when donations open
          </Link>
        </div>
      </section>
    </div>
  );
}
