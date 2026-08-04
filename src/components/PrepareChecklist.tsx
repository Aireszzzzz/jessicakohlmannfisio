"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { CHECKLIST_ITEMS } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

export function PrepareChecklist() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  function toggle(item: string) {
    setChecked((prev) => ({ ...prev, [item]: !prev[item] }));
  }

  return (
    <section className="bg-ice px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <span className="font-technical text-xs uppercase tracking-[0.3em] text-blue">
            Antes da consulta
          </span>
          <h2 className="mt-3 font-heading text-3xl font-semibold text-navy sm:text-4xl">
            O que pode ser útil levar?
          </h2>
        </Reveal>

        <ul className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {CHECKLIST_ITEMS.map((item, i) => {
            const isChecked = Boolean(checked[item]);
            return (
              <Reveal key={item} delay={i * 0.05} as="li">
                <button
                  onClick={() => toggle(item)}
                  aria-pressed={isChecked}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-xl border px-5 py-4 text-left text-sm font-medium transition-colors min-h-[52px]",
                    isChecked
                      ? "border-blue bg-blue-light text-navy"
                      : "border-mineral bg-white text-graphite hover:border-blue"
                  )}
                >
                  <span
                    className={cn(
                      "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors",
                      isChecked ? "border-blue bg-blue text-white" : "border-mineral"
                    )}
                  >
                    {isChecked && (
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 400, damping: 20 }}
                      >
                        <Check size={14} aria-hidden />
                      </motion.span>
                    )}
                  </span>
                  {item}
                </button>
              </Reveal>
            );
          })}
        </ul>

        <Reveal delay={0.15}>
          <p className="mt-8 text-sm text-graphite/60">
            Confirme com a equipe quais documentos serão necessários.
          </p>
          <p className="mt-2 text-sm font-medium text-graphite/70">
            Este checklist é apenas uma referência pessoal — nenhuma informação é enviada ou
            armazenada.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
