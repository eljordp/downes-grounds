import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import PageHero from "../components/ui/PageHero";

type Chapter = {
  eyebrow: string;
  title: string;
  paras: string[];
  image?: string;
  imageAlt?: string;
  bg: "primary" | "alt";
  flip?: boolean;
};

const CHAPTERS: Chapter[] = [
  {
    eyebrow: "01 / The Land",
    title: "Kona hills. Volcanic soil. Rain that falls right.",
    paras: [
      "Our farm sits in the hills above Kona on the western slopes of the Big Island. Deep volcanic loam. Afternoon cloud cover. Elevation that stresses the fruit just right.",
      "It's the terroir that made Kona famous. We didn't invent it. We just tend it.",
    ],
    image: "/images/hawaii.jpg",
    imageAlt: "Big Island coastline near Kona at sunset",
    bg: "primary",
  },
  {
    eyebrow: "02 / The Family",
    title: "Grown by our family. Passed down at the pace of trees.",
    paras: [
      "Our family has been on this land for generations. Coffee is the crop we love — patient, seasonal, honest. Everyone here has picked a cherry, hauled a bag, cleaned the mill.",
      "Aloha isn't a marketing word for us. It's how the farm actually runs.",
    ],
    image: "/images/story-hands.jpg",
    imageAlt: "Hand holding a warm mug of coffee outdoors at sunrise",
    bg: "alt",
    flip: true,
  },
  {
    eyebrow: "03 / The Farm",
    title: "Regenerative. Shade-grown. No pesticides. Ever.",
    paras: [
      "We farm the long way on purpose. Cover cropping, composting, natural pest control. Shade trees over the coffee to slow the ripening and keep the soil alive.",
      "Wet-milled on-site, sun-dried on raised beds, hand-sorted before it ever sees the roaster. Every bag is single-estate — from our trees, our mill, our roaster.",
    ],
    image: "/images/story-process.jpg",
    imageAlt: "Ground coffee, whole beans, and portafilters on a wood board",
    bg: "primary",
  },
  {
    eyebrow: "04 / The Roast",
    title: "Small batches. Air roasted. Cupped every roast.",
    paras: [
      "We roast in small batches to protect the character of the bean. Every roast is cupped and logged before it's cleared for bagging.",
      "Fresh sealed and out the door within 48 hours of roasting. If it's in your hands, it's brand new.",
    ],
    image: "/images/detail-beans.jpg",
    imageAlt: "Macro close-up of freshly roasted Kona coffee beans",
    bg: "alt",
    flip: true,
  },
];

export default function Story() {
  return (
    <>
      <PageHero
        eyebrow="The Story"
        title={
          <>
            Talk story.{" "}
            <span className="italic text-[#f0ebe0]/70">
              From our land to your cup.
            </span>
          </>
        }
        subtitle="A small family farm in the hills above Kona — growing, milling, and roasting our own coffee since we were kids."
        image="/images/hero-story.jpg"
        imageAlt="Coffee beans in a burlap sack lit from above"
        height="large"
      />

      {CHAPTERS.map((ch, i) => (
        <section
          key={ch.eyebrow}
          className={`relative py-24 md:py-40 lg:py-48 overflow-hidden ${
            ch.bg === "primary" ? "bg-[#1a2418]" : "bg-[#241f18]"
          }`}
        >
          <div className="w-full px-5 sm:px-6 md:px-10 lg:px-16">
            <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
              {/* Text */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.9 }}
                className={`lg:col-span-6 ${
                  ch.flip ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <p className="eyebrow text-[#a3623a] mb-6 md:mb-8">
                  {ch.eyebrow}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-[1.05] tracking-tight text-[#f0ebe0]">
                  {ch.title}
                </h2>
                <div className="mt-8 md:mt-12 space-y-6 text-base sm:text-lg md:text-xl leading-relaxed text-[#f0ebe0]/80 max-w-xl">
                  {ch.paras.map((p, j) => (
                    <p key={j}>{p}</p>
                  ))}
                </div>
              </motion.div>

              {/* Image */}
              {ch.image && (
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 1 }}
                  className={`lg:col-span-6 relative grain ${
                    ch.flip ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden">
                    <img
                      src={ch.image}
                      alt={ch.imageAlt ?? ""}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-[#1a2418]/15 mix-blend-multiply" />
                  </div>

                  {i === 0 && (
                    <div className="absolute -bottom-4 -left-2 md:-bottom-6 md:-left-6 bg-[#1a2418] border border-[#f0ebe0]/15 px-5 py-3 md:px-7 md:py-4 max-w-xs">
                      <p className="eyebrow text-[#a3623a] mb-1">The Estate</p>
                      <p className="font-display text-base md:text-lg text-[#f0ebe0] leading-snug">
                        Kona hillside, Big Island of Hawai&apos;i
                      </p>
                    </div>
                  )}
                </motion.div>
              )}
            </div>
          </div>
        </section>
      ))}

      {/* Family sign-off + CTA */}
      <section className="relative bg-[#1a2418] py-24 md:py-32">
        <div className="w-full px-5 sm:px-6 md:px-10 lg:px-16">
          <div className="max-w-4xl mx-auto text-center">
            <p className="font-hand text-[#a3623a] text-4xl sm:text-5xl md:text-6xl leading-tight">
              — the Downes family
            </p>
            <div className="mt-14 md:mt-20">
              <a
                href="mailto:hello@downesgrounds.com?subject=Farm%20visit%20inquiry"
                className="group inline-flex items-center gap-3 border border-[#f0ebe0]/25 hover:border-[#a3623a] hover:text-[#a3623a] text-[#f0ebe0] px-8 py-4 text-sm tracking-widest uppercase transition-colors"
              >
                Visit the Farm
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
              <p className="mt-6 text-[#f0ebe0]/50 text-sm max-w-md mx-auto leading-relaxed">
                By appointment. Email to arrange a walk through the mill and a
                cup on the hill.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
