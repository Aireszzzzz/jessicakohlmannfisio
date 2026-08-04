"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import {
  BODY_REGIONS,
  BODY_MAP_DISCLAIMER,
  WHATSAPP_MESSAGES,
  buildWhatsappLink,
  type BodyRegion,
} from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

// Posições percentuais ao longo de um eixo cinético estilizado (não é anatomia realista).
const NODE_POSITIONS: Record<string, { x: number; y: number }> = {
  ombro: { x: 36, y: 12 },
  cotovelo: { x: 64, y: 26 },
  "mao-punho": { x: 38, y: 40 },
  coluna: { x: 58, y: 52 },
  quadril: { x: 42, y: 64 },
  joelho: { x: 60, y: 80 },
  "pe-tornozelo": { x: 42, y: 94 },
};

const PATHED_REGIONS = BODY_REGIONS.filter((r) => NODE_POSITIONS[r.id]);
const TRAUMA_REGION = BODY_REGIONS.find((r) => r.id === "trauma-geral");

function pathD() {
  return PATHED_REGIONS.map((r, i) => {
    const { x, y } = NODE_POSITIONS[r.id];
    return `${i === 0 ? "M" : "L"} ${x} ${y}`;
  }).join(" ");
}

export function FunctionalBodyMap() {
  const [selected, setSelected] = useState<BodyRegion>(
    BODY_REGIONS.find((r) => r.id === "quadril")!
  );

  return (
    <section id="movimento" className="bg-white px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <span className="font-technical text-xs uppercase tracking-[0.3em] text-blue">
            Mapa funcional
          </span>
          <h2 className="mt-3 max-w-2xl font-heading text-3xl font-semibold text-navy sm:text-4xl">
            Selecione uma região para entender melhor
          </h2>
          <p className="mt-4 max-w-xl text-graphite/70">
            Uma representação geométrica do corpo em movimento — não uma ilustração anatômica.
            Escolha uma região para ver informações educativas gerais.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,340px)_1fr] lg:gap-16">
          <div className="relative mx-auto aspect-[3/4] w-full max-w-[320px]">
            <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
              <path d={pathD()} stroke="#CBD4DA" strokeWidth="0.6" fill="none" strokeDasharray="1.2 2" />
            </svg>

            {PATHED_REGIONS.map((region) => {
              const pos = NODE_POSITIONS[region.id];
              const isSelected = selected.id === region.id;
              return (
                <button
                  key={region.id}
                  onClick={() => setSelected(region)}
                  aria-pressed={isSelected}
                  aria-label={region.label}
                  style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                  className={cn(
                    "absolute -translate-x-1/2 -translate-y-1/2 rounded-full border transition-all duration-300 flex items-center justify-center",
                    region.isHighlight
                      ? "h-12 w-12 sm:h-14 sm:w-14"
                      : "h-9 w-9 sm:h-10 sm:w-10",
                    isSelected
                      ? "border-blue bg-blue text-white shadow-[0_0_0_6px_rgba(23,107,156,0.15)]"
                      : "border-mineral bg-white text-navy hover:border-blue"
                  )}
                >
                  {region.isHighlight && (
                    <motion.span
                      className="absolute inset-0 rounded-full border border-blue"
                      animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
                      transition={{ duration: 2.5, repeat: Infinity, ease: "easeOut" }}
                    />
                  )}
                  <span className="sr-only sm:not-sr-only sm:text-[9px] sm:font-semibold sm:font-technical">
                    {region.isHighlight ? "Q" : ""}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-6">
            <div className="flex flex-wrap gap-2">
              {PATHED_REGIONS.map((region) => (
                <button
                  key={region.id}
                  onClick={() => setSelected(region)}
                  aria-pressed={selected.id === region.id}
                  className={cn(
                    "rounded-full border px-4 py-2 text-sm font-medium transition-colors min-h-[40px]",
                    selected.id === region.id
                      ? "border-blue bg-blue text-white"
                      : "border-mineral text-graphite hover:border-blue hover:text-blue"
                  )}
                >
                  {region.label}
                </button>
              ))}
              {TRAUMA_REGION && (
                <button
                  onClick={() => setSelected(TRAUMA_REGION)}
                  aria-pressed={selected.id === TRAUMA_REGION.id}
                  className={cn(
                    "rounded-full border px-4 py-2 text-sm font-medium transition-colors min-h-[40px]",
                    selected.id === TRAUMA_REGION.id
                      ? "border-blue bg-blue text-white"
                      : "border-mineral text-graphite hover:border-blue hover:text-blue"
                  )}
                >
                  {TRAUMA_REGION.label}
                </button>
              )}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={selected.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                className={cn(
                  "rounded-3xl border p-8",
                  selected.isHighlight ? "border-blue bg-mist" : "border-mineral bg-ice"
                )}
              >
                <h3 className="font-heading text-2xl font-semibold text-navy">{selected.label}</h3>
                <p className="mt-3 text-graphite/80">{selected.info}</p>
                <ul className="mt-5 flex flex-col gap-2">
                  {selected.reasons.map((reason) => (
                    <li key={reason} className="flex items-start gap-2 text-sm text-graphite/80">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-blue" aria-hidden />
                      {reason}
                    </li>
                  ))}
                </ul>
                <a
                  href={buildWhatsappLink(WHATSAPP_MESSAGES.general)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-blue px-5 py-3 text-sm font-semibold text-white hover:bg-navy min-h-[48px]"
                >
                  <MessageCircle size={16} aria-hidden />
                  Falar sobre esta região
                </a>
              </motion.div>
            </AnimatePresence>

            <p className="text-sm text-graphite/60">{BODY_MAP_DISCLAIMER}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
