import { Instagram, Facebook } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { contact } from "@/lib/site-data";

export function SocialSection() {
  return (
    <section className="relative bg-white-mineral py-20 lg:py-24" aria-labelledby="social-title">
      <div className="container-app flex flex-col items-center gap-6 text-center">
        <Reveal>
          <h2 id="social-title" className="text-2xl text-purple-deep sm:text-3xl">
            Informação também faz parte do cuidado
          </h2>
          <p className="mx-auto mt-4 max-w-md text-base text-graphite/70">
            Acompanhe conteúdos educativos da Dra. Natália sobre Endocrinologia, metabolismo e
            saúde hormonal.
          </p>
        </Reveal>
        <Reveal delay={0.1} className="flex flex-wrap justify-center gap-4">
          <a
            href={contact.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-purple-deep/15 px-6 py-3 text-sm font-medium text-purple-deep transition-colors duration-300 hover:bg-mist"
          >
            <Instagram size={18} aria-hidden="true" />
            Acompanhar no Instagram
          </a>
          <a
            href={contact.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-purple-deep/15 px-6 py-3 text-sm font-medium text-purple-deep transition-colors duration-300 hover:bg-mist"
          >
            <Facebook size={18} aria-hidden="true" />
            Ver página no Facebook
          </a>
        </Reveal>
      </div>
    </section>
  );
}
