import { CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { buildWhatsAppLink, firstConsultChecklist } from "@/lib/site-data";

export function FirstConsult() {
  const message = "Olá! Gostaria de receber as orientações para a consulta com a Dra. Natália Mondini.";

  return (
    <section className="relative bg-white-mineral py-24 lg:py-32" aria-labelledby="preparo-title">
      <div className="container-app grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <Reveal>
            <h2 id="preparo-title" className="text-3xl text-purple-deep sm:text-4xl">
              Como se preparar para a avaliação
            </h2>
            <p className="mt-5 max-w-sm text-base text-graphite/70">
              Reunir essas informações com antecedência ajuda a tornar a consulta mais completa.
            </p>
            <a
              href={buildWhatsAppLink(message)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-purple px-6 py-3.5 text-sm font-medium text-white transition-transform duration-300 hover:-translate-y-0.5 hover:bg-purple-deep"
            >
              Receber orientações pelo WhatsApp
            </a>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {firstConsultChecklist.map((item, i) => (
              <Reveal key={item} delay={i * 0.05}>
                <li className="flex items-start gap-3 rounded-xl border border-lavender/40 bg-white px-5 py-4">
                  <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-purple" aria-hidden="true" />
                  <span className="text-sm text-graphite sm:text-base">{item}</span>
                </li>
              </Reveal>
            ))}
          </ul>
          <p className="mt-6 text-sm text-stone">
            Confirme com a equipe quais documentos serão necessários para seu atendimento.
          </p>
        </div>
      </div>
    </section>
  );
}
