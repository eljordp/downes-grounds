import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

type Bean = {
  name: string;
  notes: string;
  price: string;
  size: string;
  roast: string;
};

const BEANS: Bean[] = [
  {
    name: "Estate Reserve",
    notes: "Full body. Dark chocolate. Ripe stone fruit.",
    price: "$32",
    size: "12 oz",
    roast: "Medium Dark",
  },
  {
    name: "Peaberry Kona",
    notes: "Rare. Concentrated. Bright.",
    price: "$38",
    size: "12 oz",
    roast: "Medium",
  },
  {
    name: "Medium Roast",
    notes: "Balanced. Caramel. Baker's cocoa.",
    price: "$28",
    size: "12 oz",
    roast: "Medium",
  },
  {
    name: "Dark Roast",
    notes: "Full bodied. Smoky. Deep.",
    price: "$28",
    size: "12 oz",
    roast: "Dark",
  },
];

export default function Coffee() {
  return (
    <section
      id="coffee"
      className="relative bg-[#12211a] py-32 md:py-44 lg:py-52"
    >
      <div className="w-full px-6 md:px-10 lg:px-16">
        {/* Header */}
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-12 gap-10 md:gap-20 mb-20 md:mb-28">
            <div className="md:col-span-4">
              <p className="eyebrow text-[#a3623a]">01 &nbsp;/&nbsp; The Coffee</p>
            </div>
            <div className="md:col-span-8">
              <h2 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.02] tracking-tight text-[#f0ebe0]">
                Four roasts. One farm.{" "}
                <span className="italic text-[#f0ebe0]/70">
                  Every bag single-estate.
                </span>
              </h2>
            </div>
          </div>

          {/* Editorial list */}
          <div className="border-t border-[#f0ebe0]/15">
            {BEANS.map((b, i) => (
              <motion.a
                key={b.name}
                href="#"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, delay: i * 0.08 }}
                className="group block border-b border-[#f0ebe0]/15 py-10 md:py-14 hover:bg-[#0c1712] transition-colors -mx-4 px-4 md:mx-0 md:px-0"
              >
                <div className="grid md:grid-cols-12 gap-6 md:gap-10 items-baseline">
                  {/* Index + roast */}
                  <div className="md:col-span-2 flex md:block items-baseline gap-4">
                    <p className="eyebrow text-[#a3623a]/80">
                      No. 0{i + 1}
                    </p>
                    <p className="eyebrow text-[#f0ebe0]/40 md:mt-2">
                      {b.roast}
                    </p>
                  </div>

                  {/* Name */}
                  <div className="md:col-span-4">
                    <h3 className="font-display text-3xl md:text-4xl lg:text-5xl leading-[1.05] tracking-tight text-[#f0ebe0] group-hover:text-[#a3623a] transition-colors">
                      {b.name}
                    </h3>
                  </div>

                  {/* Notes */}
                  <div className="md:col-span-4">
                    <p className="text-[#f0ebe0]/75 text-base md:text-lg leading-relaxed">
                      {b.notes}
                    </p>
                  </div>

                  {/* Price with leader dots */}
                  <div className="md:col-span-2">
                    <div className="flex items-baseline md:justify-end">
                      <span className="hidden md:inline leader-dots" />
                      <span className="font-display text-2xl md:text-3xl text-[#f0ebe0]">
                        {b.price}
                      </span>
                      <span className="eyebrow text-[#f0ebe0]/50 ml-3">
                        {b.size}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>

          <div className="mt-16 md:mt-20 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <p className="text-[#f0ebe0]/50 text-sm max-w-md leading-relaxed">
              Roasted the week you order. Ships within 48 hours of the roast
              date. Whole bean or ground on request.
            </p>
            <a
              href="#"
              className="group inline-flex items-center gap-3 border border-[#f0ebe0]/20 hover:border-[#a3623a] hover:text-[#a3623a] text-[#f0ebe0] px-8 py-4 text-sm tracking-widest uppercase transition-colors"
            >
              Shop All Beans
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
