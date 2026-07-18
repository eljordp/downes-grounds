import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import PageHero from "../components/ui/PageHero";
import CredentialsStrip from "../components/ui/CredentialsStrip";

const FEATURED = [
  {
    name: "Estate Reserve",
    notes: "Full body. Dark chocolate. Ripe stone fruit.",
    price: "$32",
  },
  {
    name: "Peaberry Kona",
    notes: "Rare. Concentrated. Bright.",
    price: "$38",
  },
  {
    name: "Medium Roast",
    notes: "Balanced. Caramel. Baker's cocoa.",
    price: "$28",
  },
];

export default function Home() {
  return (
    <>
      <PageHero
        eyebrow="Kona, Hawai'i · Est. Big Island"
        title={
          <>
            <span className="block">Kona-Grown.</span>
            <span className="block italic font-medium">Mill-Roasted.</span>
            <span className="block">
              On the{" "}
              <span className="italic font-medium text-[#a3623a]">
                Big Island.
              </span>
            </span>
          </>
        }
        subtitle="A regenerative Kona coffee farm and on-site mill in the hills of the Big Island. Grown by our family. Milled by hand. Roasted small-batch."
        image="/images/hero-home.jpg"
        imageAlt="Warm cups of coffee resting among tropical greenery"
        height="full"
      >
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 sm:gap-8">
          <Link
            to="/beans"
            className="group inline-flex items-center gap-3 bg-[#a3623a] hover:bg-[#8f5230] text-[#f0ebe0] px-7 sm:px-9 py-4 text-sm tracking-widest uppercase transition-colors w-full sm:w-auto justify-center sm:justify-start"
          >
            Shop the Farm
            <ArrowUpRight
              size={16}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
          <Link
            to="/story"
            className="eyebrow text-[#f0ebe0]/75 hover:text-[#f0ebe0] transition-colors border-b border-[#f0ebe0]/20 hover:border-[#a3623a] pb-1"
          >
            Visit the Farm
          </Link>
        </div>
      </PageHero>

      <CredentialsStrip />

      {/* Brief pitch */}
      <section className="relative bg-[#1a2418] py-24 md:py-40 lg:py-48">
        <div className="w-full px-5 sm:px-6 md:px-10 lg:px-16">
          <div className="max-w-5xl mx-auto text-center">
            <p className="font-hand text-[#a3623a] text-3xl md:text-4xl mb-6">
              — a small family farm
            </p>
            <p className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-[1.25] text-[#f0ebe0]/90 tracking-tight">
              A regenerative Kona coffee farm and on-site mill in the hills of
              the Big Island.{" "}
              <span className="italic text-[#f0ebe0]/65">
                Grown by our family. Milled by hand. Roasted small-batch.
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* Featured beans */}
      <section className="relative bg-[#241f18] py-24 md:py-40 lg:py-48">
        <div className="w-full px-5 sm:px-6 md:px-10 lg:px-16">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-12 gap-8 md:gap-16 mb-16 md:mb-24">
              <div className="md:col-span-4">
                <p className="eyebrow text-[#a3623a]">01 / The Coffee</p>
              </div>
              <div className="md:col-span-8">
                <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-[1.05] tracking-tight text-[#f0ebe0]">
                  Four roasts. One farm.{" "}
                  <span className="italic text-[#f0ebe0]/65">
                    Every bag single-estate.
                  </span>
                </h2>
              </div>
            </div>

            {/* Hairline-divided single-column list (NOT a card grid) */}
            <div className="border-t border-[#f0ebe0]/15">
              {FEATURED.map((b, i) => (
                <motion.div
                  key={b.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.6, delay: i * 0.08 }}
                  className="border-b border-[#f0ebe0]/15 py-8 md:py-12"
                >
                  <div className="grid md:grid-cols-12 gap-4 md:gap-10 items-baseline">
                    <p className="md:col-span-1 eyebrow text-[#a3623a]/80">
                      No. 0{i + 1}
                    </p>
                    <h3 className="md:col-span-4 font-display text-2xl sm:text-3xl md:text-4xl leading-tight text-[#f0ebe0]">
                      {b.name}
                    </h3>
                    <p className="md:col-span-5 text-[#f0ebe0]/70 text-base md:text-lg leading-relaxed">
                      {b.notes}
                    </p>
                    <div className="md:col-span-2 md:text-right">
                      <span className="font-display text-xl md:text-2xl text-[#f0ebe0]">
                        {b.price}
                      </span>
                      <span className="eyebrow text-[#f0ebe0]/50 ml-2">
                        12 oz
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-12 md:mt-16">
              <Link
                to="/beans"
                className="group inline-flex items-center gap-3 eyebrow text-[#a3623a] hover:text-[#f0ebe0] transition-colors border-b border-[#a3623a]/40 hover:border-[#f0ebe0] pb-1"
              >
                See All Beans
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Farm preview */}
      <section className="relative bg-[#1a2418] py-24 md:py-40 lg:py-48 overflow-hidden">
        <div className="w-full px-5 sm:px-6 md:px-10 lg:px-16">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9 }}
              className="lg:col-span-6 order-2 lg:order-1"
            >
              <p className="eyebrow text-[#a3623a] mb-6">02 / The Farm</p>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-[1.05] tracking-tight text-[#f0ebe0]">
                Grown at elevation.{" "}
                <span className="italic text-[#f0ebe0]/70">
                  Milled by hand.
                </span>
              </h2>
              <p className="mt-8 md:mt-10 text-lg md:text-xl text-[#f0ebe0]/75 leading-relaxed max-w-xl">
                Volcanic soil. Shade-grown at elevation. Wet-milled on-site
                and sun-dried on raised beds. Every bag single-estate.
              </p>
              <Link
                to="/story"
                className="group mt-10 md:mt-12 inline-flex items-center gap-3 eyebrow text-[#a3623a] hover:text-[#f0ebe0] transition-colors border-b border-[#a3623a]/40 hover:border-[#f0ebe0] pb-1"
              >
                Read our story
                <ArrowUpRight size={14} />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="lg:col-span-6 order-1 lg:order-2 relative grain"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <img
                  src="/images/story-hands.jpg"
                  alt="Hand holding a steaming mug of coffee outdoors"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-[#1a2418]/15 mix-blend-multiply" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Where to find + wholesale teaser */}
      <section className="relative bg-[#241f18] py-24 md:py-40 lg:py-48">
        <div className="w-full px-5 sm:px-6 md:px-10 lg:px-16">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-14 md:gap-20">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="border-t border-[#f0ebe0]/20 pt-10"
              >
                <p className="eyebrow text-[#a3623a] mb-6">Find Us</p>
                <p className="font-display text-3xl sm:text-4xl md:text-5xl text-[#f0ebe0] leading-tight mb-4">
                  Saturdays in Waimea
                </p>
                <p className="text-[#f0ebe0]/70 text-lg leading-relaxed">
                  Waimea Town Market · 7:30 AM &ndash; 12 PM. Free tasting each
                  week.
                </p>
                <Link
                  to="/wholesale"
                  className="group mt-8 inline-flex items-center gap-3 eyebrow text-[#a3623a] hover:text-[#f0ebe0] transition-colors border-b border-[#a3623a]/40 hover:border-[#f0ebe0] pb-1"
                >
                  Full Schedule
                  <ArrowUpRight size={14} />
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="border-t border-[#f0ebe0]/20 pt-10"
              >
                <p className="eyebrow text-[#a3623a] mb-6">Wholesale</p>
                <p className="font-display text-3xl sm:text-4xl md:text-5xl text-[#f0ebe0] leading-tight mb-4">
                  Serve it at your shop.
                </p>
                <p className="text-[#f0ebe0]/70 text-lg leading-relaxed">
                  Cafes, restaurants, and hotels across Hawai&apos;i Island.
                </p>
                <Link
                  to="/wholesale"
                  className="group mt-8 inline-flex items-center gap-3 eyebrow text-[#a3623a] hover:text-[#f0ebe0] transition-colors border-b border-[#a3623a]/40 hover:border-[#f0ebe0] pb-1"
                >
                  Wholesale Inquiries
                  <ArrowUpRight size={14} />
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
