import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative bg-[#12211a] py-32 md:py-44 lg:py-52"
    >
      <div className="w-full px-6 md:px-10 lg:px-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-12 gap-12 md:gap-20 items-end">
            <div className="md:col-span-7">
              <p className="eyebrow text-[#a3623a] mb-10">
                05 &nbsp;/&nbsp; Order &amp; Contact
              </p>
              <h2 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[1] tracking-tight text-[#f0ebe0]">
                Say aloha.{" "}
                <span className="italic text-[#f0ebe0]/70">
                  Coffee ships nationwide.
                </span>
              </h2>
            </div>
            <div className="md:col-span-5">
              <p className="text-lg md:text-xl text-[#f0ebe0]/75 leading-relaxed max-w-md">
                Domestic US shipping on every bag. Wholesale inquiries welcome.
                Custom labels for cafes and restaurants available.
              </p>
            </div>
          </div>

          <div className="mt-20 md:mt-28 grid md:grid-cols-3 gap-10 md:gap-14 border-t border-[#f0ebe0]/15 pt-16 md:pt-20">
            <motion.a
              href="mailto:hello@downesgrounds.com"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="group block"
            >
              <p className="eyebrow text-[#f0ebe0]/50 mb-4">Email</p>
              <p className="font-display text-2xl md:text-3xl text-[#f0ebe0] group-hover:text-[#a3623a] transition-colors">
                hello@downesgrounds.com
              </p>
              <span className="mt-4 inline-flex items-center gap-2 eyebrow text-[#f0ebe0]/50 group-hover:text-[#a3623a] transition-colors">
                Write us <ArrowUpRight size={14} />
              </span>
            </motion.a>

            <motion.a
              href="https://instagram.com/downesgrounds"
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="group block"
            >
              <p className="eyebrow text-[#f0ebe0]/50 mb-4">Instagram</p>
              <p className="font-display text-2xl md:text-3xl text-[#f0ebe0] group-hover:text-[#a3623a] transition-colors">
                @downesgrounds
              </p>
              <span className="mt-4 inline-flex items-center gap-2 eyebrow text-[#f0ebe0]/50 group-hover:text-[#a3623a] transition-colors">
                Follow along <ArrowUpRight size={14} />
              </span>
            </motion.a>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <p className="eyebrow text-[#f0ebe0]/50 mb-4">Shipping</p>
              <p className="font-display text-2xl md:text-3xl text-[#f0ebe0] leading-tight">
                Ships domestic US
              </p>
              <p className="mt-4 text-sm text-[#f0ebe0]/55 leading-relaxed max-w-xs">
                Roasted the week you order. Fresh sealed and out within 48
                hours.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
