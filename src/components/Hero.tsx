"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { MessageCircle, ChevronDown, Phone } from "lucide-react";
import { HipMotif } from "@/components/ui/HipMotif";
import { Button } from "@/components/ui/Button";
import {
  CLINIC,
  DOCTOR,
  LINKS,
  WHATSAPP_MESSAGES,
  buildWhatsappLink,
} from "@/content/site";

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const [pointer, setPointer] = useState<{ x: number; y: number } | null>(null);
  const shouldReduceMotion = useReducedMotion();

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (shouldReduceMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setPointer({ x, y });
  }

  return (
    <section
      id="topo"
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setPointer(null)}
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-white px-6 pt-24 pb-16 text-center lg:pt-16"
    >
      {/* Composição central geométrica */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-45 sm:opacity-60">
        <HipMotif className="h-[70vh] w-[70vh] max-w-[720px] max-h-[720px]" tone="blue" interactive={pointer} />
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 45% at 50% 42%, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.55) 55%, rgba(255,255,255,0) 80%)",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex max-w-3xl flex-col items-center gap-6"
      >
        <span className="font-technical text-xs uppercase tracking-[0.3em] text-blue">
          {DOCTOR.role} · {DOCTOR.specialtyHighlight}
        </span>

        <h1 className="font-heading text-4xl font-semibold leading-[1.1] text-navy sm:text-5xl md:text-6xl">
          Movimento com segurança começa por uma avaliação precisa
        </h1>

        <p className="max-w-xl text-balance text-base text-graphite/80 sm:text-lg">
          Ortopedia e Traumatologia Geral, com atendimento especializado em Quadril, na
          Clínica Santa Maria em Botucatu.
        </p>

        <div className="mt-2 flex flex-col items-center gap-4 sm:flex-row">
          <Button
            href={buildWhatsappLink(WHATSAPP_MESSAGES.general)}
            variant="primary"
            icon={<MessageCircle size={18} aria-hidden />}
          >
            Agendar uma consulta
          </Button>
          <Button href="#quadril" variant="secondary">
            Conhecer o atendimento
          </Button>
        </div>

        <a
          href={LINKS.doctoralia}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-medium text-blue underline-offset-4 hover:underline"
        >
          Ver agenda na Doctoralia
        </a>

        <div className="mt-6 flex flex-col items-center gap-1 font-technical text-xs text-graphite/60">
          <span>{CLINIC.name} — Centro de Botucatu, SP</span>
          <span className="flex items-center gap-1.5">
            <Phone size={12} aria-hidden /> {CLINIC.phoneDisplay}
          </span>
          <span>
            {DOCTOR.crm} · {DOCTOR.rqe}
          </span>
        </div>
      </motion.div>

      <motion.a
        href="#dor"
        aria-label="Rolar para a próxima seção"
        className="absolute bottom-8 z-10 flex flex-col items-center gap-1 text-graphite/50"
        animate={shouldReduceMotion ? {} : { y: [0, 8, 0] }}
        transition={shouldReduceMotion ? {} : { duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="font-technical text-[10px] uppercase tracking-widest">Rolar</span>
        <ChevronDown size={18} aria-hidden />
      </motion.a>
    </section>
  );
}
