import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { articles } from "@/lib/site-data";

export function EducationalContent() {
  return (
    <section id="conteudos" className="relative bg-white py-24 lg:py-32" aria-labelledby="conteudos-title">
      <div className="container-app">
        <Reveal>
          <h2 id="conteudos-title" className="max-w-2xl text-3xl text-purple-deep sm:text-4xl">
            Endocrinologia por diferentes perspectivas
          </h2>
          <p className="mt-5 max-w-xl text-base text-graphite/70">
            Conteúdos escritos e revisados pela Dra. Natália Mondini.
          </p>
        </Reveal>

        <div className="mt-14 flex flex-col">
          {articles.map((article, i) => (
            <Reveal key={article.id} delay={i * 0.04}>
              <a
                href={`#conteudos`}
                className="group flex items-center justify-between gap-4 border-b border-purple-deep/10 py-6 transition-colors duration-300 hover:bg-mist/50"
                style={{ paddingLeft: `${(i % 3) * 0.75}rem` }}
              >
                <div className="flex items-baseline gap-5">
                  <span className="font-mono text-xs text-lavender">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="font-serif text-lg text-purple-deep sm:text-xl">{article.title}</h3>
                </div>
                <ArrowUpRight
                  size={20}
                  className="shrink-0 text-purple opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                />
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
