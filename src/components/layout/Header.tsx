import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const NAV = [
  { label: "Beans", href: "#coffee" },
  { label: "Story", href: "#farm" },
  { label: "Visit", href: "#find" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "backdrop-blur-md bg-[#12211a]/80 border-b border-[#f0ebe0]/10"
          : "bg-transparent"
      }`}
    >
      <div className="w-full px-6 md:px-10 lg:px-16 py-5 md:py-6 flex items-center justify-between">
        <a
          href="#top"
          className="font-display text-[#f0ebe0] text-xl md:text-2xl tracking-tight leading-none"
          aria-label="Downes Grounds"
        >
          <span className="italic font-medium">Downes</span>{" "}
          <span className="font-normal">Grounds</span>
        </a>

        <nav className="hidden md:flex items-center gap-10">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="eyebrow text-[#f0ebe0]/75 hover:text-[#a3623a] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="md:hidden text-[#f0ebe0] p-1"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile drawer */}
      <div
        className={`md:hidden overflow-hidden transition-[max-height] duration-500 ease-out bg-[#0c1712] border-t border-[#f0ebe0]/10 ${
          open ? "max-h-96" : "max-h-0"
        }`}
      >
        <nav className="flex flex-col px-6 py-6 gap-5">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="eyebrow text-[#f0ebe0]/85 hover:text-[#a3623a]"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
