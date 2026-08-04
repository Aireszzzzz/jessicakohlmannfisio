"use client";

import { MessageCircle, CalendarCheck, Navigation } from "lucide-react";
import { LINKS, WHATSAPP_MESSAGES, buildWhatsappLink } from "@/content/site";

export function MobileBottomBar() {
  return (
    <nav
      aria-label="Ações rápidas"
      className="md:hidden fixed bottom-0 inset-x-0 z-50 grid grid-cols-3 border-t border-mineral bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80 pb-[env(safe-area-inset-bottom)]"
    >
      <a
        href={buildWhatsappLink(WHATSAPP_MESSAGES.general)}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center justify-center gap-1 py-3 text-xs font-medium text-graphite active:bg-mist min-h-[56px]"
      >
        <MessageCircle size={20} className="text-blue" aria-hidden />
        WhatsApp
      </a>
      <a
        href="#agendamento"
        className="flex flex-col items-center justify-center gap-1 py-3 text-xs font-semibold text-white bg-blue active:bg-navy min-h-[56px]"
      >
        <CalendarCheck size={20} aria-hidden />
        Agendar
      </a>
      <a
        href={LINKS.googleMapsDirections}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center justify-center gap-1 py-3 text-xs font-medium text-graphite active:bg-mist min-h-[56px]"
      >
        <Navigation size={20} className="text-blue" aria-hidden />
        Rota
      </a>
    </nav>
  );
}
