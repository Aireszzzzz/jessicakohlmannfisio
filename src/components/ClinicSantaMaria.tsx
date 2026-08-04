"use client";

import { useRef } from "react";
import {
  ChevronLeft,
  ChevronRight,
  MapPin,
  Wifi,
  Coffee,
  ParkingCircle,
  Accessibility,
  Stethoscope,
  Building2,
} from "lucide-react";
import {
  CLINIC_HIGHLIGHTS,
  CLINIC,
  WHATSAPP_MESSAGES,
  buildWhatsappLink,
} from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

const ICONS = [
  MapPin,
  Building2,
  Wifi,
  Building2,
  Coffee,
  ParkingCircle,
  Accessibility,
  Stethoscope,
  MapPin,
  MapPin,
  Building2,
];

export function ClinicSantaMaria() {
  const scrollerRef = useRef<HTMLDivElement>(null);

  function scrollBy(offset: number) {
    scrollerRef.current?.scrollBy({ left: offset, behavior: "smooth" });
  }

  return (
    <section id="clinica" className="bg-white px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <span className="font-technical text-xs uppercase tracking-[0.3em] text-blue">
            {CLINIC.name}
          </span>
          <h2 className="mt-3 max-w-2xl font-heading text-3xl font-semibold text-navy sm:text-4xl">
            Estrutura e localização para facilitar seu atendimento
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 flex items-center justify-between">
            <p className="text-sm text-graphite/60">
              Visita guiada pelo espaço — navegue manualmente pelos ambientes.
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => scrollBy(-320)}
                aria-label="Ambiente anterior"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-mineral hover:border-blue hover:text-blue"
              >
                <ChevronLeft size={18} aria-hidden />
              </button>
              <button
                onClick={() => scrollBy(320)}
                aria-label="Próximo ambiente"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-mineral hover:border-blue hover:text-blue"
              >
                <ChevronRight size={18} aria-hidden />
              </button>
            </div>
          </div>
        </Reveal>

        <div
          ref={scrollerRef}
          className="no-scrollbar mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4"
        >
          {CLINIC_HIGHLIGHTS.map((highlight, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <div
                key={highlight}
                className="flex aspect-[4/3] w-[260px] shrink-0 snap-start flex-col justify-between rounded-3xl border border-mineral bg-mist p-6 sm:w-[300px]"
              >
                <Icon className="text-blue" size={28} aria-hidden />
                <span className="font-heading text-base font-medium text-navy">{highlight}</span>
              </div>
            );
          })}
        </div>

        <Reveal delay={0.15}>
          <p className="mt-8 max-w-xl text-sm text-graphite/60">
            Fotografias reais da clínica serão incluídas nesta seção após confirmação e envio pelo
            consultório.
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button href="#localizacao" variant="secondary">
              Conhecer a localização
            </Button>
            <Button
              href={buildWhatsappLink(WHATSAPP_MESSAGES.general)}
              variant="primary"
              external
            >
              Agendar na {CLINIC.name}
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
