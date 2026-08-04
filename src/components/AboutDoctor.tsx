import { DOCTOR, CLINIC } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";
import { HipMotif } from "@/components/ui/HipMotif";

const FICHA: Array<[string, string]> = [
  ["Especialidade", DOCTOR.role],
  ["Área de atuação", DOCTOR.specialtyHighlight],
  ["CRM", DOCTOR.crm],
  ["RQE", DOCTOR.rqe],
  ["Formação", DOCTOR.education],
  ["Residência médica", DOCTOR.residency],
  ["Especialização em Quadril", DOCTOR.hipFellowship],
  ["Atendimento", "Clínico e cirúrgico"],
  ["Local de atendimento", CLINIC.name],
];

export function AboutDoctor() {
  return (
    <section id="sobre" className="bg-ice px-6 py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[1fr_1.1fr] lg:items-start lg:gap-20">
        <Reveal className="order-2 lg:order-1">
          <div className="relative mx-auto aspect-square w-full max-w-sm overflow-hidden rounded-[2.5rem] bg-white lg:mx-0">
            <HipMotif className="h-full w-full p-10" tone="blue" />
          </div>
          <dl className="mt-10 grid grid-cols-1 gap-x-6 gap-y-4 border-t border-mineral pt-8 sm:grid-cols-2">
            {FICHA.map(([label, value]) => (
              <div key={label}>
                <dt className="font-technical text-[11px] uppercase tracking-wider text-graphite/50">
                  {label}
                </dt>
                <dd className="mt-1 text-sm font-medium text-navy">{value}</dd>
              </div>
            ))}
          </dl>
          {DOCTOR.societies.length === 0 && (
            <p className="mt-6 text-xs text-graphite/50">
              Sociedades médicas: a confirmar pelo consultório.
            </p>
          )}
        </Reveal>

        <Reveal delay={0.1} className="order-1 lg:order-2">
          <span className="font-technical text-xs uppercase tracking-[0.3em] text-blue">
            Sobre o Dr. Jônatas
          </span>
          <h2 className="mt-3 font-heading text-3xl font-semibold text-navy sm:text-4xl">
            Ortopedia com avaliação cuidadosa e decisões bem explicadas
          </h2>
          <div className="mt-6 flex flex-col gap-4 text-graphite/80">
            <p>
              O {DOCTOR.fullName} atua em Ortopedia e Traumatologia Geral, com atendimento
              especializado nas condições do quadril.
            </p>
            <p>
              Realiza avaliação clínica e cirúrgica, considerando sintomas, histórico, movimento,
              exames, limitações e objetivos de cada paciente.
            </p>
            <p>
              Seu atendimento acontece na {CLINIC.name}, em Botucatu, com estrutura voltada para
              consultas e procedimentos ortopédicos.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
