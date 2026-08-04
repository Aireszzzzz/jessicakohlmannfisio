import { MessageCircle, CalendarClock, Navigation } from "lucide-react";
import { HipMotif } from "@/components/ui/HipMotif";
import { Reveal } from "@/components/ui/Reveal";
import { CLINIC, LINKS, WHATSAPP_MESSAGES, buildWhatsappLink } from "@/content/site";

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-navy px-6 py-28 text-center text-white sm:py-36">
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-25">
        <HipMotif className="h-[60vh] w-[60vh] max-w-[560px] max-h-[560px]" tone="light" />
      </div>

      <Reveal className="relative mx-auto flex max-w-2xl flex-col items-center gap-6">
        <h2 className="font-heading text-3xl font-semibold leading-tight sm:text-4xl md:text-5xl">
          Voltar a se movimentar com segurança começa por compreender a causa.
        </h2>
        <p className="text-white/75">
          Entre em contato para conhecer o atendimento do Dr. Jônatas Giacomini e consultar os
          horários disponíveis na {CLINIC.name}, em Botucatu.
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-4">
          <a
            href={buildWhatsappLink(WHATSAPP_MESSAGES.general)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-navy hover:bg-blue-light min-h-[48px]"
          >
            <MessageCircle size={18} aria-hidden />
            Agendar pelo WhatsApp
          </a>
          <a
            href={LINKS.doctoralia}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10 min-h-[48px]"
          >
            <CalendarClock size={18} aria-hidden />
            Ver agenda na Doctoralia
          </a>
          <a
            href={LINKS.googleMapsDirections}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10 min-h-[48px]"
          >
            <Navigation size={18} aria-hidden />
            Traçar rota
          </a>
        </div>
      </Reveal>
    </section>
  );
}
