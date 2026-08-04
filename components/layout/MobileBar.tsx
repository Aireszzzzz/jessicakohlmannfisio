import { MessageCircle, Navigation, Phone } from "lucide-react";
import { buildWhatsAppLink, contact, defaultWhatsAppMessage } from "@/lib/site-data";

export function MobileBar() {
  return (
    <nav
      aria-label="Contato rápido"
      className="fixed inset-x-0 bottom-0 z-40 flex border-t border-purple-deep/10 bg-white/95 backdrop-blur-md lg:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <a
        href={buildWhatsAppLink(defaultWhatsAppMessage)}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-1 flex-col items-center gap-1 py-3 text-purple-deep"
      >
        <MessageCircle size={20} aria-hidden="true" />
        <span className="text-[11px] font-medium">WhatsApp</span>
      </a>
      <a href={contact.phoneHref} className="flex flex-1 flex-col items-center gap-1 border-x border-purple-deep/10 py-3 text-purple-deep">
        <Phone size={20} aria-hidden="true" />
        <span className="text-[11px] font-medium">Ligar</span>
      </a>
      <a
        href={`https://www.google.com/maps/dir/?api=1&destination=${contact.mapsQuery}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-1 flex-col items-center gap-1 py-3 text-purple-deep"
      >
        <Navigation size={20} aria-hidden="true" />
        <span className="text-[11px] font-medium">Rota</span>
      </a>
    </nav>
  );
}
