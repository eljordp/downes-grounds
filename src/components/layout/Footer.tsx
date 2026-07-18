import { Link } from "react-router-dom";
import Wordmark from "../ui/Wordmark";

const NAV = [
  { label: "Home", href: "/" },
  { label: "Beans", href: "/beans" },
  { label: "Story", href: "/story" },
  { label: "Wholesale", href: "/wholesale" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="relative bg-[#0f1610] border-t border-[#f0ebe0]/10">
      <div className="w-full px-5 sm:px-6 md:px-10 lg:px-16 py-16 md:py-24">
        <div className="grid gap-12 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-6 lg:col-span-5">
            <Wordmark size="lg" />
            <p className="mt-6 text-[#f0ebe0]/60 text-base max-w-sm leading-relaxed">
              Made in Holualoa, Hawai&apos;i. Grown, milled, and roasted on the Big
              Island.
            </p>
            <p className="mt-6 font-hand text-[#a3623a] text-2xl md:text-3xl leading-tight">
              Grown, milled, and roasted by hand.
            </p>
          </div>

          <div className="md:col-span-3 lg:col-span-3">
            <p className="eyebrow text-[#f0ebe0]/40 mb-5">Visit</p>
            <ul className="space-y-3">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    className="text-[#f0ebe0]/75 hover:text-[#a3623a] transition-colors text-base"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 lg:col-span-4">
            <p className="eyebrow text-[#f0ebe0]/40 mb-5">Reach</p>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:hello@downesgrounds.com"
                  className="text-[#f0ebe0]/75 hover:text-[#a3623a] transition-colors text-base break-words"
                >
                  hello@downesgrounds.com
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com/downesgrounds"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#f0ebe0]/75 hover:text-[#a3623a] transition-colors text-base"
                >
                  @downesgrounds
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 md:mt-24 pt-8 border-t border-[#f0ebe0]/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="eyebrow text-[#f0ebe0]/45">
            &copy; {new Date().getFullYear()} Downes Grounds
          </p>
          <a
            href="https://jdlo.site"
            target="_blank"
            rel="noreferrer"
            className="eyebrow text-[#f0ebe0]/35 hover:text-[#a3623a] transition-colors"
          >
            Site by JDLO AI
          </a>
        </div>
      </div>
    </footer>
  );
}
