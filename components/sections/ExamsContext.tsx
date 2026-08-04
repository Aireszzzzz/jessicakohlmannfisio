import { Reveal } from "@/components/ui/Reveal";
import { examContextItems } from "@/lib/site-data";

export function ExamsContext() {
  return (
    <section className="relative overflow-hidden bg-purple-deep py-24 text-white lg:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [clip-path:polygon(0_0,45%_0,20%_100%,0_100%)] bg-purple/40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [clip-path:polygon(100%_0,100%_100%,72%_100%,88%_0)] bg-lavender/10"
      />

      <div className="container-app relative">
        <Reveal>
          <h2 className="max-w-2xl text-3xl leading-tight sm:text-4xl">
            Exames oferecem informações. A avaliação ajuda a interpretá-las.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/75">
            Resultados laboratoriais precisam ser analisados junto aos sintomas, ao histórico, aos
            medicamentos e a outros elementos clínicos.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/15 sm:grid-cols-2 lg:grid-cols-4">
          {examContextItems.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.08} className="bg-purple-deep/60 p-7 backdrop-blur-sm">
              <span className="font-mono text-xs text-lavender">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 font-serif text-lg">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/70">{item.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
