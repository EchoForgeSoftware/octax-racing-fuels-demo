import Link from "next/link";
import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { Reveal } from "@/components/anim/Reveal";
import { Marquee } from "@/components/anim/Marquee";
import { HomeProducts } from "@/components/HomeProducts";
import { categories, productsInCategory } from "@/lib/products";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  ...buildMetadata({
    path: "/",
    title: "Ethanol, Methanol & Octane Booster",
    description:
      "OCTA Performance: OCTA-X ethanol, OCTA-M methanol and OCTA-BOOST octane booster for performance use, with online ordering and delivery.",
  }),
  title: {
    absolute: "OCTA Performance | Fuel the Addiction",
  },
};

const ticker = ["Fuel the addiction", "OCTA-X Ethanol", "OCTA-M Methanol 99.9%", "OCTA-BOOST", "UN 1170 · UN 1230", "Fresh by batch"];

const props = [
  { n: "01", h: "Fresh by batch", b: "Every pack is marked with a manufacture date and batch number so we can guarantee freshness and consistent quality. No old stock leaves despatch." },
  { n: "02", h: "Performance-grade purity", b: "OCTA-X is high-purity ethanol and OCTA-M is 99.9% methanol. What goes in the can is what your engine expects." },
  { n: "03", h: "Ready-to-use sizes", b: "OCTA-X and OCTA-M in 25 L and 210 L, OCTA-BOOST in 5 L, OCTA-SHOT and OCTA-TORQUE in 500 mL: buy exactly what your build or workshop needs." },
  { n: "04", h: "Collect or delivery", b: "Collect for free in Boksburg, or we deliver ourselves on bigger orders in the East Rand. Courier anywhere else is quoted on request." },
];

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* The products, right under the hero */}
      <section id="products" className="scroll-mt-24 border-b-2 border-ink bg-paper-2">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="kicker text-flare">Order online</p>
              <h2 className="mt-3 font-display text-[clamp(2rem,6vw,4rem)]">Pick your fuel</h2>
            </div>
            <Link href="/shop/" className="kicker border-b-2 border-ink pb-1 hover:text-flare">All products &rarr;</Link>
          </div>
          <HomeProducts />
        </div>
      </section>

      {/* Ticker */}
      <div className="border-b-2 border-ink bg-ink py-3">
        <Marquee duration={24}>
          {ticker.map((t) => (
            <span key={t} className="mx-6 inline-flex items-center gap-6 font-display text-xl uppercase text-paper">
              {t}
              <span className="h-2.5 w-2.5 rotate-45 bg-lime" />
            </span>
          ))}
        </Marquee>
      </div>

      {/* Categories as editorial rows */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="kicker text-flare">The range</p>
            <h2 className="mt-3 font-display text-[clamp(2rem,6vw,4rem)]">Shop by category</h2>
          </div>
          <Link href="/shop/" className="kicker border-b-2 border-ink pb-1 hover:text-flare">All products &rarr;</Link>
        </Reveal>

        <div className="mt-10 border-t-2 border-ink">
          {categories.map((c, i) => (
            <Reveal key={c.slug} self>
              <Link
                href={`/shop/?category=${c.slug}`}
                className="group grid grid-cols-[auto_1fr_auto] items-center gap-4 border-b-2 border-ink py-6 transition-colors hover:bg-ink hover:text-paper sm:gap-8 sm:py-8"
              >
                <span className="font-mono text-sm text-muted group-hover:text-lime">0{i + 1}</span>
                <div>
                  <h3 className="font-display text-[clamp(1.6rem,5vw,3.2rem)] leading-none">{c.name}</h3>
                  <p className="mt-2 max-w-lg text-sm text-muted group-hover:text-paper/70">{c.blurb}</p>
                </div>
                <span className="font-mono text-xs uppercase tracking-wider text-muted group-hover:text-lime">
                  {productsInCategory(c.slug).length} item{productsInCategory(c.slug).length === 1 ? "" : "s"}<span className="ml-3 inline-block transition-transform group-hover:translate-x-1">&rarr;</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Value props */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="grid gap-px border-2 border-ink bg-ink sm:grid-cols-2 lg:grid-cols-4">
          {props.map((p) => (
            <Reveal key={p.n} self className="bg-paper p-8">
              <span className="text-outline font-display text-6xl">{p.n}</span>
              <h3 className="mt-4 font-display text-2xl">{p.h}</h3>
              <p className="mt-3 text-sm text-muted">{p.b}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA band */}
      <section data-flush-footer className="relative overflow-hidden border-t-2 border-ink bg-lime">
        <div className="mx-auto max-w-7xl px-4 py-20 text-center sm:px-6">
          <Reveal self>
            <h2 className="mx-auto max-w-3xl font-display text-[clamp(2rem,7vw,5rem)] text-ink">Not sure which fuel your build needs?</h2>
            <p className="mx-auto mt-5 max-w-xl text-ink-soft">
              Read the selection guide, or get in touch and we will point you to the right
              blend for your engine and class.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Link href="/information/" className="border-2 border-ink bg-ink px-7 py-3.5 font-display uppercase text-paper transition-colors hover:bg-paper hover:text-ink">
                Selection guide
              </Link>
              <Link href="/contact/" className="border-2 border-ink px-7 py-3.5 font-display uppercase text-ink transition-colors hover:bg-ink hover:text-lime">
                Contact us
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
