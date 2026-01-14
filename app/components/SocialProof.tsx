const placeholders = [
  "Resultado fundador #01",
  "Resultado fundador #02",
  "Resultado aluno #01",
  "Resultado aluno #02"
];

export default function SocialProof() {
  return (
    <section className="section-padding bg-charcoal">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.35em] text-gold">Prova social</p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
            Resultados reais sustentados por método.
          </h2>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {placeholders.map((item) => (
            <div
              key={item}
              className="glass-card flex h-44 items-center justify-center border-dashed px-6 text-center text-sm text-white/60"
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
