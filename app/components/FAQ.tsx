const faqs = [
  {
    question: "Preciso aparecer?",
    answer:
      "Não é obrigatório. A MTS trabalha estratégias que podem ser aplicadas com ou sem exposição direta."
  },
  {
    question: "Funciona para iniciantes?",
    answer:
      "Sim. Desde que você esteja disposto a seguir o método e executar com consistência."
  },
  {
    question: "Quanto tempo de acesso?",
    answer:
      "O acesso é vitalício, incluindo atualizações e novas aulas."
  },
  {
    question: "Tem suporte?",
    answer:
      "Sim. Suporte rápido e direcionado para manter a execução no ritmo certo."
  },
  {
    question: "Como funciona a garantia?",
    answer:
      "Você tem 7 dias para avaliar a mentoria. Se não fizer sentido, é só solicitar o reembolso."
  }
];

export default function FAQ() {
  return (
    <section className="section-padding bg-charcoal">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.35em] text-gold">FAQ</p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
            Dúvidas rápidas, respostas diretas.
          </h2>
        </div>
        <div className="mt-10 space-y-4">
          {faqs.map((faq) => (
            <div key={faq.question} className="glass-card px-6 py-5">
              <h3 className="text-base font-semibold text-gold">{faq.question}</h3>
              <p className="mt-3 text-sm text-white/70">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
