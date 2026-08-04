"use client";

import { motion } from "framer-motion";
import { MANIFESTO } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";

export function Manifesto() {
  return (
    <section id="manifesto" className="bg-ice px-6 py-28 sm:py-36">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-10 text-center">
        <Reveal>
          <h2 className="font-editorial text-3xl italic leading-snug text-navy sm:text-4xl md:text-5xl">
            “{MANIFESTO.title}”
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="max-w-2xl text-base text-graphite/80 sm:text-lg">{MANIFESTO.text}</p>
        </Reveal>

        <motion.ul
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          transition={{ staggerChildren: 0.12, delayChildren: 0.2 }}
          className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-4 sm:gap-x-5"
        >
          {MANIFESTO.words.map((word, i) => (
            <motion.li
              key={word}
              variants={{
                hidden: { opacity: 0, y: 14 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
              }}
              className="flex items-center gap-3"
            >
              <span className="font-heading text-lg font-medium text-blue sm:text-xl">{word}</span>
              {i < MANIFESTO.words.length - 1 && (
                <span className="h-1 w-1 rounded-full bg-mineral" aria-hidden />
              )}
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
