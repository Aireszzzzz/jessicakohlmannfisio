"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { PortraitPlaceholder } from "@/components/ui/PortraitPlaceholder";
import { buildWhatsAppLink, contact, doctor, defaultWhatsAppMessage } from "@/lib/site-data";

const ease = [0.16, 1, 0.3, 1] as const;

export function PrismaHero() {
  const prefersReducedMotion = useReducedMotion();
  const planeTransition = (delay: number) =>
    prefersReducedMotion
      ? { duration: 0.4, delay: delay * 0.3 }
      : { duration: 1, delay, ease };

  return (
    <section id="topo" className="relative overflow-hidden bg-white pb-16 pt-28 lg:min-h-screen lg:pb-24 lg:pt-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-mineral-fade opacity-60" />

      <div className="container-app relative grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-6">
        {/* Texto */}
        <div className="relative z-20 lg:col-span-6 lg:pr-4">
          <motion.p
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={planeTransition(0.1)}
            className="font-mono text-xs uppercase tracking-[0.2em] text-purple"
          >
            {doctor.specialty} · {doctor.city}
          </motion.p>

          <motion.h1
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={planeTransition(0.2)}
            className="mt-5 max-w-xl text-4xl leading-[1.1] text-purple-deep sm:text-5xl lg:text-[3.4rem]"
          >
            Diferentes informações ajudam a compreender a sua saúde por inteiro
          </motion.h1>

          <motion.p
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={planeTransition(0.32)}
            className="mt-6 max-w-md text-lg text-graphite/80"
          >
            Endocrinologia com avaliação individualizada, orientação clara e acompanhamento em Boituva.
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={planeTransition(0.44)}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href={buildWhatsAppLink(defaultWhatsAppMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-purple px-7 py-4 text-base font-medium text-white shadow-facet transition-transform duration-300 hover:-translate-y-0.5 hover:bg-purple-deep"
            >
              Agendar uma consulta
            </a>
            <a
              href="#avaliacao"
              className="rounded-full border border-purple-deep/20 px-7 py-4 text-base font-medium text-purple-deep transition-colors duration-300 hover:bg-mist"
            >
              Como funciona a avaliação
            </a>
          </motion.div>

          <motion.dl
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={planeTransition(0.6)}
            className="mt-10 flex flex-wrap gap-x-8 gap-y-3 font-mono text-xs text-stone"
          >
            <div className="flex items-center gap-1.5">
              <dt className="uppercase">CRM</dt>
              <dd>{doctor.crm}</dd>
            </div>
            <div className="flex items-center gap-1.5">
              <dt className="uppercase">RQE</dt>
              <dd>{doctor.rqe}</dd>
            </div>
          </motion.dl>

          <motion.p
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={planeTransition(0.7)}
            className="mt-6 max-w-xs text-sm leading-relaxed text-stone"
          >
            {contact.addressLine1} — {contact.addressLine2}, Boituva.
          </motion.p>
        </div>

        {/* Prisma */}
        <div className="relative z-10 mx-auto aspect-[4/5] w-full max-w-md lg:col-span-6 lg:max-w-none">
          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={planeTransition(0.15)}
            className="relative h-full w-full"
          >
            {/* Plano roxo profundo, diagonal */}
            <motion.div
              aria-hidden="true"
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: -30, y: -20 }}
              animate={{ opacity: 0.9, x: 0, y: 0 }}
              transition={planeTransition(0.25)}
              className="absolute inset-[6%] [clip-path:polygon(0_0,78%_0,100%_100%,10%_100%)] bg-gradient-to-br from-purple-deep/85 to-purple/60"
            />
            {/* Fotografia parcialmente revelada */}
            <div className="absolute inset-[10%] overflow-hidden [clip-path:polygon(18%_0,100%_10%,88%_100%,0%_92%)] shadow-facet">
              <PortraitPlaceholder alt="Dra. Natália Mondini em seu consultório em Boituva" />
              <div className="absolute inset-0 bg-gradient-to-t from-purple-deep/30 via-transparent to-transparent" />
            </div>
            {/* Plano lavanda translúcido */}
            <motion.div
              aria-hidden="true"
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 24, y: 24 }}
              animate={{ opacity: 0.55, x: 0, y: 0 }}
              transition={planeTransition(0.38)}
              className="absolute inset-[2%] [clip-path:polygon(55%_0,100%_20%,100%_100%,70%_100%)] bg-lavender mix-blend-multiply"
            />
            {/* Reflexo sutil */}
            <motion.div
              aria-hidden="true"
              animate={prefersReducedMotion ? undefined : { opacity: [0.15, 0.35, 0.15] }}
              transition={prefersReducedMotion ? undefined : { duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-[14%] [clip-path:polygon(0_0,40%_0,10%_100%,0_100%)] bg-white/40"
            />
          </motion.div>

          {/* Marcadores tipográficos discretos */}
          <div aria-hidden="true" className="absolute -left-2 bottom-6 hidden font-mono text-[10px] uppercase tracking-widest text-stone lg:block">
            Sintomas · Histórico · Exames
          </div>
          <div aria-hidden="true" className="absolute -right-2 top-6 hidden font-mono text-[10px] uppercase tracking-widest text-stone lg:block">
            Rotina · Fases da vida
          </div>
        </div>
      </div>

      <motion.a
        href="#menu-facetas"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-stone lg:flex"
        aria-label="Rolar para ver mais"
      >
        <span className="font-mono text-[10px] uppercase tracking-widest">Rolar</span>
        <motion.span
          animate={prefersReducedMotion ? undefined : { y: [0, 6, 0] }}
          transition={prefersReducedMotion ? undefined : { duration: 1.8, repeat: Infinity }}
        >
          <ChevronDown size={18} />
        </motion.span>
      </motion.a>
    </section>
  );
}
