"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, MessageCircle, Info } from "lucide-react";
import { NEEDS_OPTIONS, NEEDS_DISCLAIMER, buildWhatsappLink } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

export function NeedsSelector() {
  const [activeId, setActiveId] = useState<string | null>(null);

  return (
    <section id="dor" className="relative bg-white px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <span className="font-technical text-xs uppercase tracking-[0.3em] text-blue">
            Ponto de partida
          </span>
          <h2 className="mt-3 font-heading text-3xl font-semibold text-navy sm:text-4xl">
            O que motivou sua procura?
          </h2>
        </Reveal>

        <div className="mt-12 flex flex-col divide-y divide-mineral border-y border-mineral">
          {NEEDS_OPTIONS.map((option, i) => {
            const isOpen = activeId === option.id;
            return (
              <div key={option.id}>
                <button
                  onClick={() => setActiveId(isOpen ? null : option.id)}
                  aria-expanded={isOpen}
                  aria-controls={`need-panel-${option.id}`}
                  className={cn(
                    "group flex w-full items-center justify-between gap-4 py-6 text-left transition-colors min-h-[56px]",
                    isOpen ? "text-blue" : "text-navy hover:text-blue"
                  )}
                >
                  <span className="flex items-center gap-4 font-heading text-lg sm:text-xl">
                    <span className="font-technical text-xs text-mineral">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {option.label}
                  </span>
                  <ArrowRight
                    size={20}
                    aria-hidden
                    className={cn("shrink-0 transition-transform", isOpen && "rotate-90")}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`need-panel-${option.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="flex flex-col gap-4 rounded-2xl bg-mist p-6 mb-6 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex gap-3">
                          <Info size={18} className="mt-0.5 shrink-0 text-blue" aria-hidden />
                          <p className="text-sm text-graphite/90">{option.explanation}</p>
                        </div>
                        <a
                          href={buildWhatsappLink(option.whatsappMessage)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-blue px-5 py-3 text-sm font-semibold text-white hover:bg-navy min-h-[48px]"
                        >
                          <MessageCircle size={16} aria-hidden />
                          Agendar avaliação
                        </a>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-8 max-w-2xl text-sm text-graphite/60">{NEEDS_DISCLAIMER}</p>
        </Reveal>
      </div>
    </section>
  );
}
