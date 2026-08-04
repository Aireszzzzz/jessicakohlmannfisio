import { MapPin, Navigation, Phone } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { CopyButton } from "@/components/ui/CopyButton";
import { buildWhatsAppLink, contact, defaultWhatsAppMessage, scheduleNotice } from "@/lib/site-data";

export function Location() {
  return (
    <section id="localizacao" className="relative bg-white-mineral py-24 lg:py-32" aria-labelledby="localizacao-title">
      <div className="container-app">
        <Reveal>
          <h2 id="localizacao-title" className="text-3xl text-purple-deep sm:text-4xl">
            Consulta em Boituva
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-0 overflow-hidden rounded-2xl border border-lavender/40 shadow-facet lg:grid-cols-12">
          <div className="relative order-2 h-72 lg:order-1 lg:col-span-7 lg:h-auto">
            <iframe
              title="Mapa de localização do consultório da Dra. Natália Mondini em Boituva"
              src={`https://www.google.com/maps?q=${contact.mapsQuery}&output=embed`}
              className="h-full w-full grayscale-[15%]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="relative order-1 bg-white/90 p-8 backdrop-blur-sm sm:p-10 lg:order-2 lg:col-span-5">
            <p className="font-serif text-xl text-purple-deep">Dra. Natália Mondini</p>
            <address className="mt-4 flex items-start gap-3 not-italic text-graphite/80">
              <MapPin size={18} className="mt-1 shrink-0 text-purple" aria-hidden="true" />
              <span>
                {contact.addressLine1}
                <br />
                {contact.addressLine2}
                <br />
                {contact.addressLine3} — CEP {contact.cep}
              </span>
            </address>

            <p className="mt-5 flex items-center gap-3 text-graphite/80">
              <Phone size={18} className="shrink-0 text-purple" aria-hidden="true" />
              <a href={contact.phoneHref} className="hover:text-purple-deep">
                {contact.phoneDisplay}
              </a>
            </p>

            <p className="mt-6 text-sm leading-relaxed text-stone">{scheduleNotice}</p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={buildWhatsAppLink(defaultWhatsAppMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-purple px-5 py-3 text-sm font-medium text-white transition-transform duration-300 hover:-translate-y-0.5 hover:bg-purple-deep"
              >
                Falar pelo WhatsApp
              </a>
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${contact.mapsQuery}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-purple-deep/20 px-5 py-3 text-sm font-medium text-purple-deep hover:bg-mist"
              >
                <Navigation size={16} aria-hidden="true" />
                Traçar rota
              </a>
              <a
                href={contact.phoneHref}
                className="rounded-full border border-purple-deep/20 px-5 py-3 text-sm font-medium text-purple-deep hover:bg-mist"
              >
                Ligar
              </a>
              <CopyButton value={contact.addressFull} label="Copiar endereço" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
