import { MessageCircle } from "lucide-react";
import { SECOND_OPINION_ITEMS, WHATSAPP_MESSAGES, buildWhatsappLink } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";

export function SecondOpinion() {
  return (
    <section className="bg-white px-6 py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
        <Reveal>
          <span className="font-technical text-xs uppercase tracking-[0.3em] text-blue">
            Segunda opinião
          </span>
          <h2 className="mt-3 font-heading text-3xl font-semibold text-navy sm:text-4xl">
            Informação ajuda a tomar decisões com mais segurança
          </h2>
          <p className="mt-4 text-graphite/75">
            Uma segunda avaliação pode ajudar o paciente a compreender o diagnóstico, revisar
            exames e conversar sobre possibilidades de tratamento.
          </p>
          <a
            href={buildWhatsappLink(WHATSAPP_MESSAGES.secondOpinion)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-blue px-6 py-3.5 text-sm font-semibold text-white hover:bg-navy min-h-[48px]"
          >
            <MessageCircle size={18} aria-hidden />
            Agendar segunda avaliação
          </a>
        </Reveal>

        <Reveal delay={0.1}>
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {SECOND_OPINION_ITEMS.map((item) => (
              <li
                key={item}
                className="rounded-2xl border border-mineral bg-ice px-5 py-4 text-sm font-medium text-graphite/85"
              >
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
