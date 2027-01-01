import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About — Tusonge",
  description: "Our mission, values, and leadership — why Tusonge matters.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-12">
      <h1 className="text-3xl font-semibold tracking-tight">About Tusonge</h1>
      <section className="mt-6 space-y-4">
        <h2 className="text-xl font-medium">Our Mission</h2>
        <p>
          Vision: A Kenya where mobility barriers don't limit human potential.
        </p>
        <p>
          Mission: We develop affordable, sustainable wheelchair mobility solutions through innovative engineering, community partnership, and environmental responsibility.
        </p>
        <ul className="list-disc pl-5 text-sm text-black/80 dark:text-white/80">
          <li>Innovation: Engineering for Kenyan chairs and Kenyan roads</li>
          <li>Dignity: Respecting the autonomy and expertise of disabled communities</li>
          <li>Openness: Documenting the build in public, including what fails</li>
          <li>Sustainability: Designing for repair and for responsible battery take-back</li>
          <li>Community: Co-creating with users, not for them</li>
          <li>Accessibility: Making independence affordable and available</li>
        </ul>
      </section>

      <section className="mt-10 space-y-3">
        <h2 className="text-xl font-medium">Why Tusonge Matters</h2>
        <p>
          Power add-ons already exist, but the best-known models are made abroad, cost from several hundred to several thousand US dollars by the time they reach Nairobi, and are rarely designed around the chairs and roads most Kenyans use.
          We are designing one in Kenya, around measured Kenyan chairs, to be repaired with parts local workshops can get. We will publish a price only when the device is registered and ready to sell.
        </p>
        <p>
          Mobility touches work and income, safety, the environment and household costs. We will measure these in our study rather than assume them.
        </p>
      </section>

      <section className="mt-10 space-y-3">
        <h2 className="text-xl font-medium">Leadership</h2>
        <p>
          Oliver Wainaina, Founder & CEO — Engineering background with a proven track record in social innovation (creator of Sauti Salama).
          Combines technical expertise with deep understanding of systemic barriers facing vulnerable communities.
        </p>
        <p className="text-sm text-black/70 dark:text-white/70">Advisory structure (in development): Disability rights advocates, technical experts, healthcare professionals, business/finance, and legal/regulatory experts.</p>
      </section>
    </div>
  );
}

