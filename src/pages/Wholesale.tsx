import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, MapPin, Store } from "lucide-react";
import PageHero from "../components/ui/PageHero";

const MARKETS = [
  {
    day: "Saturday",
    name: "Waimea Town Market",
    time: "7:30 AM – 12 PM",
    note: "Look for the green canopy. Free tasting each week.",
  },
];

export default function Wholesale() {
  const [name, setName] = useState("");
  const [biz, setBiz] = useState("");
  const [msg, setMsg] = useState("");

  const mailto = () => {
    const subject = `Wholesale inquiry — ${biz || name || "Downes Grounds"}`;
    const body = `Name: ${name}\nBusiness: ${biz}\n\n${msg}`;
    return `mailto:hello@downesgrounds.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <>
      <PageHero
        eyebrow="Wholesale"
        title={
          <>
            Serve Downes Grounds{" "}
            <span className="italic text-[#f0ebe0]/70">at your shop.</span>
          </>
        }
        subtitle="Cafes, restaurants, and hotels across Hawai'i Island. Small farm supply — we work with the accounts we can serve well."
        image="/images/hero-wholesale.jpg"
        imageAlt="Espresso machine on a cafe bar"
        height="medium"
      />

      {/* Where to buy — market */}
      <section className="relative bg-[#1a2418] py-24 md:py-40 lg:py-48">
        <div className="w-full px-5 sm:px-6 md:px-10 lg:px-16">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-12 gap-10 md:gap-16 mb-16 md:mb-24">
              <div className="md:col-span-4">
                <p className="eyebrow text-[#a3623a]">Where To Find Us</p>
              </div>
              <div className="md:col-span-8">
                <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-[1.05] tracking-tight text-[#f0ebe0]">
                  Come cup with us{" "}
                  <span className="italic text-[#f0ebe0]/70">
                    on the island.
                  </span>
                </h2>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-12 md:gap-20">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="border-t border-[#f0ebe0]/20 pt-10"
              >
                <div className="flex items-center gap-3 mb-6">
                  <MapPin size={18} className="text-[#a3623a]" />
                  <p className="eyebrow text-[#f0ebe0]/70">Market Schedule</p>
                </div>

                {MARKETS.map((m) => (
                  <div key={m.name} className="mb-8 last:mb-0">
                    <p className="eyebrow text-[#a3623a]/70 mb-2">{m.day}</p>
                    <p className="font-display text-2xl sm:text-3xl md:text-4xl text-[#f0ebe0] leading-tight mb-2">
                      {m.name}
                    </p>
                    <p className="text-[#f0ebe0]/55 text-base md:text-lg">
                      {m.time}
                    </p>
                    <p className="mt-4 text-[#f0ebe0]/60 text-sm md:text-base max-w-sm leading-relaxed">
                      {m.note}
                    </p>
                  </div>
                ))}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="border-t border-[#f0ebe0]/20 pt-10"
              >
                <div className="flex items-center gap-3 mb-6">
                  <Store size={18} className="text-[#a3623a]" />
                  <p className="eyebrow text-[#f0ebe0]/70">Retail Accounts</p>
                </div>
                <p className="font-display text-2xl sm:text-3xl md:text-4xl text-[#f0ebe0] leading-tight mb-4">
                  Growing our roster in 2026.
                </p>
                <p className="text-[#f0ebe0]/70 text-base md:text-lg leading-relaxed max-w-md">
                  We're rolling out to cafes and restaurants across Hawai&apos;i
                  Island this year. Get in touch to be one of the first.
                </p>
                <p className="mt-6 font-hand text-[#a3623a] text-2xl">
                  we hand-pick our partners.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Wholesale inquiry form */}
      <section className="relative bg-[#241f18] py-24 md:py-40 lg:py-48">
        <div className="w-full px-5 sm:px-6 md:px-10 lg:px-16">
          <div className="max-w-4xl mx-auto">
            <div className="mb-14 md:mb-20">
              <p className="eyebrow text-[#a3623a] mb-6">Inquiries</p>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-[1.05] tracking-tight text-[#f0ebe0]">
                Tell us about your shop.
              </h2>
              <p className="mt-6 md:mt-8 text-base sm:text-lg text-[#f0ebe0]/70 max-w-xl leading-relaxed">
                Send a note and we'll get back with pricing, samples, and next
                steps.
              </p>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                window.location.href = mailto();
              }}
              className="space-y-8 md:space-y-10"
            >
              <div>
                <label
                  htmlFor="name"
                  className="eyebrow text-[#f0ebe0]/50 block mb-3"
                >
                  Your name
                </label>
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full bg-transparent border-b border-[#f0ebe0]/25 focus:border-[#a3623a] outline-none text-lg md:text-xl text-[#f0ebe0] py-3 transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="biz"
                  className="eyebrow text-[#f0ebe0]/50 block mb-3"
                >
                  Business
                </label>
                <input
                  id="biz"
                  type="text"
                  value={biz}
                  onChange={(e) => setBiz(e.target.value)}
                  required
                  className="w-full bg-transparent border-b border-[#f0ebe0]/25 focus:border-[#a3623a] outline-none text-lg md:text-xl text-[#f0ebe0] py-3 transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="msg"
                  className="eyebrow text-[#f0ebe0]/50 block mb-3"
                >
                  Message
                </label>
                <textarea
                  id="msg"
                  value={msg}
                  onChange={(e) => setMsg(e.target.value)}
                  required
                  rows={4}
                  className="w-full bg-transparent border-b border-[#f0ebe0]/25 focus:border-[#a3623a] outline-none text-lg text-[#f0ebe0] py-3 transition-colors resize-none"
                />
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  className="group inline-flex items-center gap-3 bg-[#a3623a] hover:bg-[#8f5230] text-[#f0ebe0] px-8 py-4 text-sm tracking-widest uppercase transition-colors w-full sm:w-auto justify-center"
                >
                  Send Inquiry
                  <ArrowUpRight
                    size={16}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </button>
                <p className="mt-4 text-sm text-[#f0ebe0]/45">
                  Or write us directly at{" "}
                  <a
                    href="mailto:hello@downesgrounds.com"
                    className="text-[#a3623a] hover:text-[#f0ebe0] transition-colors"
                  >
                    hello@downesgrounds.com
                  </a>
                </p>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
