import CTAButton from "./CTAButton";

const CTA_LINK = "https://pay.cakto.com.br/36xspjp_721900";

export default function Header() {
  return (
    <header className="section-padding flex flex-col gap-6 border-b border-white/10 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/50 text-xs font-semibold text-gold">
          MTS
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-white">
            Mentoria Trindade Suprema
          </p>
          <p className="text-xs text-white/50">Espaço reservado para logo oficial</p>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <p className="text-xs uppercase tracking-[0.3em] text-white/50">
          Mentoria premium
        </p>
        <CTAButton label="GARANTA SUA VAGA" href={CTA_LINK} />
      </div>
    </header>
  );
}
