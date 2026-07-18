import { motion } from "framer-motion";

const STEPS = [
  {
    n: "01",
    title: "Grow",
    body: "Shade-grown at elevation. Volcanic soil. No pesticides.",
  },
  {
    n: "02",
    title: "Mill",
    body: "Wet-milled on-site. Sun-dried on raised beds.",
  },
  {
    n: "03",
    title: "Roast",
    body: "Small batches. Air roasted. Cupped every roast.",
  },
  {
    n: "04",
    title: "Ship",
    body: "Fresh sealed. Ships within 48 hours of roast.",
  },
];

export default function Process() {
  return (
    <section className="relative bg-[#12211a] py-32 md:py-44 lg:py-52">
      <div className="w-full px-6 md:px-10 lg:px-16">
        <div className="max-w-6xl mx-auto">
          <div className="mb-20 md:mb-28 max-w-3xl">
            <p className="eyebrow text-[#a3623a] mb-10">
              03 &nbsp;/&nbsp; The Process
            </p>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.02] tracking-tight text-[#f0ebe0]">
              Tree to bag,{" "}
              <span className="italic text-[#f0ebe0]/75">
                every step ours.
              </span>
            </h2>
          </div>

          <ol className="relative">
            {/* Vertical rule */}
            <span
              aria-hidden
              className="absolute left-3 md:left-4 top-2 bottom-2 w-px bg-gradient-to-b from-[#a3623a]/60 via-[#4a5c3d]/40 to-transparent"
            />

            {STEPS.map((s, i) => (
              <motion.li
                key={s.n}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, delay: i * 0.1 }}
                className="relative pl-12 md:pl-20 py-10 md:py-14 border-b border-[#f0ebe0]/10 last:border-b-0"
              >
                {/* Dot */}
                <span
                  aria-hidden
                  className="absolute left-2 md:left-3 top-14 md:top-16 w-3 h-3 rounded-full bg-[#a3623a] ring-4 ring-[#12211a]"
                />

                <div className="grid md:grid-cols-12 gap-6 md:gap-10 items-baseline">
                  <p className="md:col-span-2 eyebrow text-[#f0ebe0]/40">
                    Step {s.n}
                  </p>
                  <h3 className="md:col-span-3 font-display text-3xl md:text-4xl lg:text-5xl text-[#f0ebe0] leading-none">
                    {s.title}
                  </h3>
                  <p className="md:col-span-7 text-lg md:text-xl text-[#f0ebe0]/75 leading-relaxed max-w-xl">
                    {s.body}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
