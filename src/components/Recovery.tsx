import { RECOVERY_PHASES, RECOVERY_NOTICE } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";

export function Recovery() {
  return (
    <section id="recuperacao" className="bg-mist px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <span className="font-technical text-xs uppercase tracking-[0.3em] text-blue">
            Recuperação
          </span>
          <h2 className="mt-3 max-w-2xl font-heading text-3xl font-semibold text-navy sm:text-4xl">
            Recuperação é um processo individual
          </h2>
        </Reveal>

        <div className="mt-16">
          <div className="relative flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
            <div
              aria-hidden
              className="absolute left-[19px] top-2 h-[calc(100%-16px)] w-px bg-gradient-to-b from-blue via-blue-mid to-turquoise sm:left-0 sm:top-[19px] sm:h-px sm:w-full sm:bg-gradient-to-r"
            />
            {RECOVERY_PHASES.map((phase, i) => (
              <Reveal
                key={phase.id}
                delay={i * 0.1}
                className="relative flex gap-4 pl-0 sm:flex-col sm:items-start sm:gap-4 sm:pr-4"
              >
                <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-blue bg-white font-technical text-xs font-semibold text-blue">
                  {i + 1}
                </span>
                <div className="max-w-[200px]">
                  <h3 className="font-heading text-base font-semibold text-navy">{phase.title}</h3>
                  <p className="mt-1 text-sm text-graphite/70">{phase.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.2}>
          <p className="mt-14 max-w-2xl text-sm text-graphite/60">{RECOVERY_NOTICE}</p>
        </Reveal>
      </div>
    </section>
  );
}
