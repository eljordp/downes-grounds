import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

// Warm atmospheric coffee cherry / farm imagery (placeholder — Unsplash)
const HERO_IMG =
  "https://images.unsplash.com/photo-1580933073521-dc51f22c6c7f?auto=format&fit=crop&w=2400&q=80";

export default function Hero() {
  return (
    <section id="top" className="relative min-h-[100svh] w-full overflow-hidden grain">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={HERO_IMG}
          alt="Kona coffee farm at elevation"
          className="w-full h-full object-cover"
          loading="eager"
        />
        {/* Warm color grade + dark wash */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#12211a]/70 via-[#12211a]/55 to-[#12211a]" />
        <div className="absolute inset-0 bg-[#a3623a]/10 mix-blend-multiply" />
      </div>

      <div className="relative z-10 w-full px-6 md:px-10 lg:px-16 pt-40 md:pt-48 pb-24 md:pb-32 min-h-[100svh] flex flex-col justify-between">
        <div className="max-w-6xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="eyebrow text-[#f0ebe0]/70 mb-8 md:mb-10"
          >
            Kona, Hawai&apos;i &nbsp;&middot;&nbsp; Est. Big Island
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.25 }}
            className="font-display text-[#f0ebe0] text-[3rem] leading-[0.98] sm:text-6xl md:text-7xl lg:text-[6.5rem] xl:text-[7.5rem] font-normal tracking-[-0.02em]"
          >
            <span className="block">Kona-Grown.</span>
            <span className="block italic font-medium text-[#f0ebe0]">
              Mill-Roasted.
            </span>
            <span className="block">
              On the{" "}
              <span className="italic font-medium text-[#a3623a]">
                Big Island.
              </span>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.55 }}
            className="mt-10 md:mt-14 max-w-xl text-[#f0ebe0]/80 text-lg md:text-xl leading-relaxed"
          >
            A regenerative Kona coffee farm and mill in the hills of the Big
            Island. Family owned. Single estate. Roasted small.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.75 }}
          className="mt-16 md:mt-0 flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-10"
        >
          <a
            href="#coffee"
            className="group inline-flex items-center gap-3 bg-[#a3623a] hover:bg-[#8f5230] text-[#f0ebe0] px-8 py-4 text-sm tracking-widest uppercase transition-colors"
          >
            Shop Coffee
            <ArrowUpRight
              size={16}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
          <a
            href="#farm"
            className="eyebrow text-[#f0ebe0]/70 hover:text-[#f0ebe0] transition-colors border-b border-[#f0ebe0]/20 hover:border-[#a3623a] pb-1"
          >
            Read Our Story
          </a>
        </motion.div>
      </div>

      {/* Bottom scroll hint */}
      <div className="absolute bottom-6 right-6 md:right-16 z-10 hidden md:flex flex-col items-center gap-3">
        <span className="eyebrow text-[#f0ebe0]/50 [writing-mode:vertical-rl] rotate-180">
          Scroll
        </span>
        <div className="w-px h-16 bg-gradient-to-b from-[#f0ebe0]/40 to-transparent" />
      </div>
    </section>
  );
}
