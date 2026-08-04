import { Reveal } from "@/components/ui/Reveal";
import { manifestoWords } from "@/lib/site-data";

export function Manifesto() {
  return (
    <section className="relative bg-white py-24 lg:py-36" aria-labelledby="manifesto-title">
      <div className="container-app">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <h2 id="manifesto-title" className="text-3xl leading-tight text-purple-deep sm:text-4xl lg:text-[2.75rem]">
              Um resultado de exame não deve ser observado sem contexto.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-graphite/75">
              Sintomas, histórico, rotina, medicamentos, exames e fases da vida podem fornecer
              informações importantes para uma avaliação endocrinológica. A interpretação depende
              do conjunto, e não apenas de um número.
            </p>
          </Reveal>
        </div>

        <div className="mx-auto mt-16 flex max-w-4xl flex-wrap items-center justify-center gap-x-3 gap-y-4 lg:mt-20">
          {manifestoWords.map((word, i) => (
            <Reveal key={word} delay={0.15 + i * 0.08} as="span" className="flex items-center">
              <span className="font-serif text-xl text-purple sm:text-2xl">{word}</span>
              {i < manifestoWords.length - 1 && (
                <span aria-hidden="true" className="mx-3 h-4 w-px rotate-12 bg-lavender sm:mx-4" />
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
