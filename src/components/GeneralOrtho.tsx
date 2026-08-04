import { AlertTriangle } from "lucide-react";
import { GENERAL_ORTHO_AREAS, EMERGENCY_NOTICE } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";

export function GeneralOrtho() {
  return (
    <section className="bg-white px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <span className="font-technical text-xs uppercase tracking-[0.3em] text-blue">
            Ortopedia e Traumatologia Geral
          </span>
          <h2 className="mt-3 max-w-2xl font-heading text-3xl font-semibold text-navy sm:text-4xl">
            Cuidado ortopédico para diferentes necessidades
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-12 flex flex-wrap gap-3">
            {GENERAL_ORTHO_AREAS.map((area) => (
              <span
                key={area}
                className="rounded-full border border-mineral px-5 py-2.5 text-sm font-medium text-graphite/85"
              >
                {area}
              </span>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-10 flex items-start gap-3 rounded-2xl border border-blue-light bg-mist p-6 sm:max-w-2xl">
            <AlertTriangle size={20} className="mt-0.5 shrink-0 text-blue" aria-hidden />
            <p className="text-sm text-graphite/80">{EMERGENCY_NOTICE}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
