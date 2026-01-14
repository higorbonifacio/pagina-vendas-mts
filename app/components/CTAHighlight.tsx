import CTAButton from "./CTAButton";

const CTA_LINK = "https://pay.cakto.com.br/36xspjp_721900";

export default function CTAHighlight() {
  return (
    <section className="section-padding">
      <div className="mx-auto max-w-5xl">
        <div className="glass-card flex flex-col items-center gap-6 px-6 py-8 text-center">
          <p className="text-sm uppercase tracking-[0.35em] text-gold">
            Pronto para executar?
          </p>
          <h2 className="text-2xl font-semibold text-white sm:text-3xl">
            Entre para a MTS e tenha acompanhamento real do início ao lucro.
          </h2>
          <CTAButton label="GARANTA SUA VAGA" href={CTA_LINK} />
        </div>
      </div>
    </section>
  );
}
