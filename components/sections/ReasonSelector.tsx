"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { buildWhatsAppLink, reasons } from "@/lib/site-data";
import { Reveal } from "@/components/ui/Reveal";

export function ReasonSelector() {
  const [selectedId, setSelectedId] = useState<string>(reasons[0].id);
  const prefersReducedMotion = useReducedMotion();
  const selected = reasons.find((r) => r.id === selectedId) ?? reasons[0];

  return (
    <section className="relative overflow-hidden bg-white-mineral py-24 lg:py-32" aria-labelledby="motivo-title">
      <div className="container-app">
        <Reveal>
          <h2 id="motivo-title" className="max-w-xl text-3xl text-purple-deep sm:text-4xl">
            O que trouxe você até aqui?
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <ul className="flex flex-col gap-2" role="list">
              {reasons.map((reason, i) => {
                const active = reason.id === selectedId;
                return (
                  <li key={reason.id} style={{ marginLeft: i % 2 === 0 ? 0 : "1.25rem" }}>
                    <button
                      type="button"
                      onClick={() => setSelectedId(reason.id)}
                      aria-pressed={active}
                      className={`w-full rounded-lg border px-5 py-3.5 text-left text-sm transition-all duration-300 sm:text-base ${
                        active
                          ? "border-purple bg-purple text-white shadow-facet"
                          : "border-purple-deep/12 bg-white text-graphite hover:border-purple/40 hover:bg-mist"
                      }`}
                    >
                      {reason.label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="relative lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={selected.id}
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, rotateY: -8, x: 24 }}
                animate={{ opacity: 1, rotateY: 0, x: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, rotateY: 8, x: -24 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                style={{ perspective: 1000 }}
                className="relative overflow-hidden rounded-2xl border border-white/60 bg-gradient-to-br from-purple-deep to-purple p-8 text-white shadow-facet sm:p-10"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 [clip-path:polygon(70%_0,100%_0,100%_100%,40%_100%)] bg-white/5"
                />
                <p className="relative font-mono text-xs uppercase tracking-[0.2em] text-white/60">
                  Avaliação individual
                </p>
                <h3 className="relative mt-3 font-serif text-2xl leading-snug sm:text-[1.75rem]">
                  {selected.explanation}
                </h3>
                <p className="relative mt-5 text-sm leading-relaxed text-white/75">{selected.notice}</p>
                <p className="relative mt-3 text-sm leading-relaxed text-white/90">{selected.guidance}</p>
                <a
                  href={buildWhatsAppLink(selected.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative mt-7 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-medium text-purple-deep transition-transform duration-300 hover:-translate-y-0.5"
                >
                  Agendar pelo WhatsApp
                </a>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <p className="mt-10 max-w-2xl text-sm text-stone">
          Esta seleção é apenas orientativa. Ela não representa diagnóstico, pontuação ou
          classificação — toda avaliação é feita individualmente durante a consulta.
        </p>
      </div>
    </section>
  );
}
