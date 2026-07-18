const CREDS = [
  "100% Kona",
  "Single Origin",
  "Family Owned",
  "Regenerative Farm",
  "Milled On-Site",
];

export default function CredentialsStrip() {
  return (
    <section className="relative bg-[#0f1610] border-y border-[#f0ebe0]/10">
      <div className="w-full px-5 sm:px-6 md:px-10 lg:px-16 py-6 md:py-8">
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 md:gap-x-12">
          {CREDS.map((c, i) => (
            <div
              key={c}
              className="flex items-center gap-x-6 md:gap-x-12"
            >
              <span className="eyebrow text-[#f0ebe0]/70 whitespace-nowrap text-[0.65rem] sm:text-[0.72rem]">
                {c}
              </span>
              {i < CREDS.length - 1 && (
                <span
                  aria-hidden
                  className="hidden sm:inline-block w-1 h-1 rounded-full bg-[#a3623a]/70"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
