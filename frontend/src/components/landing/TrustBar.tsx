import Reveal from './Reveal';

const COMPANIES = [
  'Northwind', 'Acme Corp', 'Lumen', 'Vertex', 'Quantic',
  'Helio', 'Basecraft', 'Nova Labs', 'Meridian', 'Orbital',
];

export default function TrustBar() {
  return (
    <section className="py-16">
      <Reveal>
        <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
          Trusted by revenue teams at fast-growing companies
        </p>
      </Reveal>

      {/* Fading marquee */}
      <div className="relative mt-10 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_14%,black_86%,transparent)]">
        <div className="flex w-max animate-marquee gap-16 pr-16">
          {[...COMPANIES, ...COMPANIES].map((c, i) => (
            <span
              key={i}
              className="text-xl font-semibold text-slate-300 whitespace-nowrap tracking-tight select-none transition-colors hover:text-slate-400"
            >
              {c}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
