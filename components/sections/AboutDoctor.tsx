"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PortraitPlaceholder } from "@/components/ui/PortraitPlaceholder";
import { Reveal } from "@/components/ui/Reveal";
import { doctor } from "@/lib/site-data";

const planes = [
  {
    id: "formacao",
    label: "Formação",
    items: [
      { term: "Especialidade", value: "Médica endocrinologista" },
      { term: "Formação", value: doctor.formacao },
      { term: "Residência", value: doctor.residencia },
      { term: "CRM", value: doctor.crm },
      { term: "RQE", value: doctor.rqe },
    ],
  },
  {
    id: "atendimento",
    label: "Atendimento",
    items: [
      { term: "", value: "Consultas em Boituva" },
      { term: "", value: "Avaliação individualizada" },
      { term: "", value: "Escuta" },
      { term: "", value: "Explicações claras" },
      { term: "", value: "Acompanhamento" },
    ],
  },
  {
    id: "atuacao",
    label: "Atuação",
    text: "A Dra. Natália Mondini é médica endocrinologista e realiza atendimento em Boituva. Sua consulta busca compreender os sintomas, o histórico, a rotina, os exames e os tratamentos anteriores dentro do contexto de cada paciente. O objetivo é organizar as informações, investigar o que precisa de atenção e construir orientações individualizadas com clareza e responsabilidade.",
  },
];

export function AboutDoctor() {
  const [activeId, setActiveId] = useState(planes[0].id);
  const active = planes.find((p) => p.id === activeId) ?? planes[0];

  return (
    <section id="sobre" className="relative bg-white-mineral py-24 lg:py-32" aria-labelledby="sobre-title">
      <div className="container-app grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <Reveal>
            <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-2xl shadow-facet">
              <PortraitPlaceholder alt={`${doctor.fullNameDisplay}, médica endocrinologista`} />
              <div
                aria-hidden="true"
                className="absolute inset-0 [clip-path:polygon(0_0,38%_0,20%_100%,0_100%)] bg-purple-deep/50"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 [clip-path:polygon(45%_0,60%_0,42%_100%,27%_100%)] bg-lavender/40 mix-blend-multiply"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 [clip-path:polygon(100%_60%,100%_100%,70%_100%)] bg-purple/40"
              />
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-purple">Perfil multidimensional</p>
            <h2 id="sobre-title" className="mt-4 text-3xl text-purple-deep sm:text-4xl">
              {doctor.fullNameDisplay}
            </h2>
          </Reveal>

          <div className="mt-8 flex gap-2" role="tablist" aria-label="Planos do perfil">
            {planes.map((plane, i) => (
              <button
                key={plane.id}
                role="tab"
                aria-selected={activeId === plane.id}
                onClick={() => setActiveId(plane.id)}
                className={`rounded-full border px-5 py-2.5 text-sm font-medium transition-colors duration-300 ${
                  activeId === plane.id
                    ? "border-purple bg-purple text-white"
                    : "border-purple-deep/15 text-graphite hover:bg-mist"
                }`}
              >
                Plano {i + 1} · {plane.label}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              role="tabpanel"
              className="mt-8 min-h-[180px] rounded-2xl border border-lavender/40 bg-white p-8"
            >
              {"text" in active && active.text ? (
                <p className="max-w-xl text-base leading-relaxed text-graphite/80">{active.text}</p>
              ) : (
                <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {"items" in active &&
                    active.items?.map((item, idx) => (
                      <div key={idx} className="border-l-2 border-lavender pl-4">
                        {item.term && (
                          <dt className="font-mono text-[10px] uppercase tracking-widest text-stone">{item.term}</dt>
                        )}
                        <dd className="mt-1 text-base text-graphite">{item.value}</dd>
                      </div>
                    ))}
                </dl>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
