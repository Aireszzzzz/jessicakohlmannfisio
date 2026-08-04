import { Quote, ExternalLink } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { contact, googleRatingConfirmed, googleRatingText, testimonials } from "@/lib/site-data";

export function Testimonials() {
  return (
    <section className="relative bg-white py-24 lg:py-32" aria-labelledby="avaliacoes-title">
      <div className="container-app">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="avaliacoes-title" className="text-3xl text-purple-deep sm:text-4xl">
              Experiências compartilhadas
            </h2>
            {googleRatingConfirmed && (
              <p className="font-mono text-xs uppercase tracking-widest text-stone">{googleRatingText}</p>
            )}
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {testimonials.map((t, i) => (
            <Reveal key={t.author} delay={i * 0.1}>
              <figure className="relative h-full rounded-2xl border border-lavender/40 bg-mineral-fade p-8">
                <Quote className="text-lavender" size={28} aria-hidden="true" />
                <blockquote className="mt-4 font-serif text-lg leading-relaxed text-purple-deep sm:text-xl">
                  “{t.text}”
                </blockquote>
                <figcaption className="mt-5 text-sm text-stone">{t.author}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <p className="text-sm text-stone">Avaliações publicadas no Google.</p>
          <a
            href={contact.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-purple hover:text-purple-deep"
          >
            Ver avaliações no Google
            <ExternalLink size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
