import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import PageHero from "../components/ui/PageHero";

const ITEMS = [
  {
    label: "Email",
    value: "hello@downesgrounds.com",
    href: "mailto:hello@downesgrounds.com",
    note: "Fastest way to reach us. We usually reply the same day.",
  },
  {
    label: "Instagram",
    value: "@downesgrounds",
    href: "https://instagram.com/downesgrounds",
    note: "Roast days, farm updates, market schedule.",
  },
  {
    label: "Shipping",
    value: "Domestic US",
    href: "",
    note: "Roasted the week you order. Ships within 48 hours of the roast.",
  },
  {
    label: "Farm Visits",
    value: "By appointment",
    href: "mailto:hello@downesgrounds.com?subject=Farm%20visit%20inquiry",
    note: "Walk the mill. Cup on the hill. Email to arrange.",
  },
];

export default function Contact() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Talk story.{" "}
            <span className="italic text-[#f0ebe0]/70">Say aloha.</span>
          </>
        }
        subtitle="A small farm answering our own email. We'd rather hear from you than a form."
        image="/images/community.jpg"
        imageAlt="Three friends toasting coffee cups together"
        height="medium"
      />

      <section className="relative bg-[#1a2418] py-24 md:py-40 lg:py-48">
        <div className="w-full px-5 sm:px-6 md:px-10 lg:px-16">
          <div className="max-w-6xl mx-auto">
            <div className="border-t border-[#f0ebe0]/15">
              {ITEMS.map((it, i) => {
                const inner = (
                  <div className="grid md:grid-cols-12 gap-4 md:gap-10 items-start">
                    <p className="md:col-span-3 eyebrow text-[#a3623a]/80">
                      {it.label}
                    </p>
                    <div className="md:col-span-6">
                      <p className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-[#f0ebe0] leading-tight break-words">
                        {it.value}
                      </p>
                    </div>
                    <div className="md:col-span-3">
                      <p className="text-[#f0ebe0]/60 text-sm md:text-base leading-relaxed">
                        {it.note}
                      </p>
                    </div>
                  </div>
                );

                return (
                  <motion.div
                    key={it.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.7, delay: i * 0.08 }}
                    className="border-b border-[#f0ebe0]/15"
                  >
                    {it.href ? (
                      <a
                        href={it.href}
                        target={
                          it.href.startsWith("http") ? "_blank" : undefined
                        }
                        rel={
                          it.href.startsWith("http") ? "noreferrer" : undefined
                        }
                        className="block py-10 md:py-14 group hover:bg-[#0f1610]/40 -mx-4 px-4 md:mx-0 md:px-0 transition-colors"
                      >
                        {inner}
                      </a>
                    ) : (
                      <div className="py-10 md:py-14">{inner}</div>
                    )}
                  </motion.div>
                );
              })}
            </div>

            <div className="mt-20 md:mt-32 max-w-3xl">
              <p className="font-hand text-[#a3623a] text-3xl sm:text-4xl md:text-5xl leading-tight">
                mahalo for stopping by.
              </p>
              <p className="mt-8 text-lg md:text-xl text-[#f0ebe0]/70 leading-relaxed">
                We keep this small on purpose. If you're reaching out, someone
                in the family is reading it.
              </p>
              <a
                href="mailto:hello@downesgrounds.com"
                className="group mt-10 inline-flex items-center gap-3 border border-[#f0ebe0]/25 hover:border-[#a3623a] hover:text-[#a3623a] text-[#f0ebe0] px-8 py-4 text-sm tracking-widest uppercase transition-colors"
              >
                Send Us a Note
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
