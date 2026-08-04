"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { evaluationFaces } from "@/lib/site-data";
import { Reveal } from "@/components/ui/Reveal";

export function EvaluationPrism() {
  const [activeId, setActiveId] = useState(evaluationFaces[0].id);
  const active = evaluationFaces.find((f) => f.id === activeId) ?? evaluationFaces[0];
  const count = evaluationFaces.length;

  return (
    <section id="avaliacao" className="relative overflow-hidden bg-white py-24 lg:py-32" aria-labelledby="prisma-avaliacao-title">
      <div className="container-app">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-purple">Prisma da avaliação</p>
          <h2 id="prisma-avaliacao-title" className="mt-4 max-w-2xl text-3xl text-purple-deep sm:text-4xl">
            Diferentes camadas consideradas durante uma consulta
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-8">
          {/* Roda de facetas */}
          <div className="relative mx-auto aspect-square w-full max-w-md">
            <div className="absolute inset-[18%] flex items-center justify-center rounded-full border border-purple/15 bg-mineral-fade text-center shadow-soft">
              <span className="px-6 font-serif text-lg text-purple-deep sm:text-xl">
                Avaliação
                <br />
                individualizada
              </span>
            </div>
            {evaluationFaces.map((face, i) => {
              const angle = (i / count) * 2 * Math.PI - Math.PI / 2;
              const radius = 46;
              const x = 50 + radius * Math.cos(angle);
              const y = 50 + radius * Math.sin(angle);
              const isActive = face.id === activeId;
              return (
                <button
                  key={face.id}
                  type="button"
                  onClick={() => setActiveId(face.id)}
                  aria-pressed={isActive}
                  style={{ left: `${x}%`, top: `${y}%` }}
                  className={`absolute flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border px-3 py-2.5 text-[11px] font-medium leading-tight transition-all duration-300 sm:text-xs ${
                    isActive
                      ? "z-10 scale-110 border-purple bg-purple text-white shadow-facet"
                      : "border-purple-deep/15 bg-white text-graphite hover:border-purple/40"
                  }`}
                >
                  {face.title}
                </button>
              );
            })}
          </div>

          {/* Descrição da faceta ativa */}
          <div className="relative min-h-[220px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl border border-lavender/50 bg-mist/60 p-8 sm:p-10"
              >
                <span className="font-mono text-xs uppercase tracking-widest text-purple">
                  {String(evaluationFaces.findIndex((f) => f.id === active.id) + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-serif text-2xl text-purple-deep">{active.title}</h3>
                <p className="mt-4 max-w-md text-base leading-relaxed text-graphite/80">{active.description}</p>
              </motion.div>
            </AnimatePresence>
            <p className="mt-6 max-w-md text-sm text-stone">
              Esta seção é apenas educativa e não analisa dados pessoais.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
