const COMPANIES = [
  'Northwind', 'Acme Corp', 'Lumen', 'Vertex', 'Quantic',
  'Helio', 'Basecraft', 'Nova Labs', 'Meridian', 'Orbital',
];

export default function TrustBar() {
  return (
    <section className="py-14 border-y border-slate-100 bg-white/50">
      <p className="text-center text-xs font-medium uppercase tracking-widest text-slate-400">
        Trusted by revenue teams at fast-growing companies
      </p>

      {/* Fading marquee */}
      <div className="relative mt-8 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <div className="flex w-max animate-marquee gap-16 pr-16">
          {[...COMPANIES, ...COMPANIES].map((c, i) => (
            <span
              key={i}
              className="text-xl font-semibold text-slate-300 whitespace-nowrap tracking-tight select-none"
            >
              {c}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
