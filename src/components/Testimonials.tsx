import { Star, ExternalLink } from "lucide-react";
import { TESTIMONIALS, GOOGLE_RATING_NOTE, LINKS } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";

export function Testimonials() {
  return (
    <section className="bg-white px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <span className="font-technical text-xs uppercase tracking-[0.3em] text-blue">
            Avaliações reais
          </span>
          <h2 className="mt-3 max-w-2xl font-heading text-3xl font-semibold text-navy sm:text-4xl">
            Experiências compartilhadas por pacientes
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {TESTIMONIALS.map((t, i) => (
            <Reveal
              key={t.author}
              delay={i * 0.08}
              className="flex flex-col justify-between rounded-3xl border border-mineral bg-ice p-8"
            >
              <div>
                <div className="flex gap-1 text-blue" aria-hidden>
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star key={idx} size={16} fill="currentColor" strokeWidth={0} />
                  ))}
                </div>
                <p className="mt-4 font-editorial text-lg italic leading-relaxed text-navy">
                  “{t.quote}”
                </p>
              </div>
              <span className="mt-6 font-technical text-xs uppercase tracking-wider text-graphite/60">
                {t.author} · Avaliação publicada no Google
              </span>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-graphite/60">{GOOGLE_RATING_NOTE}</p>
            <a
              href={LINKS.googleReviews}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue hover:text-navy"
            >
              Ver avaliações no Google
              <ExternalLink size={14} aria-hidden />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
