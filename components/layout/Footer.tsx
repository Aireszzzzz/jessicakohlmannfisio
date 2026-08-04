import Link from "next/link";
import { contact, doctor, scheduleNotice, buildWhatsAppLink, defaultWhatsAppMessage } from "@/lib/site-data";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t-2 border-purple bg-white pt-16">
      <div className="container-app grid grid-cols-1 gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-serif text-xl text-purple-deep">{doctor.fullNameDisplay}</p>
          <p className="mt-1 text-sm text-stone">Médica endocrinologista</p>
          <p className="mt-4 font-mono text-xs text-stone">CRM: {doctor.crm}</p>
          <p className="font-mono text-xs text-stone">RQE: {doctor.rqe}</p>
        </div>

        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-purple">Contato</p>
          <ul className="mt-4 flex flex-col gap-2 text-sm text-graphite/80">
            <li>
              <a href={contact.phoneHref} className="hover:text-purple-deep">
                {contact.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={buildWhatsAppLink(defaultWhatsAppMessage)} target="_blank" rel="noopener noreferrer" className="hover:text-purple-deep">
                WhatsApp
              </a>
            </li>
            <li>
              <a href={contact.instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-purple-deep">
                Instagram
              </a>
            </li>
            <li>
              <a href={contact.facebookUrl} target="_blank" rel="noopener noreferrer" className="hover:text-purple-deep">
                Facebook
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-purple">Endereço</p>
          <address className="mt-4 text-sm not-italic leading-relaxed text-graphite/80">
            {contact.addressLine1}
            <br />
            {contact.addressLine2}
            <br />
            {contact.addressLine3} — CEP {contact.cep}
          </address>
          <a
            href={`https://www.google.com/maps/dir/?api=1&destination=${contact.mapsQuery}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block text-sm text-purple hover:text-purple-deep"
          >
            Ver no Google Maps
          </a>
          <p className="mt-4 text-sm text-graphite/70">{scheduleNotice}</p>
        </div>

        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-purple">Institucional</p>
          <ul className="mt-4 flex flex-col gap-2 text-sm text-graphite/80">
            <li>
              <Link href="/privacidade" className="hover:text-purple-deep">
                Política de Privacidade
              </Link>
            </li>
            <li>
              <Link href="/cookies" className="hover:text-purple-deep">
                Política de Cookies
              </Link>
            </li>
            <li>
              <Link href="/termos" className="hover:text-purple-deep">
                Termos de Uso
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-purple-deep/10 bg-mist/40 py-6">
        <div className="container-app flex flex-col gap-3 text-xs leading-relaxed text-stone">
          <p>
            Este site possui caráter informativo e não substitui uma consulta médica. Diagnósticos,
            exames, medicamentos e tratamentos dependem de avaliação individualizada.
          </p>
          <p>Em situações de emergência, procure um serviço de pronto atendimento.</p>
          <p className="pt-2 pb-24 lg:pb-2">
            © {year} {doctor.fullNameDisplay}. Todos os direitos reservados. · Desenvolvimento: Prisma Endócrino
          </p>
        </div>
      </div>
    </footer>
  );
}
