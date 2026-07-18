export default function Footer() {
  return (
    <footer className="bg-[#0c1712] border-t border-[#f0ebe0]/10">
      <div className="w-full px-6 md:px-10 lg:px-16 py-14 md:py-20">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-10">
          <div>
            <p className="font-display text-3xl md:text-4xl leading-none">
              <span className="italic font-medium">Downes</span>{" "}
              <span className="font-normal">Grounds</span>
            </p>
            <p className="mt-4 text-[#f0ebe0]/60 text-sm max-w-sm leading-relaxed">
              Made in Waimea, Hawai&apos;i. Grown, milled, and roasted on the
              Big Island.
            </p>
          </div>
          <div className="flex flex-col md:items-end gap-3">
            <p className="eyebrow text-[#f0ebe0]/50">
              &copy; {new Date().getFullYear()} Downes Grounds
            </p>
            <p className="eyebrow text-[#f0ebe0]/35">
              Site by JDLO &middot; Demo
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
