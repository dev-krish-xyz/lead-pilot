// Typographic wordmarks, each set in its own voice so the row reads like real
// logos rather than one font repeated. Static and ruled, like a spec sheet:
// nothing scrolls on its own.
const COMPANIES: { name: string; cls: string }[] = [
  { name: 'Northwind', cls: 'font-semibold tracking-[-0.03em]' },
  { name: 'ACME CORP', cls: 'lp-mono text-[15px] tracking-[0.16em]' },
  { name: 'Lumen', cls: 'font-light tracking-[0.08em] [font-stretch:125%]' },
  { name: 'vertex', cls: 'font-bold lowercase tracking-[-0.05em]' },
  { name: 'QUANTIC', cls: 'font-semibold tracking-[0.04em] [font-stretch:70%] text-[24px]' },
  { name: 'HELIO', cls: 'font-medium tracking-[0.3em] text-[15px]' },
  { name: 'Basecraft', cls: 'font-extrabold tracking-[-0.04em] [font-stretch:85%]' },
  { name: 'Nova Labs', cls: 'font-normal tracking-[-0.01em]' },
  { name: 'MERIDIAN', cls: 'lp-mono text-[14px] tracking-[0.22em]' },
  { name: 'orbital', cls: 'font-semibold lowercase tracking-[-0.04em] [font-stretch:115%]' },
];

export default function TrustBar() {
  return (
    <section className="border-y border-coal/10" aria-label="Customers">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 grid grid-cols-12 gap-x-6">
        <p className="col-span-12 lg:col-span-3 pt-7 lg:py-9 text-[15px] leading-snug text-coal/75 lg:pr-6">
          Running revenue at 2,000+ inbound&#8209;led teams.
        </p>
        <ul className="col-span-12 lg:col-span-9 grid grid-cols-2 sm:grid-cols-5 py-4 lg:py-0">
          {COMPANIES.map((c) => (
            <li
              key={c.name}
              className={`flex items-center h-16 lg:h-[76px] text-[21px] text-coal/70 whitespace-nowrap ${c.cls}`}
            >
              {c.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
