"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/cn";

type HipMotifProps = {
  className?: string;
  tone?: "blue" | "light";
  interactive?: { x: number; y: number } | null;
};

/**
 * Composição geométrica abstrata inspirada no eixo do quadril: círculos concêntricos
 * (cabeça femoral / acetábulo), eixos ortogonais (estabilidade) e um anel orbital
 * (mobilidade). Não é uma ilustração anatômica realista.
 */
export function HipMotif({ className, tone = "blue", interactive = null }: HipMotifProps) {
  const shouldReduceMotion = useReducedMotion();
  const stroke = tone === "blue" ? "#176B9C" : "#EAF5FA";
  const strokeSoft = tone === "blue" ? "#398EB8" : "#D9EDF7";
  const accent = "#4DA9B5";

  const tilt = interactive && !shouldReduceMotion
    ? { rotateX: -interactive.y * 6, rotateY: interactive.x * 6 }
    : { rotateX: 0, rotateY: 0 };

  return (
    <motion.div
      className={cn("relative", className)}
      style={{ perspective: 800 }}
      animate={tilt}
      transition={{ type: "spring", stiffness: 60, damping: 20 }}
    >
      <svg viewBox="0 0 400 400" fill="none" className="w-full h-full" aria-hidden="true">
        {/* eixos ortogonais */}
        <motion.g
          animate={shouldReduceMotion ? {} : { rotate: 360 }}
          transition={shouldReduceMotion ? {} : { duration: 40, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "200px 200px" }}
        >
          <line x1="200" y1="45" x2="200" y2="355" stroke={strokeSoft} strokeWidth="1" strokeDasharray="2 6" />
          <line x1="45" y1="200" x2="355" y2="200" stroke={strokeSoft} strokeWidth="1" strokeDasharray="2 6" />
        </motion.g>

        {/* anéis de mobilidade */}
        <motion.circle
          cx="200"
          cy="200"
          r="150"
          stroke={strokeSoft}
          strokeWidth="1"
          animate={shouldReduceMotion ? {} : { rotate: -360 }}
          transition={shouldReduceMotion ? {} : { duration: 60, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "200px 200px" }}
        />
        <circle cx="200" cy="200" r="110" stroke={stroke} strokeWidth="1.5" opacity="0.5" />

        {/* acetábulo (soquete) */}
        <circle cx="200" cy="200" r="72" stroke={stroke} strokeWidth="2" />

        {/* cabeça femoral orbitando dentro do soquete: equilíbrio */}
        <motion.g
          animate={shouldReduceMotion ? {} : { rotate: 360 }}
          transition={shouldReduceMotion ? {} : { duration: 18, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "200px 200px" }}
        >
          <circle cx="200" cy="140" r="10" fill={accent} />
        </motion.g>

        {/* núcleo central: ponto de conexão */}
        <motion.circle
          cx="200"
          cy="200"
          r="34"
          fill={tone === "blue" ? "#EAF5FA" : "#FFFFFF"}
          fillOpacity={tone === "blue" ? 0.8 : 0.15}
          animate={shouldReduceMotion ? {} : { scale: [1, 1.05, 1] }}
          transition={shouldReduceMotion ? {} : { duration: 4, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "200px 200px" }}
        />
        <circle cx="200" cy="200" r="34" stroke={stroke} strokeWidth="1.5" fill="none" />

        {/* pontos de apoio / estabilidade */}
        {[0, 90, 180, 270].map((angle) => {
          const rad = (angle * Math.PI) / 180;
          const r = 150;
          const x = 200 + r * Math.cos(rad);
          const y = 200 + r * Math.sin(rad);
          return <circle key={angle} cx={x} cy={y} r="3.5" fill={stroke} />;
        })}
      </svg>
    </motion.div>
  );
}
