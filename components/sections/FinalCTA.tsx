import { Reveal } from "@/components/ui/Reveal";
import { buildWhatsAppLink, contact, defaultWhatsAppMessage } from "@/lib/site-data";

export function FinalCTA() {
  return (
    <section id="agendar" className="relative overflow-hidden bg-purple-deep py-24 text-white lg:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[-10%] [clip-path:polygon(20%_0,80%_10%,100%_90%,0%_100%)] bg-white/[0.04]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/2 h-72 w-72 -translate-y-1/2 rotate-12 [clip-path:polygon(0_0,100%_20%,80%_100%,0%_80%)] bg-white/10 blur-sm"
      />

      <div className="container-app relative mx-auto max-w-2xl text-center">
        <Reveal>
          <h2 className="text-3xl leading-tight sm:text-4xl">
            Compreender o contexto pode transformar a forma de cuidar da saúde.
          </h2>
          <p className="mx-auto mt-6 max-w-md text-base leading-relaxed text-white/75">
            Entre em contato para conhecer o atendimento da Dra. Natália Mondini e consultar os
            horários disponíveis em Boituva.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <a
            href={buildWhatsAppLink(defaultWhatsAppMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-white px-7 py-4 text-base font-medium text-purple-deep transition-transform duration-300 hover:-translate-y-0.5"
          >
            Agendar pelo WhatsApp
          </a>
          <a
            href="#localizacao"
            className="rounded-full border border-white/40 px-7 py-4 text-base font-medium text-white transition-colors duration-300 hover:bg-white/10"
          >
            Ver localização
          </a>
        </Reveal>

        <Reveal delay={0.18}>
          <p className="mt-8 font-mono text-sm text-white/60">{contact.phoneDisplay}</p>
        </Reveal>
      </div>
    </section>
  );
}
