"use client";

import { useEffect, useState } from "react";

const modules = [
  "Introdução à MTS",
  "Avisos & Atualizações",
  "Pilares de Vendas",
  "Vitrine de Produtos",
  "Criação de Infoprodutos",
  "Nichos White & Black",
  "Agentes de IA",
  "Introdução ao Tráfego Orgânico",
  "Perfil Dark",
  "Tráfego no TikTok",
  "Tráfego no Instagram",
  "Monetize com YouTube Shorts"
];

const AUTOPLAY_INTERVAL = 3200;

export default function ModulesCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % modules.length);
    }, AUTOPLAY_INTERVAL);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="section-padding">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.35em] text-gold">Módulos</p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
            Autoplay constante para manter sua evolução.
          </h2>
        </div>
        <div className="mt-10 overflow-hidden">
          <div
            className="flex transition-transform duration-700 ease-out"
            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
          >
            {modules.map((module) => (
              <div key={module} className="w-full flex-shrink-0 px-2">
                <div className="glass-card flex h-40 items-center justify-center px-6 text-center text-lg font-medium text-white/90">
                  {module}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-6 flex justify-center gap-2">
          {modules.map((module, index) => (
            <button
              key={module}
              type="button"
              aria-label={`Ir para o módulo ${module}`}
              onClick={() => setActiveIndex(index)}
              className={`h-2 w-8 rounded-full transition ${
                index === activeIndex ? "bg-gold" : "bg-white/20"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
