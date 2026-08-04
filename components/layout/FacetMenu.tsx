"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navItems, buildWhatsAppLink, defaultWhatsAppMessage } from "@/lib/site-data";

export function FacetMenu() {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      {/* Desktop: faixa fina vertical */}
      <nav
        aria-label="Navegação principal"
        className="fixed left-0 top-0 z-40 hidden h-full w-16 flex-col items-center justify-between border-r border-purple-deep/10 bg-white/80 py-8 backdrop-blur-md lg:flex"
      >
        <a href="#topo" aria-label="Ir para o início" className="flex h-8 w-8 items-center justify-center">
          <span className="block h-4 w-4 rotate-45 bg-purple" />
        </a>

        <ul className="flex flex-col items-center gap-2">
          {navItems.map((item) => (
            <li key={item.href} className="relative">
              <a
                href={item.href}
                onMouseEnter={() => setHovered(item.href)}
                onMouseLeave={() => setHovered(null)}
                onFocus={() => setHovered(item.href)}
                onBlur={() => setHovered(null)}
                className="relative z-10 flex h-11 w-11 items-center justify-center"
              >
                <span className="sr-only">{item.label}</span>
                <span aria-hidden="true" className="block h-1.5 w-1.5 rounded-full bg-purple-deep/50" />
              </a>
              <AnimatePresence>
                {hovered === item.href && (
                  <motion.a
                    href={item.href}
                    initial={{ opacity: 0, width: 0 }}
                    animate={{ opacity: 1, width: 200 }}
                    exit={{ opacity: 0, width: 0 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute left-14 top-1/2 flex h-11 -translate-y-1/2 items-center overflow-hidden whitespace-nowrap rounded-r-lg bg-purple/90 pl-4 pr-6 text-sm font-medium text-white shadow-facet backdrop-blur"
                  >
                    {item.label}
                  </motion.a>
                )}
              </AnimatePresence>
            </li>
          ))}
        </ul>

        <a
          href={buildWhatsAppLink(defaultWhatsAppMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-deep font-mono text-[10px] font-medium text-white transition-transform hover:scale-105"
          aria-label="Agendar consulta pelo WhatsApp"
        >
          WA
        </a>
      </nav>

      {/* Botão mobile */}
      <div className="fixed right-4 top-4 z-50 lg:hidden">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          className="flex h-12 w-12 items-center justify-center rounded-full border border-purple-deep/15 bg-white/90 text-purple-deep shadow-soft backdrop-blur"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile fullscreen */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 flex flex-col justify-center bg-white lg:hidden"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 [clip-path:polygon(0_0,55%_0,30%_100%,0%_100%)] bg-mist"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 [clip-path:polygon(100%_0,100%_100%,70%_100%,90%_0)] bg-lavender/40"
            />
            <ul className="relative z-10 flex flex-col gap-1 px-8">
              {navItems.map((item, i) => (
                <motion.li
                  key={item.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 * i, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="border-b border-purple-deep/10 py-4"
                >
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="font-serif text-3xl text-purple-deep"
                  >
                    {item.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="relative z-10 mt-8 px-8">
              <a
                href={buildWhatsAppLink(defaultWhatsAppMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-purple px-6 py-3.5 text-base font-medium text-white"
              >
                Agendar pelo WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
