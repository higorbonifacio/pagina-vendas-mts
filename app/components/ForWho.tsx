const forWho = [
  "Quer executar com método e direção clara",
  "Busca acompanhamento de verdade",
  "Está pronto para investir em consistência",
  "Quer acelerar vendas com processo"
];

const notForWho = [
  "Busca atalhos ou promessas mágicas",
  "Não quer aplicar o que aprende",
  "Prefere consumir conteúdo sem rotina",
  "Não aceita feedback direto"
];

export default function ForWho() {
  return (
    <section className="section-padding bg-charcoal">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.35em] text-gold">
            Para quem é
          </p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
            “A MTS procura executores, não curiosos.”
          </h2>
        </div>
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <div className="glass-card px-6 py-8">
            <h3 className="text-lg font-semibold text-gold">Para quem é</h3>
            <ul className="mt-4 space-y-3 text-sm text-white/75">
              {forWho.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-1 h-2 w-2 rounded-full bg-gold" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="glass-card px-6 py-8">
            <h3 className="text-lg font-semibold text-gold">Para quem não é</h3>
            <ul className="mt-4 space-y-3 text-sm text-white/75">
              {notForWho.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-1 h-2 w-2 rounded-full bg-white/20" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
