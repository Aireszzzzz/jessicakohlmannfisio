"use client";

import { FormEvent, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { contact, contactFormPeriods, contactFormReasons } from "@/lib/site-data";

export function ContactForm() {
  const [accepted, setAccepted] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [reason, setReason] = useState(contactFormReasons[0]);
  const [period, setPeriod] = useState(contactFormPeriods[0]);
  const [message, setMessage] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!accepted) return;

    const lines = [
      "Olá! Gostaria de agendar uma consulta com a Dra. Natália Mondini.",
      `Nome: ${name}`,
      `WhatsApp: ${phone}`,
      `Motivo: ${reason}`,
      `Melhor período: ${period}`,
      message ? `Mensagem: ${message}` : null,
    ].filter(Boolean);

    const url = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <section id="formulario" className="relative bg-white py-24 lg:py-32" aria-labelledby="form-title">
      <div className="container-app grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <Reveal>
            <h2 id="form-title" className="text-3xl text-purple-deep sm:text-4xl">
              Envie uma mensagem
            </h2>
            <p className="mt-5 max-w-sm text-base text-graphite/70">
              Preencha os campos abaixo para ser direcionado ao WhatsApp com sua mensagem já
              preparada.
            </p>
          </Reveal>
        </div>

        <div className="lg:col-span-8">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="name" className="text-sm font-medium text-graphite">
                Nome
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="rounded-lg border border-purple-deep/15 bg-white-mineral px-4 py-3 text-sm text-graphite outline-none transition-colors focus:border-purple"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="phone" className="text-sm font-medium text-graphite">
                WhatsApp
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="(15) 99999-9999"
                className="rounded-lg border border-purple-deep/15 bg-white-mineral px-4 py-3 text-sm text-graphite outline-none transition-colors focus:border-purple"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="reason" className="text-sm font-medium text-graphite">
                Motivo geral
              </label>
              <select
                id="reason"
                name="reason"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className="rounded-lg border border-purple-deep/15 bg-white-mineral px-4 py-3 text-sm text-graphite outline-none transition-colors focus:border-purple"
              >
                {contactFormReasons.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="period" className="text-sm font-medium text-graphite">
                Melhor período
              </label>
              <select
                id="period"
                name="period"
                value={period}
                onChange={(e) => setPeriod(e.target.value)}
                className="rounded-lg border border-purple-deep/15 bg-white-mineral px-4 py-3 text-sm text-graphite outline-none transition-colors focus:border-purple"
              >
                {contactFormPeriods.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5 sm:col-span-2">
              <label htmlFor="message" className="text-sm font-medium text-graphite">
                Mensagem opcional
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="rounded-lg border border-purple-deep/15 bg-white-mineral px-4 py-3 text-sm text-graphite outline-none transition-colors focus:border-purple"
              />
              <p className="mt-1 text-xs text-stone">Não envie informações médicas sensíveis por este formulário.</p>
            </div>

            <div className="flex items-start gap-3 sm:col-span-2">
              <input
                id="accept"
                name="accept"
                type="checkbox"
                required
                checked={accepted}
                onChange={(e) => setAccepted(e.target.checked)}
                className="mt-1 h-4 w-4 shrink-0 rounded border-purple-deep/30 text-purple focus-visible:outline-purple"
              />
              <label htmlFor="accept" className="text-sm text-graphite/80">
                Li e aceito a{" "}
                <a href="/privacidade" className="text-purple underline hover:text-purple-deep">
                  Política de Privacidade
                </a>
                .
              </label>
            </div>

            <div className="sm:col-span-2">
              <button
                type="submit"
                disabled={!accepted}
                className="rounded-full bg-purple px-7 py-3.5 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-purple-deep disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0"
              >
                Enviar pelo WhatsApp
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
