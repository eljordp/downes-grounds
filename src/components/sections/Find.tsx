import { motion } from "framer-motion";
import { MapPin, Store } from "lucide-react";

const FIND_IMG =
  "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1800&q=80";

export default function Find() {
  return (
    <section
      id="find"
      className="relative bg-[#0c1712] py-32 md:py-44 lg:py-52 overflow-hidden"
    >
      {/* Background image full-bleed with heavy wash */}
      <div className="absolute inset-0">
        <img
          src={FIND_IMG}
          alt=""
          aria-hidden
          className="w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0c1712] via-[#0c1712]/85 to-[#0c1712]" />
      </div>

      <div className="relative w-full px-6 md:px-10 lg:px-16">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-3xl mb-20 md:mb-28">
            <p className="eyebrow text-[#a3623a] mb-10">
              04 &nbsp;/&nbsp; Where To Find Us
            </p>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.02] tracking-tight text-[#f0ebe0]">
              Come cup with us{" "}
              <span className="italic text-[#f0ebe0]/75">
                on the island.
              </span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12 md:gap-16">
            {/* Market */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="border-t border-[#f0ebe0]/20 pt-10"
            >
              <div className="flex items-center gap-3 mb-8">
                <MapPin size={18} className="text-[#a3623a]" />
                <p className="eyebrow text-[#f0ebe0]/70">Farmers Market</p>
              </div>
              <p className="font-display text-3xl md:text-4xl lg:text-5xl text-[#f0ebe0] leading-tight mb-6">
                Saturdays in Waimea
              </p>
              <div className="space-y-2 text-[#f0ebe0]/75 text-lg leading-relaxed">
                <p>Waimea Town Market</p>
                <p className="text-[#f0ebe0]/55">7:30 AM &ndash; 12 PM</p>
              </div>
              <p className="mt-10 text-sm text-[#f0ebe0]/50 max-w-sm leading-relaxed">
                Look for the green canopy. Free tasting each week. Whole bean
                and ground both available at the stand.
              </p>
            </motion.div>

            {/* Wholesale */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="border-t border-[#f0ebe0]/20 pt-10"
            >
              <div className="flex items-center gap-3 mb-8">
                <Store size={18} className="text-[#a3623a]" />
                <p className="eyebrow text-[#f0ebe0]/70">Wholesale</p>
              </div>
              <p className="font-display text-3xl md:text-4xl lg:text-5xl text-[#f0ebe0] leading-tight mb-6">
                Cafes across Hawai&apos;i Island
              </p>
              <p className="text-[#f0ebe0]/75 text-lg leading-relaxed max-w-md">
                Serving cafes and restaurants across the Big Island. Email for
                current wholesale stock and pricing.
              </p>
              <a
                href="#contact"
                className="mt-10 inline-flex items-center gap-3 eyebrow text-[#a3623a] hover:text-[#f0ebe0] transition-colors border-b border-[#a3623a]/40 hover:border-[#f0ebe0] pb-1"
              >
                Wholesale Inquiries
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
