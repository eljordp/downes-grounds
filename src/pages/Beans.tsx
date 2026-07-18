import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import PageHero from "../components/ui/PageHero";

type Bean = {
  name: string;
  price: string;
  size: string;
  roast: string;
  notes: string;
  brew: string;
};

const BEANS: Bean[] = [
  {
    name: "Estate Reserve",
    price: "$32",
    size: "12 oz",
    roast: "Medium Dark",
    notes: "Full body. Dark chocolate. Ripe stone fruit.",
    brew: "Best as pour-over. 18g coffee : 300g water. 4 min.",
  },
  {
    name: "Peaberry Kona",
    price: "$38",
    size: "12 oz",
    roast: "Medium",
    notes: "Rare. Concentrated. Bright.",
    brew: "Best as espresso or Aeropress.",
  },
  {
    name: "Medium Roast",
    price: "$28",
    size: "12 oz",
    roast: "Medium",
    notes: "Balanced. Caramel. Baker's cocoa.",
    brew: "Great daily drip.",
  },
  {
    name: "Dark Roast",
    price: "$28",
    size: "12 oz",
    roast: "Dark",
    notes: "Full bodied. Smoky. Deep.",
    brew: "Best as espresso or French press.",
  },
];

const BREW = [
  {
    method: "Pour-Over",
    body: "18g coffee to 300g water. Bloom 30s. Total brew 4 min. Bright and clean.",
  },
  {
    method: "French Press",
    body: "30g coffee to 500g water. Steep 4 min. Full body, deep aroma.",
  },
  {
    method: "Espresso",
    body: "18g dose, 36g yield, 25–30s. Chocolate crema, ripe finish.",
  },
];

export default function Beans() {
  return (
    <>
      <PageHero
        eyebrow="The Coffee"
        title={
          <>
            The Coffee.{" "}
            <span className="italic text-[#f0ebe0]/70">
              Grown, milled, roasted on-site.
            </span>
          </>
        }
        subtitle="Every bag single-estate. Roasted the week you order and shipped fresh."
        image="/images/hero-beans.jpg"
        imageAlt="Close-up of freshly roasted Kona coffee beans"
        height="medium"
      />

      {/* Bean list */}
      <section className="relative bg-[#1a2418] py-24 md:py-40 lg:py-48">
        <div className="w-full px-5 sm:px-6 md:px-10 lg:px-16">
          <div className="max-w-7xl mx-auto">
            <div className="border-t border-[#f0ebe0]/15">
              {BEANS.map((b, i) => (
                <motion.div
                  key={b.name}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.7, delay: i * 0.06 }}
                  className="group border-b border-[#f0ebe0]/15 py-10 md:py-16"
                >
                  <div className="grid md:grid-cols-12 gap-6 md:gap-10 items-start">
                    {/* Number + roast */}
                    <div className="md:col-span-2 flex md:block items-baseline gap-4">
                      <p className="eyebrow text-[#a3623a]/80">
                        No. 0{i + 1}
                      </p>
                      <p className="eyebrow text-[#f0ebe0]/40 md:mt-2">
                        {b.roast}
                      </p>
                    </div>

                    {/* Name + notes + brew */}
                    <div className="md:col-span-7">
                      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] leading-[1.05] tracking-tight text-[#f0ebe0]">
                        {b.name}
                      </h2>
                      <p className="mt-4 md:mt-5 text-[#f0ebe0]/75 text-base md:text-lg leading-relaxed">
                        {b.notes}
                      </p>
                      <p className="mt-4 text-[#f0ebe0]/50 text-sm md:text-base leading-relaxed italic">
                        {b.brew}
                      </p>
                    </div>

                    {/* Price */}
                    <div className="md:col-span-3 md:text-right">
                      <div className="flex md:block items-baseline gap-3">
                        <span className="font-display text-3xl md:text-4xl text-[#f0ebe0]">
                          {b.price}
                        </span>
                        <span className="eyebrow text-[#f0ebe0]/50 md:block md:mt-2">
                          {b.size}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <p className="mt-16 md:mt-20 text-[#f0ebe0]/50 text-sm md:text-base max-w-lg leading-relaxed">
              Whole bean or ground on request. Ships within 48 hours of the
              roast date, wherever you are in the US.
            </p>
          </div>
        </div>
      </section>

      {/* How we brew ours */}
      <section className="relative bg-[#241f18] py-24 md:py-40 lg:py-48">
        <div className="w-full px-5 sm:px-6 md:px-10 lg:px-16">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-12 gap-8 md:gap-16 mb-16 md:mb-24">
              <div className="md:col-span-4">
                <p className="eyebrow text-[#a3623a]">Brewing Notes</p>
                <p className="font-hand text-[#a3623a] text-2xl md:text-3xl mt-4">
                  the way we drink it
                </p>
              </div>
              <div className="md:col-span-8">
                <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-[1.05] tracking-tight text-[#f0ebe0]">
                  How we brew ours.
                </h2>
              </div>
            </div>

            <div className="grid gap-10 md:gap-14">
              {BREW.map((b, i) => (
                <motion.div
                  key={b.method}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.6, delay: i * 0.08 }}
                  className="border-t border-[#f0ebe0]/15 pt-8 md:pt-10 grid md:grid-cols-12 gap-4 md:gap-10"
                >
                  <p className="md:col-span-3 font-display text-2xl md:text-3xl text-[#f0ebe0]">
                    {b.method}
                  </p>
                  <p className="md:col-span-9 text-[#f0ebe0]/75 text-base md:text-lg leading-relaxed max-w-3xl">
                    {b.body}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Shop CTA */}
      <section className="relative bg-[#1a2418] py-24 md:py-32">
        <div className="w-full px-5 sm:px-6 md:px-10 lg:px-16">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl leading-tight text-[#f0ebe0]">
              Order a bag.{" "}
              <span className="italic text-[#f0ebe0]/70">
                Roasted the week you order.
              </span>
            </h2>
            <div className="mt-10 md:mt-14 flex flex-col sm:flex-row items-center justify-center gap-5 sm:gap-8">
              <a
                href="mailto:hello@downesgrounds.com?subject=Order%20from%20Downes%20Grounds"
                className="group inline-flex items-center gap-3 bg-[#a3623a] hover:bg-[#8f5230] text-[#f0ebe0] px-8 py-4 text-sm tracking-widest uppercase transition-colors w-full sm:w-auto justify-center"
              >
                Order by Email
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
              <Link
                to="/story"
                className="eyebrow text-[#f0ebe0]/75 hover:text-[#f0ebe0] transition-colors border-b border-[#f0ebe0]/20 hover:border-[#a3623a] pb-1"
              >
                Read Our Story
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
