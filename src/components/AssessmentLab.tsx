import { ASSESSMENT_MODULES } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";

export function AssessmentLab() {
  return (
    <section className="bg-ice px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <span className="font-technical text-xs uppercase tracking-[0.3em] text-blue">
            Laboratório da avaliação
          </span>
          <h2 className="mt-3 max-w-2xl font-heading text-3xl font-semibold text-navy sm:text-4xl">
            Como funciona a avaliação
          </h2>
          <p className="mt-4 max-w-xl text-graphite/70">
            Seis módulos que se conectam para formar uma avaliação completa — não uma linha do
            tempo fixa, mas partes de um mesmo processo.
          </p>
        </Reveal>

        <div className="relative mt-16">
          <div
            aria-hidden
            className="absolute left-6 top-0 hidden h-full w-px bg-mineral sm:left-1/2 lg:block lg:top-8 lg:h-px lg:w-full"
          />
          <ol className="relative grid gap-x-6 gap-y-10 lg:grid-cols-6">
            {ASSESSMENT_MODULES.map((module, i) => (
              <Reveal key={module.id} delay={i * 0.08} as="li" className="relative flex flex-col items-start gap-3 pl-10 lg:items-center lg:pl-0 lg:text-center">
                <span
                  aria-hidden
                  className="absolute left-0 top-1 flex h-8 w-8 items-center justify-center rounded-full border-2 border-blue bg-white font-technical text-xs font-semibold text-blue lg:relative lg:left-auto lg:top-auto lg:h-14 lg:w-14 lg:text-sm"
                >
                  {module.id}
                </span>
                <div className="lg:mt-2">
                  <h3 className="font-heading text-base font-semibold text-navy">{module.title}</h3>
                  <p className="mt-1.5 text-sm text-graphite/70">{module.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
