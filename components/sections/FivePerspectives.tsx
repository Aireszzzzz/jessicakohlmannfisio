import { Reveal } from "@/components/ui/Reveal";
import { perspectives } from "@/lib/site-data";

export function FivePerspectives() {
  return (
    <section id="consulta" className="relative overflow-hidden bg-white-mineral py-24 lg:py-32" aria-labelledby="perspectivas-title">
      <div className="container-app">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-purple">A consulta em cinco perspectivas</p>
          <h2 id="perspectivas-title" className="mt-4 max-w-2xl text-3xl text-purple-deep sm:text-4xl">
            Cinco planos que se aproximam durante o atendimento
          </h2>
        </Reveal>

        <div className="relative mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-0">
          {perspectives.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.08} className="relative">
              <div
                className="relative h-full border-t-2 border-purple/30 bg-white p-6 transition-transform duration-500 lg:hover:-translate-y-2"
                style={{
                  marginTop: i % 2 === 1 ? "1.5rem" : 0,
                  clipPath:
                    i === 0
                      ? "polygon(0 0, 100% 0, 100% 100%, 0 100%)"
                      : "polygon(6% 0, 100% 0, 100% 100%, 0% 100%)",
                }}
              >
                <span className="font-mono text-xs text-lavender">{p.number}</span>
                <h3 className="mt-3 font-serif text-xl text-purple-deep">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-graphite/75">{p.description}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="mt-10 max-w-xl text-sm text-stone">
          Este roteiro não é um protocolo rígido. As etapas podem variar conforme a necessidade de
          cada paciente.
        </p>
      </div>
    </section>
  );
}
