import CTAButton from "./CTAButton";

const CTA_LINK = "https://pay.cakto.com.br/36xspjp_721900";

const highlights = [
  "Aulas gravadas + mais de 100 aulas em HD",
  "Mentorias ao vivo e calls gravadas",
  "Grupo estratégico no WhatsApp",
  "Área de membros exclusiva",
  "Acesso vitalício e garantia de 7 dias"
];

export default function FinalOffer() {
  return (
    <section className="section-padding gold-gradient">
      <div className="mx-auto max-w-5xl">
        <div className="glass-card px-6 py-10 text-center">
          <p className="text-xs uppercase tracking-[0.35em] text-black">
            Última chamada
          </p>
          <h2 className="mt-4 text-3xl font-semibold text-black sm:text-4xl">
            Garanta sua vaga e entre para a Mentoria Trindade Suprema.
          </h2>
          <p className="mt-4 text-sm text-black/70">
            Estrutura completa, acesso vitalício e garantia de 7 dias para garantir sua
            decisão com segurança.
          </p>
          <ul className="mt-6 space-y-3 text-sm text-black/80">
            {highlights.map((item) => (
              <li key={item} className="flex items-center justify-center gap-3">
                <span className="h-2 w-2 rounded-full bg-black" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <CTAButton label="FINALIZAR INSCRIÇÃO" href={CTA_LINK} />
          </div>
        </div>
      </div>
    </section>
  );
}
