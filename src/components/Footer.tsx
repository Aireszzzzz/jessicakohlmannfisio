import Link from "next/link";
import { MessageCircle, MapPin, CalendarClock } from "lucide-react";
import {
  DOCTOR,
  CLINIC,
  LINKS,
  WHATSAPP_MESSAGES,
  buildWhatsappLink,
  LEGAL_DISCLAIMER,
  EMERGENCY_FOOTER_NOTICE,
} from "@/content/site";

function InstagramGlyph() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer id="rodape" className="bg-graphite px-6 pb-10 pt-16 text-white/80">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="font-heading text-lg font-semibold text-white">{DOCTOR.fullName}</h3>
            <p className="mt-1 text-sm">{DOCTOR.role}</p>
            <p className="text-sm text-white/60">{DOCTOR.specialtyHighlight}</p>
            <p className="mt-3 font-technical text-xs text-white/50">
              {DOCTOR.crm} · {DOCTOR.rqe}
            </p>
          </div>

          <div>
            <h4 className="font-technical text-xs uppercase tracking-wider text-white/50">
              {CLINIC.name}
            </h4>
            <address className="mt-3 flex items-start gap-2 text-sm not-italic">
              <MapPin size={15} className="mt-0.5 shrink-0" aria-hidden />
              {CLINIC.addressLine1}, {CLINIC.addressLine2} — CEP {CLINIC.zip}
            </address>
            <p className="mt-2 text-sm">{CLINIC.phoneDisplay}</p>
            <p className="mt-2 text-sm text-white/60">{CLINIC.hoursNote}</p>
          </div>

          <div>
            <h4 className="font-technical text-xs uppercase tracking-wider text-white/50">
              Agendamento
            </h4>
            <ul className="mt-3 flex flex-col gap-2 text-sm">
              <li>
                <a
                  href={buildWhatsappLink(WHATSAPP_MESSAGES.general)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white"
                >
                  <MessageCircle size={15} aria-hidden /> WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={LINKS.doctoralia}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white"
                >
                  <CalendarClock size={15} aria-hidden /> Doctoralia
                </a>
              </li>
              <li>
                <a
                  href={LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white"
                >
                  <InstagramGlyph /> Instagram
                </a>
              </li>
              <li>
                <a
                  href={LINKS.googleMapsDirections}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white"
                >
                  <MapPin size={15} aria-hidden /> Google Maps
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-technical text-xs uppercase tracking-wider text-white/50">
              Institucional
            </h4>
            <ul className="mt-3 flex flex-col gap-2 text-sm">
              <li>
                <Link href="/politica-de-privacidade" className="hover:text-white">
                  Política de Privacidade
                </Link>
              </li>
              <li>
                <Link href="/politica-de-cookies" className="hover:text-white">
                  Política de Cookies
                </Link>
              </li>
              <li>
                <Link href="/termos-de-uso" className="hover:text-white">
                  Termos de Uso
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-8 text-xs leading-relaxed text-white/50">
          <p>{LEGAL_DISCLAIMER}</p>
          <p>{EMERGENCY_FOOTER_NOTICE}</p>
          <p className="mt-4">
            © {new Date().getFullYear()} {DOCTOR.fullName}. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
