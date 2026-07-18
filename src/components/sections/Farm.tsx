import { motion } from "framer-motion";

const FARM_IMG =
  "https://images.unsplash.com/photo-1611854779393-1b2da9d400fe?auto=format&fit=crop&w=1800&q=80";

export default function Farm() {
  return (
    <section
      id="farm"
      className="relative bg-[#0c1712] py-32 md:py-44 lg:py-52 overflow-hidden"
    >
      <div className="w-full px-6 md:px-10 lg:px-16">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-16 lg:gap-20 items-center">
          {/* Text */}
          <div className="lg:col-span-6 lg:pr-8">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="eyebrow text-[#a3623a] mb-10"
            >
              02 &nbsp;/&nbsp; The Farm
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.1 }}
              className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-[4.5rem] leading-[1.02] tracking-tight text-[#f0ebe0]"
            >
              Grown at elevation.{" "}
              <span className="italic text-[#f0ebe0]/75">
                Milled by hand.
              </span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.25 }}
              className="mt-12 md:mt-16 space-y-8 text-lg md:text-xl text-[#f0ebe0]/80 leading-relaxed max-w-xl"
            >
              <p>
                A regenerative Kona coffee farm and on-site mill in the hills of
                the Big Island. Grown at elevation. Milled by hand. Roasted
                small-batch.
              </p>
              <p>
                Every bag is single-estate. From our trees, our mill, our
                roaster.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-14 md:mt-20 grid grid-cols-2 gap-x-8 gap-y-10 max-w-md"
            >
              <div>
                <p className="font-display text-4xl md:text-5xl text-[#a3623a]">
                  100%
                </p>
                <p className="eyebrow text-[#f0ebe0]/60 mt-3">Kona Grown</p>
              </div>
              <div>
                <p className="font-display text-4xl md:text-5xl text-[#a3623a]">
                  1
                </p>
                <p className="eyebrow text-[#f0ebe0]/60 mt-3">Estate, One Mill</p>
              </div>
            </motion.div>
          </div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden">
              <img
                src={FARM_IMG}
                alt="Kona coffee cherries on the branch"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-[#12211a]/20 mix-blend-multiply" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0c1712]/50 via-transparent to-transparent" />
            </div>

            <div className="absolute -bottom-4 -left-4 md:-bottom-6 md:-left-6 bg-[#12211a] border border-[#f0ebe0]/15 px-6 py-4 md:px-8 md:py-5 max-w-xs">
              <p className="eyebrow text-[#a3623a] mb-2">The Estate</p>
              <p className="font-display text-lg md:text-xl text-[#f0ebe0] leading-snug">
                Kona hillside, Big Island of Hawai&apos;i
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
