const points = [
  {
    title: "Mentoria ≠ curso",
    description:
      "Estratégia aplicada ao seu cenário com ajustes constantes e metas reais."
  },
  {
    title: "Acompanhamento real",
    description: "Check-ins, correções e direcionamento para manter ritmo."
  },
  {
    title: "Suporte rápido",
    description: "Respostas diretas para destravar o que impede sua execução."
  },
  {
    title: "Suporte VIP",
    description: "Prioridade no atendimento para acelerar as decisões críticas."
  },
  {
    title: "Calls ao vivo gravadas",
    description: "Revisite cada análise, correção e plano estratégico."
  }
];

export default function WhyDifferent() {
  return (
    <section className="section-padding">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.35em] text-gold">
            Por que a MTS é diferente?
          </p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
            Uma estrutura pensada para gerar execução diária.
          </h2>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {points.map((point) => (
            <div key={point.title} className="glass-card px-6 py-6">
              <h3 className="text-lg font-semibold text-gold">{point.title}</h3>
              <p className="mt-3 text-sm text-white/70">{point.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
