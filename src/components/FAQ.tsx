"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { FAQ_GROUPS } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

export function FAQ() {
  const [openKey, setOpenKey] = useState<string | null>(null);

  return (
    <section className="bg-ice px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <span className="font-technical text-xs uppercase tracking-[0.3em] text-blue">
            Perguntas frequentes
          </span>
          <h2 className="mt-3 font-heading text-3xl font-semibold text-navy sm:text-4xl">
            Dúvidas comuns antes da consulta
          </h2>
        </Reveal>

        <div className="mt-14 flex flex-col gap-12">
          {FAQ_GROUPS.map((group) => (
            <div key={group.title}>
              <h3 className="font-heading text-lg font-semibold text-blue">{group.title}</h3>
              <div className="mt-4 flex flex-col divide-y divide-mineral border-t border-mineral">
                {group.items.map((item) => {
                  const key = `${group.title}-${item.q}`;
                  const isOpen = openKey === key;
                  return (
                    <div key={key}>
                      <button
                        onClick={() => setOpenKey(isOpen ? null : key)}
                        aria-expanded={isOpen}
                        aria-controls={key}
                        className="flex w-full items-center justify-between gap-4 py-5 text-left min-h-[52px]"
                      >
                        <span className="font-medium text-navy">{item.q}</span>
                        <Plus
                          size={18}
                          aria-hidden
                          className={cn(
                            "shrink-0 text-blue transition-transform duration-300",
                            isOpen && "rotate-45"
                          )}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={key}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                            className="overflow-hidden"
                          >
                            <p className="pb-5 text-sm text-graphite/75">{item.a}</p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
