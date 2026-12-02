import type { ComponentType } from "react";

import {
  IlustracaoMinutos,
  IlustracaoOnde,
  IlustracaoPlaneje,
  IlustracaoTempo,
} from "@/components/rural/BeneficiosIlustracoes";

interface CardBeneficio {
  readonly Ilustracao: ComponentType;
  readonly titulo: string;
  readonly texto: string;
}

const CARDS: readonly CardBeneficio[] = [
  {
    Ilustracao: IlustracaoPlaneje,
    titulo: "Planeje com visão profissional",
    texto:
      "Pare de tentar adivinhar o que fazer com seu terreno. Agora você segue projetos prontos com divisão estratégica.",
  },
  {
    Ilustracao: IlustracaoOnde,
    titulo: "Saiba onde colocar cada coisa",
    texto:
      "Casa, cultivo, animais, irrigação… tudo já posicionado para melhor fluxo e aproveitamento.",
  },
  {
    Ilustracao: IlustracaoTempo,
    titulo: "Pare de perder tempo",
    texto:
      "Sem erro, sem tentativa, sem desperdício. Projetos com medidas reais para aplicação direta.",
  },
  {
    Ilustracao: IlustracaoMinutos,
    titulo: "Comece em minutos",
    texto:
      "Abra o projeto e aplique direto no seu terreno. Receba tudo na hora no WhatsApp e e-mail.",
  },
];

export function Beneficios() {
  return (
    <section className="bg-tf-bg px-4 py-16 font-sans">
      <div className="mx-auto max-w-6xl text-center">
        <span className="inline-block rounded-full bg-tf-pill px-4 py-1.5 font-display text-[11px] font-bold tracking-[0.12em] text-tf-title">
          A TRANSFORMAÇÃO
        </span>
        <h2 className="mx-auto mt-4 max-w-xl font-display text-3xl font-extrabold leading-tight text-tf-title sm:text-4xl md:text-5xl">
          O que vai mudar na sua propriedade
        </h2>
        <p className="mt-3 text-sm text-tf-text sm:text-base">
          Chega de improvisar: aqui você executa com clareza.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-5 text-left sm:grid-cols-2 lg:grid-cols-4">
          {CARDS.map(({ Ilustracao, titulo, texto }, i) => (
            <article
              key={titulo}
              className="overflow-hidden rounded-2xl border border-tf-pill bg-card"
            >
              <div className="h-36 bg-tf-soft">
                <Ilustracao />
              </div>
              <div className="p-5">
                <span className="inline-block rounded-md bg-tf-gold/25 px-2 py-0.5 font-display text-xs font-bold text-tf-title">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold leading-snug text-tf-title">
                  {titulo}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-tf-text">{texto}</p>
              </div>
            </article>
          ))}
        </div>

        <a
          href="#precos"
          className="mt-10 inline-flex h-12 items-center justify-center rounded-full bg-tf-gold px-8 font-display text-sm font-extrabold tracking-wide text-tf-title shadow-cta transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tf-title"
        >
          QUERO MEU PROJETO AGORA
        </a>
        <p className="mt-3 text-xs text-tf-text">+100 projetos · Medidas reais · Acesso vitalício</p>
      </div>
    </section>
  );
}
