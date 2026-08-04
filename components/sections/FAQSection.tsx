"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { faqCategories } from "@/lib/site-data";
import { Reveal } from "@/components/ui/Reveal";

export function FAQSection() {
  const [openKey, setOpenKey] = useState<string | null>(null);

  return (
    <section className="relative bg-white py-24 lg:py-32" aria-labelledby="faq-title">
      <div className="container-app">
        <Reveal>
          <h2 id="faq-title" className="text-3xl text-purple-deep sm:text-4xl">
            Perguntas frequentes
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-x-12 lg:gap-y-14">
          {faqCategories.map((cat) => (
            <div key={cat.category}>
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-purple">{cat.category}</h3>
              <div className="mt-5 flex flex-col">
                {cat.items.map((item) => {
                  const key = `${cat.category}-${item.question}`;
                  const isOpen = openKey === key;
                  return (
                    <div key={key} className="border-b border-purple-deep/10">
                      <button
                        type="button"
                        onClick={() => setOpenKey(isOpen ? null : key)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 py-4 text-left"
                      >
                        <span className="text-sm font-medium text-graphite sm:text-base">{item.question}</span>
                        <motion.span
                          animate={{ rotate: isOpen ? 180 : 0 }}
                          transition={{ duration: 0.25 }}
                          className="shrink-0"
                        >
                          <ChevronDown size={16} className="text-purple" aria-hidden="true" />
                        </motion.span>
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                            className="overflow-hidden"
                          >
                            <p className="pb-4 text-sm leading-relaxed text-graphite/70">{item.answer}</p>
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
