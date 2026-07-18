import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import Wordmark from "../ui/Wordmark";

const NAV = [
  { label: "Home", href: "/" },
  { label: "Beans", href: "/beans" },
  { label: "Story", href: "/story" },
  { label: "Wholesale", href: "/wholesale" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close drawer on route change
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  // Lock body scroll when drawer open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled || open
          ? "backdrop-blur-md bg-[#1a2418]/85 border-b border-[#f0ebe0]/10"
          : "bg-transparent"
      }`}
    >
      <div className="w-full px-5 sm:px-6 md:px-10 lg:px-16 py-4 md:py-6 flex items-center justify-between">
        <Wordmark size="md" />

        <nav className="hidden md:flex items-center gap-8 lg:gap-10">
          {NAV.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              end={item.href === "/"}
              className={({ isActive }) =>
                `eyebrow transition-colors ${
                  isActive
                    ? "text-[#a3623a]"
                    : "text-[#f0ebe0]/75 hover:text-[#a3623a]"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          className="md:hidden text-[#f0ebe0] p-2 -mr-2"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile drawer */}
      <div
        className={`md:hidden fixed inset-x-0 top-[64px] bottom-0 bg-[#0f1610] transition-transform duration-500 ease-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
        aria-hidden={!open}
      >
        <nav className="flex flex-col px-6 pt-16 gap-2">
          {NAV.map((item, i) => (
            <NavLink
              key={item.href}
              to={item.href}
              end={item.href === "/"}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `font-display text-4xl sm:text-5xl leading-none py-4 border-b border-[#f0ebe0]/10 transition-colors ${
                  isActive
                    ? "text-[#a3623a]"
                    : "text-[#f0ebe0]/90 active:text-[#a3623a]"
                }`
              }
              style={{
                transitionDelay: open ? `${i * 50}ms` : "0ms",
              }}
            >
              <span className="italic font-medium">
                {item.label.charAt(0)}
              </span>
              <span className="font-normal">{item.label.slice(1)}</span>
            </NavLink>
          ))}
          <p className="font-hand text-[#a3623a] text-2xl mt-10 opacity-70">
            Aloha from the farm.
          </p>
        </nav>
      </div>
    </header>
  );
}
