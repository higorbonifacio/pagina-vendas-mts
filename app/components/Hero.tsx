import CTAButton from "./CTAButton";

const CTA_LINK = "https://pay.cakto.com.br/36xspjp_721900";

export default function Hero() {
  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 opacity-40">
        <div className="absolute -top-20 right-0 h-72 w-72 rounded-full bg-gold/20 blur-3xl" />
        <div className="absolute bottom-10 left-0 h-80 w-80 rounded-full bg-gold/10 blur-3xl" />
      </div>
      <div className="relative mx-auto flex max-w-5xl flex-col gap-10 text-center">
        <div className="mx-auto inline-flex items-center gap-3 rounded-full border border-gold/40 px-5 py-2 text-xs uppercase tracking-[0.35em] text-gold">
          Mentoria Trindade Suprema
        </div>
        <div className="space-y-6">
          <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
            Execute com método e acompanhamento para construir vendas consistentes no
            digital.
          </h1>
          <p className="text-base text-white/70 sm:text-lg">
            Não é curso. É mentoria com direção estratégica, rotina de execução e suporte
            ativo para quem está pronto para operar no nível certo.
          </p>
        </div>
        <div className="flex flex-col items-center gap-4">
          <CTAButton label="GARANTA SUA VAGA" href={CTA_LINK} />
          <p className="text-xs uppercase tracking-[0.3em] text-white/50">
            Vagas limitadas · Acesso vitalício
          </p>
        </div>
      </div>
    </section>
  );
}
