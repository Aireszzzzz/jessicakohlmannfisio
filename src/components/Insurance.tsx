import { MessageCircle } from "lucide-react";
import { INSURANCE_MODALITIES, INSURANCE_NOTICE, WHATSAPP_MESSAGES, buildWhatsappLink } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";

export function Insurance() {
  return (
    <section className="bg-white px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <span className="font-technical text-xs uppercase tracking-[0.3em] text-blue">
            Convênios e atendimento
          </span>
          <h2 className="mt-3 max-w-2xl font-heading text-3xl font-semibold text-navy sm:text-4xl">
            Consulte sua modalidade de atendimento
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {INSURANCE_MODALITIES.map((modality, i) => (
            <Reveal
              key={modality.id}
              delay={i * 0.06}
              className="rounded-2xl border border-mineral bg-ice p-6"
            >
              <h3 className="font-heading text-lg font-semibold text-navy">{modality.title}</h3>
              <p className="mt-2 text-sm text-graphite/70">{modality.text}</p>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <div className="mt-10 flex flex-col items-start gap-6 rounded-2xl border border-blue-light bg-mist p-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-graphite/80">{INSURANCE_NOTICE}</p>
            <a
              href={buildWhatsappLink(WHATSAPP_MESSAGES.insurance)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-blue px-5 py-3 text-sm font-semibold text-white hover:bg-navy min-h-[48px]"
            >
              <MessageCircle size={16} aria-hidden />
              Consultar modalidade pelo WhatsApp
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
