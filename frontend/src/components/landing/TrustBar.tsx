// Typographic wordmarks — each set in a slightly different voice so the row
// reads like real logos rather than one font repeated ten times.
const COMPANIES: { name: string; cls: string }[] = [
  { name: 'Northwind', cls: 'font-semibold tracking-[-0.04em]' },
  { name: 'ACME CORP', cls: 'lp-mono text-[15px] tracking-[0.18em]' },
  { name: 'Lumen', cls: 'lp-serif text-[26px]' },
  { name: 'vertex', cls: 'font-bold lowercase tracking-[-0.06em]' },
  { name: 'Quantic', cls: 'font-light tracking-[0.04em]' },
  { name: 'HELIO', cls: 'font-semibold tracking-[0.3em] text-[15px]' },
  { name: 'Basecraft', cls: 'lp-serif text-[25px]' },
  { name: 'Nova Labs', cls: 'font-medium tracking-[-0.02em]' },
  { name: 'MERIDIAN', cls: 'lp-mono text-[14px] tracking-[0.24em]' },
  { name: 'orbital', cls: 'font-semibold lowercase tracking-[-0.05em]' },
];

export default function TrustBar() {
  return (
    <section className="border-y border-coal/10">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 grid grid-cols-12 items-center">
        <p className="col-span-12 md:col-span-3 pt-6 md:py-8 lp-label text-stone-500 leading-[1.6] md:pr-6">
          Running revenue at
          <br className="hidden md:block" /> 2,000+ teams
        </p>
        <div className="col-span-12 md:col-span-9 relative overflow-hidden py-8 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="flex w-max lp-marquee hover:[animation-play-state:paused]">
            {[...COMPANIES, ...COMPANIES].map((c, i) => (
              <span
                key={i}
                className={`px-9 text-[21px] text-coal/45 hover:text-coal transition-colors whitespace-nowrap ${c.cls}`}
                aria-hidden={i >= COMPANIES.length}
              >
                {c.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
