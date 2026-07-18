import { motion } from "framer-motion";
import type { ReactNode } from "react";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  image: string;
  imageAlt: string;
  height?: "full" | "large" | "medium";
  align?: "left" | "center";
  children?: ReactNode;
};

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
  imageAlt,
  height = "large",
  align = "left",
  children,
}: Props) {
  const heightClass =
    height === "full"
      ? "min-h-[100svh]"
      : height === "large"
      ? "min-h-[80svh] md:min-h-[85svh]"
      : "min-h-[60svh] md:min-h-[65svh]";

  const alignWrap = align === "center" ? "items-center text-center" : "";
  const contentAlign =
    align === "center" ? "mx-auto text-center" : "max-w-5xl";

  return (
    <section
      className={`relative w-full overflow-hidden grain ${heightClass}`}
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={image}
          alt={imageAlt}
          className="w-full h-full object-cover"
          loading="eager"
          fetchPriority="high"
        />
        {/* Warm dark wash */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#1a2418]/70 via-[#1a2418]/60 to-[#1a2418]" />
        <div className="absolute inset-0 bg-[#241f18]/25 mix-blend-multiply" />
      </div>

      <div
        className={`relative z-10 w-full px-5 sm:px-6 md:px-10 lg:px-16 pt-36 md:pt-48 pb-20 md:pb-28 ${heightClass} flex flex-col justify-end`}
      >
        <div className={`flex flex-col ${alignWrap}`}>
          <div className={contentAlign}>
            {eyebrow && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="eyebrow text-[#f0ebe0]/70 mb-6 md:mb-8"
              >
                {eyebrow}
              </motion.p>
            )}
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="font-display text-[#f0ebe0] leading-[1] tracking-[-0.02em] font-normal text-[2.6rem] sm:text-5xl md:text-6xl lg:text-7xl xl:text-[6rem]"
            >
              {title}
            </motion.h1>
            {subtitle && (
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.4 }}
                className="mt-6 md:mt-10 max-w-xl text-[#f0ebe0]/80 text-base sm:text-lg md:text-xl leading-relaxed"
              >
                {subtitle}
              </motion.p>
            )}
            {children && (
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.55 }}
                className="mt-10 md:mt-14"
              >
                {children}
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
