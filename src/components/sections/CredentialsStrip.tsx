const CREDS = [
  "100% Kona",
  "Single Origin",
  "Family Owned",
  "Regenerative Farm",
  "Milled On-Site",
];

export default function CredentialsStrip() {
  return (
    <section className="relative bg-[#0c1712] border-y border-[#f0ebe0]/10">
      <div className="w-full px-6 md:px-10 lg:px-16 py-8 md:py-10">
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 md:gap-x-14">
          {CREDS.map((c, i) => (
            <div key={c} className="flex items-center gap-x-8 md:gap-x-14">
              <span className="eyebrow text-[#f0ebe0]/70 whitespace-nowrap">
                {c}
              </span>
              {i < CREDS.length - 1 && (
                <span
                  aria-hidden
                  className="hidden md:inline-block w-1 h-1 rounded-full bg-[#a3623a]/70"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
