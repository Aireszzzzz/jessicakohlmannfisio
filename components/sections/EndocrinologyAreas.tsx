"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { areaGroups } from "@/lib/site-data";
import { Reveal } from "@/components/ui/Reveal";

// PUBLICAR SOMENTE ÁREAS CONFIRMADAS PELA DRA. NATÁLIA.
// Grupos com `confirmed: false` em lib/site-data.ts são exibidos como
// conteúdo em validação, para revisão da médica antes da publicação final.
export function EndocrinologyAreas() {
  const [openId, setOpenId] = useState<string | null>(areaGroups[0]?.id ?? null);

  return (
    <section id="areas" className="relative bg-white py-24 lg:py-32" aria-labelledby="areas-title">
      <div className="container-app">
        <Reveal>
          <h2 id="areas-title" className="max-w-2xl text-3xl text-purple-deep sm:text-4xl">
            Diferentes áreas podem fazer parte da avaliação endocrinológica
          </h2>
          <p className="mt-5 max-w-xl text-base text-graphite/70">
            Os grupos marcados como “em validação” aguardam confirmação direta da Dra. Natália
            antes da publicação definitiva.
          </p>
        </Reveal>

        <div className="mt-14 flex flex-col gap-3">
          {areaGroups.map((group, i) => {
            const isOpen = openId === group.id;
            return (
              <Reveal key={group.id} delay={i * 0.05}>
                <div
                  className={`overflow-hidden border-l-4 bg-mineral-fade transition-colors duration-300 ${
                    isOpen ? "border-purple" : "border-lavender/60"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : group.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left sm:px-8 sm:py-6"
                  >
                    <span className="flex items-center gap-3">
                      <span className="font-serif text-xl text-purple-deep sm:text-2xl">{group.title}</span>
                      {!group.confirmed && (
                        <span className="rounded-full bg-lavender/50 px-3 py-1 font-mono text-[10px] uppercase tracking-wide text-purple-deep">
                          Em validação
                        </span>
                      )}
                    </span>
                    <motion.span animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.3 }}>
                      <ChevronDown size={20} className="text-purple" aria-hidden="true" />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <ul className="flex flex-wrap gap-x-6 gap-y-2 px-6 pb-6 sm:px-8 sm:pb-8">
                          {group.items.map((item) => (
                            <li key={item} className="text-sm text-graphite/80 sm:text-base">
                              {item}
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
