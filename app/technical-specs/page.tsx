import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Design Targets — Tusonge",
  description:
    "Design targets for Tusonge's first prototype. Not yet tested; measured figures will be published as bench tests run.",
  alternates: { canonical: "/technical-specs" },
};

const targets = [
  {
    item: "Motor",
    target: "Brushless hub motor, 250–350 W",
    note: "Bench tests will choose between a geared and a gearless hub",
  },
  {
    item: "Wheel",
    target: "12- to 16-inch pneumatic tyre",
    note: "The kerb test decides the size",
  },
  {
    item: "Battery",
    target:
      "New lithium iron phosphate (LiFePO4) pack, 38.4 V, 12–15 Ah (about 460–580 Wh), with its own battery management system",
    note: "No reclaimed cells in any unit a person rides",
  },
  {
    item: "Speed",
    target: "6 km/h forward and 3 km/h in reverse for first rides",
    note: "Limited in the controller",
  },
  {
    item: "Slope",
    target: "About 6° on dry tarmac; about 3° in the wet",
    note: "Calculated estimates: tyre grip, not motor power, is the limit",
  },
  {
    item: "Kerb",
    target: "About 4 cm, head-on, with a 16-inch wheel",
    note: "Estimate",
  },
  {
    item: "Range",
    target: "17–28 km on rough ground",
    note: "Estimate, to be measured",
  },
  {
    item: "Weight",
    target: "About 18 kg",
    note: "Estimate",
  },
  {
    item: "Frame",
    target: "Welded steel for every load-bearing part",
    note: "Signed off by a qualified engineer before anyone rides",
  },
  {
    item: "Brakes",
    target: "Mechanical brake that works without power, with a parking lock",
    note: "",
  },
  {
    item: "Safety",
    target:
      "The motor stops on command and on any lost signal; anti-tip wheels on test units",
    note: "",
  },
  {
    item: "Chairs",
    target:
      "Designed first around one well-tested host chair; the list of chairs it fits will follow measurements",
    note: "",
  },
  {
    item: "Standards",
    target:
      "Tests follow the methods of the ISO 7176 wheelchair standards, which Kenya has adopted",
    note: "Not certified",
  },
];

export default function TechnicalSpecsPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-12">
      <h1 className="text-3xl font-semibold tracking-tight">
        Design Targets for the First Prototype
      </h1>

      <p className="mt-4 text-black/80 dark:text-white/80">
        These are targets for a prototype that is still being built. None of
        them has been tested yet. Bench tests in early 2027 will settle the
        motor and the wheel, and we will publish measured figures as we get
        them. The unit is not certified or registered, and it is not for sale.
      </p>

      <div className="mt-8 overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <caption className="sr-only">Design targets and their status</caption>
          <thead>
            <tr className="text-left border-b border-black/15 dark:border-white/20">
              <th scope="col" className="py-2 pr-4 font-medium">
                Item
              </th>
              <th scope="col" className="py-2 pr-4 font-medium">
                Target
              </th>
              <th scope="col" className="py-2 font-medium">
                Status
              </th>
            </tr>
          </thead>
          <tbody>
            {targets.map((t) => (
              <tr
                key={t.item}
                className="align-top border-b border-black/10 dark:border-white/15"
              >
                <th scope="row" className="py-2 pr-4 font-medium text-left">
                  {t.item}
                </th>
                <td className="py-2 pr-4 text-black/80 dark:text-white/80">
                  {t.target}
                </td>
                <td className="py-2 text-black/60 dark:text-white/60">
                  {t.note}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
