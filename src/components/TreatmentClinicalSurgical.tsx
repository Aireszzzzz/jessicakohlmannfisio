import { CheckCircle2, ShieldCheck } from "lucide-react";
import { NON_SURGICAL_CARE, SURGICAL_CARE_CONDITIONS } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";

export function TreatmentClinicalSurgical() {
  return (
    <section className="bg-white px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <span className="font-technical text-xs uppercase tracking-[0.3em] text-blue">
            Cuidado clínico e cirúrgico
          </span>
          <h2 className="mt-3 max-w-2xl font-heading text-3xl font-semibold text-navy sm:text-4xl">
            O tratamento é definido a partir da necessidade, não apenas do exame
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          <Reveal className="rounded-3xl border border-mineral bg-ice p-8 sm:p-10">
            <CheckCircle2 className="text-blue" size={28} aria-hidden />
            <h3 className="mt-4 font-heading text-xl font-semibold text-navy">
              Cuidado não cirúrgico
            </h3>
            <p className="mt-2 text-sm text-graphite/60">Pode envolver, conforme indicação:</p>
            <ul className="mt-4 flex flex-col gap-2.5">
              {NON_SURGICAL_CARE.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-graphite/85">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1} className="rounded-3xl border border-navy/15 bg-navy p-8 text-white sm:p-10">
            <ShieldCheck className="text-turquoise" size={28} aria-hidden />
            <h3 className="mt-4 font-heading text-xl font-semibold">Cuidado cirúrgico</h3>
            <p className="mt-2 text-sm text-white/60">Pode ser considerado quando:</p>
            <ul className="mt-4 flex flex-col gap-2.5">
              {SURGICAL_CARE_CONDITIONS.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-white/85">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-mid" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
