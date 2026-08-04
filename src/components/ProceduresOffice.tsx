import { MessageCircle } from "lucide-react";
import { WHATSAPP_MESSAGES, buildWhatsappLink } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Seção condicional: a lista de procedimentos realizados no consultório e no centro
 * cirúrgico próprio ainda não foi confirmada pelo Dr. Jônatas. Enquanto isso, exibimos
 * apenas uma chamada geral, sem inventar procedimentos, finalidades ou locais.
 */
export function ProceduresOffice() {
  return (
    <section className="bg-ice px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-3xl text-center">
        <Reveal>
          <span className="font-technical text-xs uppercase tracking-[0.3em] text-blue">
            Procedimentos
          </span>
          <h2 className="mt-3 font-heading text-3xl font-semibold text-navy sm:text-4xl">
            Procedimentos no consultório e na clínica
          </h2>
          <p className="mt-4 text-graphite/70">
            Alguns cuidados podem ser realizados no consultório ou no centro cirúrgico da{" "}
            {"Clínica Santa Maria"}, conforme indicação e avaliação individual. A necessidade e o
            local de cada procedimento são definidos após a consulta.
          </p>
          <a
            href={buildWhatsappLink(WHATSAPP_MESSAGES.general)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-blue px-6 py-3.5 text-sm font-semibold text-white hover:bg-navy min-h-[48px]"
          >
            <MessageCircle size={18} aria-hidden />
            Consultar procedimentos disponíveis
          </a>
        </Reveal>
      </div>
    </section>
  );
}
