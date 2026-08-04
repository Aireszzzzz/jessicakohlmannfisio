"use client";

import { MessageCircle } from "lucide-react";
import { HipMotif } from "@/components/ui/HipMotif";
import { Reveal } from "@/components/ui/Reveal";
import { HIP_REASONS, HIP_PATHS, WHATSAPP_MESSAGES, buildWhatsappLink } from "@/content/site";

export function HipPortal() {
  return (
    <section id="quadril" className="relative overflow-hidden bg-navy px-6 py-24 text-white sm:py-32">
      <div className="pointer-events-none absolute -right-40 top-1/2 hidden -translate-y-1/2 opacity-30 lg:block">
        <HipMotif className="h-[560px] w-[560px]" tone="light" />
      </div>

      <div className="relative mx-auto max-w-5xl">
        <Reveal>
          <span className="font-technical text-xs uppercase tracking-[0.3em] text-turquoise">
            Portal do quadril
          </span>
          <h2 className="mt-3 max-w-2xl font-heading text-3xl font-semibold sm:text-4xl md:text-5xl">
            O quadril conecta estabilidade, mobilidade e movimento
          </h2>
          <p className="mt-5 max-w-xl text-white/75">
            Alterações no quadril podem afetar atividades como caminhar, sentar, levantar, subir
            escadas, praticar exercícios e realizar tarefas cotidianas.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-12">
            <h3 className="font-technical text-xs uppercase tracking-[0.2em] text-white/50">
              Possíveis motivos para avaliação
            </h3>
            <ul className="mt-5 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2 lg:max-w-2xl">
              {HIP_REASONS.map((reason) => (
                <li key={reason} className="flex items-start gap-2.5 text-sm text-white/85">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-mid" aria-hidden />
                  {reason}
                </li>
              ))}
            </ul>
            <p className="mt-6 max-w-xl text-sm text-white/50">
              Esses sinais podem ter diferentes causas e não confirmam um diagnóstico.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-16 grid gap-4 sm:grid-cols-3">
            {HIP_PATHS.map((path, i) => (
              <div
                key={path.id}
                className="rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-sm transition-colors hover:border-blue-mid/60"
              >
                <span className="font-technical text-xs text-turquoise">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h4 className="mt-2 font-heading text-lg font-semibold">{path.title}</h4>
                <p className="mt-2 text-sm text-white/70">{path.text}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <a
            href={buildWhatsappLink(WHATSAPP_MESSAGES.hipEvaluation)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-14 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-navy transition-colors hover:bg-blue-light min-h-[48px]"
          >
            <MessageCircle size={18} aria-hidden />
            Agendar avaliação do quadril
          </a>
        </Reveal>
      </div>
    </section>
  );
}
