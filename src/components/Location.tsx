"use client";

import { motion } from "framer-motion";
import { Navigation, Copy, Check, MessageCircle, Phone, MapPin } from "lucide-react";
import { CLINIC, DOCTOR, LINKS, WHATSAPP_MESSAGES, buildWhatsappLink } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";
import { useCopyToClipboard } from "@/lib/useCopyToClipboard";
import { cn } from "@/lib/cn";

export function Location() {
  const { copied, copy } = useCopyToClipboard();

  return (
    <section id="localizacao" className="bg-white px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <span className="font-technical text-xs uppercase tracking-[0.3em] text-blue">
            Localização
          </span>
          <h2 className="mt-3 max-w-2xl font-heading text-3xl font-semibold text-navy sm:text-4xl">
            {CLINIC.name} no Centro de Botucatu
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal className="order-2 lg:order-1">
            <div className="flex flex-col gap-1">
              <span className="font-heading text-lg font-semibold text-navy">
                {DOCTOR.fullName}
              </span>
              <span className="text-sm text-graphite/70">{CLINIC.name}</span>
              <address className="mt-3 flex items-start gap-2 text-sm not-italic text-graphite/80">
                <MapPin size={16} className="mt-0.5 shrink-0 text-blue" aria-hidden />
                {CLINIC.addressLine1}, {CLINIC.addressLine2} — CEP {CLINIC.zip}
              </address>
              <span className="mt-1 text-sm text-graphite/80">{CLINIC.phoneDisplay}</span>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={LINKS.googleMapsDirections}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-blue px-5 py-3 text-sm font-semibold text-white hover:bg-navy min-h-[48px]"
              >
                <Navigation size={16} aria-hidden />
                Traçar rota
              </a>
              <button
                onClick={() => copy(CLINIC.fullAddress)}
                className="inline-flex items-center gap-2 rounded-full border border-mineral px-5 py-3 text-sm font-semibold text-navy hover:border-blue hover:text-blue min-h-[48px]"
              >
                <motion.span
                  key={copied ? "check" : "copy"}
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center"
                >
                  {copied ? <Check size={16} className="text-blue" aria-hidden /> : <Copy size={16} aria-hidden />}
                </motion.span>
                {copied ? "Endereço copiado" : "Copiar endereço"}
              </button>
              <a
                href={buildWhatsappLink(WHATSAPP_MESSAGES.location)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-mineral px-5 py-3 text-sm font-semibold text-navy hover:border-blue hover:text-blue min-h-[48px]"
              >
                <MessageCircle size={16} aria-hidden />
                Falar pelo WhatsApp
              </a>
              <a
                href={LINKS.tel}
                className="inline-flex items-center gap-2 rounded-full border border-mineral px-5 py-3 text-sm font-semibold text-navy hover:border-blue hover:text-blue min-h-[48px]"
              >
                <Phone size={16} aria-hidden />
                Ligar
              </a>
            </div>

            <p className="mt-8 max-w-md text-sm text-graphite/60">
              Estacionamento próximo e vaga para pessoas com deficiência, conforme confirmação da
              clínica. Fotografias da fachada e acessos serão adicionadas após confirmação.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="order-1 lg:order-2">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-mineral">
              <iframe
                title={`Mapa — ${CLINIC.name}`}
                src={LINKS.googleMapsEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full"
              />
              <div
                aria-hidden
                className={cn(
                  "pointer-events-none absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-full rounded-full bg-blue"
                )}
              >
                <span className="absolute inset-0 animate-ping rounded-full bg-blue opacity-60" />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
