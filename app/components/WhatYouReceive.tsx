const items = [
  "Aulas gravadas",
  "Mentorias ao vivo",
  "Grupo de alunos no WhatsApp",
  "Área de membros exclusiva",
  "Acesso vitalício",
  "Garantia de 7 dias",
  "Mais de 100 aulas em HD"
];

export default function WhatYouReceive() {
  return (
    <section className="section-padding bg-charcoal">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col gap-4 text-center">
          <p className="text-xs uppercase tracking-[0.35em] text-gold">O que você recebe</p>
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">
            Estrutura completa para acelerar execução.
          </h2>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {items.map((item) => (
            <div
              key={item}
              className="glass-card flex items-center gap-4 px-6 py-5 text-sm text-white/80"
            >
              <span className="h-2 w-2 rounded-full bg-gold" aria-hidden="true" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
