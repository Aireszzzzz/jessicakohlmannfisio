"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, MessageCircle } from "lucide-react";
import { NAV_AXES, NAV_SECONDARY, DOCTOR, WHATSAPP_MESSAGES, buildWhatsappLink } from "@/content/site";
import { useActiveSection } from "@/lib/useActiveSection";
import { cn } from "@/lib/cn";

const ALL_IDS = [...NAV_AXES.map((a) => a.id), ...NAV_SECONDARY.map((a) => a.id)];

export function AxisNav() {
  const active = useActiveSection(ALL_IDS);
  const [open, setOpen] = useState(false);
  const [nearFooter, setNearFooter] = useState(false);

  useEffect(() => {
    const footer = document.getElementById("rodape");
    if (!footer) return;
    const observer = new IntersectionObserver(([entry]) => setNearFooter(entry.isIntersecting), {
      rootMargin: "10% 0px 0px 0px",
    });
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Desktop: barra vertical fina de eixos */}
      <nav
        aria-label="Navegação por eixos"
        className={cn(
          "hidden lg:flex flex-col fixed top-1/2 -translate-y-1/2 left-6 z-40 gap-5 rounded-3xl border border-mineral/50 bg-white/85 py-6 pl-3 pr-5 shadow-[0_8px_30px_-12px_rgba(18,48,74,0.25)] backdrop-blur-md transition-opacity duration-300",
          nearFooter && "opacity-0 pointer-events-none"
        )}
      >
        <a
          href="#topo"
          className="mb-2 text-[11px] font-technical tracking-widest text-graphite/55 hover:text-blue transition-colors"
          aria-label="Voltar ao início"
        >
          {DOCTOR.displayName.split(" ").map((n) => n[0]).join("")}
        </a>
        <ul className="flex flex-col gap-4 border-l border-mineral pl-4">
          {NAV_AXES.map((axis) => {
            const isActive = active === axis.id;
            return (
              <li key={axis.id} className="relative">
                <a
                  href={`#${axis.id}`}
                  className={cn(
                    "group flex items-center gap-3 py-1 text-xs font-medium uppercase tracking-[0.15em] transition-colors",
                    isActive ? "text-navy" : "text-graphite/55 hover:text-blue"
                  )}
                >
                  <span
                    className={cn(
                      "h-1.5 w-1.5 rounded-full transition-all",
                      isActive ? "bg-blue scale-125" : "bg-mineral group-hover:bg-blue"
                    )}
                  />
                  {axis.label}
                </a>
              </li>
            );
          })}
        </ul>
        <ul className="flex flex-col gap-3 border-l border-mineral pl-4 mt-2">
          {NAV_SECONDARY.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className="text-[11px] font-medium uppercase tracking-[0.1em] text-graphite/55 hover:text-blue transition-colors"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Header mobile + toggle */}
      <header className="lg:hidden fixed top-0 inset-x-0 z-50 flex items-center justify-between px-5 py-3 bg-white/90 backdrop-blur border-b border-mineral/60">
        <a href="#topo" className="font-heading font-semibold text-navy text-sm">
          {DOCTOR.displayName}
        </a>
        <button
          onClick={() => setOpen(true)}
          aria-label="Abrir menu de navegação"
          aria-expanded={open}
          className="p-2 rounded-full hover:bg-mist"
        >
          <Menu className="text-navy" size={24} />
        </button>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden fixed inset-0 z-[60] bg-navy text-white flex flex-col"
            role="dialog"
            aria-modal="true"
            aria-label="Menu de navegação"
          >
            <div className="flex items-center justify-between px-5 py-4">
              <span className="font-heading font-semibold">{DOCTOR.displayName}</span>
              <button
                onClick={() => setOpen(false)}
                aria-label="Fechar menu"
                className="p-2 rounded-full hover:bg-white/10"
              >
                <X size={26} />
              </button>
            </div>
            <motion.nav
              initial="hidden"
              animate="visible"
              className="flex-1 flex flex-col justify-center gap-2 px-6"
            >
              {[...NAV_AXES, ...NAV_SECONDARY].map((item, i) => (
                <motion.a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.4 }}
                  className="py-4 text-3xl font-heading font-semibold border-b border-white/10 min-h-[56px] flex items-center"
                >
                  {item.label}
                </motion.a>
              ))}
            </motion.nav>
            <div className="p-6">
              <a
                href={buildWhatsappLink(WHATSAPP_MESSAGES.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full rounded-full bg-blue py-4 text-base font-semibold min-h-[56px]"
              >
                <MessageCircle size={20} aria-hidden />
                Agendar pelo WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
