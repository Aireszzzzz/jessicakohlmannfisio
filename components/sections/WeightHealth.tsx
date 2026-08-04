import { Reveal } from "@/components/ui/Reveal";
import { weightEvaluationElements } from "@/lib/site-data";

export function WeightHealth() {
  return (
    <section className="relative bg-white py-24 lg:py-32" aria-labelledby="peso-title">
      <div className="container-app">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <h2 id="peso-title" className="text-3xl leading-tight text-purple-deep sm:text-4xl">
              O peso é uma informação, não a definição da saúde de uma pessoa.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 text-lg leading-relaxed text-graphite/75">
              Questões relacionadas ao peso podem envolver fatores metabólicos, biológicos,
              genéticos, ambientais, sociais, emocionais e relacionados à rotina.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.2}>
          <div className="mx-auto mt-14 flex max-w-3xl flex-wrap justify-center gap-3">
            {weightEvaluationElements.map((el) => (
              <span
                key={el}
                className="rounded-full border border-lavender/70 bg-mist/50 px-5 py-2.5 text-sm text-purple-deep sm:text-base"
              >
                {el}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
