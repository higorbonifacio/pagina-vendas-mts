const values = [
  { label: "Aulas gravadas", value: "R$997" },
  { label: "Mentorias ao vivo", value: "R$1.497" },
  { label: "Comunidade", value: "R$497" }
];

export default function ValueAnchoring() {
  return (
    <section className="section-padding">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.35em] text-gold">Ancoragem</p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
            Tudo o que compõe a entrega premium da MTS.
          </h2>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {values.map((value) => (
            <div key={value.label} className="glass-card px-6 py-6 text-center">
              <p className="text-sm text-white/70">{value.label}</p>
              <p className="mt-3 text-2xl font-semibold text-gold">{value.value}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 glass-card px-6 py-8 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-white/60">Total</p>
          <p className="mt-2 text-3xl font-semibold text-white">R$2.991</p>
          <div className="mt-6 space-y-2">
            <p className="text-lg text-white/80">Hoje por</p>
            <p className="text-4xl font-semibold text-gold">R$197,00 à vista</p>
            <p className="text-sm text-white/60">
              ou parcelamento em até 12x diretamente no checkout.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
