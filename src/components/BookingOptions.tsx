"use client";

import { useState, type FormEvent } from "react";
import { MessageCircle, CalendarClock, Phone, Send, ShieldAlert } from "lucide-react";
import {
  BOOKING_OPTIONS,
  FORM_REASONS,
  FORM_MODALITIES,
  FORM_PERIODS,
  FORM_SENSITIVE_NOTICE,
  buildFormWhatsappMessage,
  buildWhatsappLink,
} from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

const OPTION_ICONS = { whatsapp: MessageCircle, doctoralia: CalendarClock, telefone: Phone };

export function BookingOptions() {
  const [name, setName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [reason, setReason] = useState(FORM_REASONS[0]);
  const [modality, setModality] = useState(FORM_MODALITIES[0]);
  const [period, setPeriod] = useState(FORM_PERIODS[0]);
  const [message, setMessage] = useState("");
  const [accepted, setAccepted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name || !whatsapp || !accepted) return;
    const text = buildFormWhatsappMessage({ name, whatsapp, reason, modality, period, message });
    window.open(buildWhatsappLink(text), "_blank", "noopener,noreferrer");
  }

  return (
    <section id="agendamento" className="bg-ice px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <span className="font-technical text-xs uppercase tracking-[0.3em] text-blue">
            Agendamento
          </span>
          <h2 className="mt-3 max-w-2xl font-heading text-3xl font-semibold text-navy sm:text-4xl">
            Escolha como deseja agendar
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {BOOKING_OPTIONS.map((option, i) => {
            const Icon = OPTION_ICONS[option.id as keyof typeof OPTION_ICONS];
            return (
              <Reveal key={option.id} delay={i * 0.08}>
                <a
                  href={option.href}
                  target={option.href.startsWith("http") ? "_blank" : undefined}
                  rel={option.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className={cn(
                    "flex h-full flex-col gap-3 rounded-2xl border p-6 transition-colors",
                    option.isPrimary
                      ? "border-blue bg-blue text-white hover:bg-navy"
                      : "border-mineral bg-white text-navy hover:border-blue"
                  )}
                >
                  <Icon size={24} aria-hidden className={option.isPrimary ? "text-white" : "text-blue"} />
                  <h3 className="font-heading text-lg font-semibold">{option.title}</h3>
                  <p className={cn("text-sm", option.isPrimary ? "text-white/85" : "text-graphite/70")}>
                    {option.text}
                  </p>
                </a>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.15}>
          <div className="mt-16 rounded-3xl border border-mineral bg-white p-6 sm:p-10">
            <h3 className="font-heading text-xl font-semibold text-navy">
              Ou preencha o formulário
            </h3>
            <p className="mt-1 text-sm text-graphite/60">
              Enviaremos suas informações por WhatsApp para a equipe do consultório.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 grid gap-5 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="name" className="text-sm font-medium text-navy">
                  Nome
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="rounded-xl border border-mineral px-4 py-3 text-sm focus:border-blue"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="whatsapp" className="text-sm font-medium text-navy">
                  WhatsApp
                </label>
                <input
                  id="whatsapp"
                  type="tel"
                  required
                  placeholder="(14) 99999-9999"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  className="rounded-xl border border-mineral px-4 py-3 text-sm focus:border-blue"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="reason" className="text-sm font-medium text-navy">
                  Região ou motivo geral
                </label>
                <select
                  id="reason"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className="rounded-xl border border-mineral bg-white px-4 py-3 text-sm focus:border-blue"
                >
                  {FORM_REASONS.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="modality" className="text-sm font-medium text-navy">
                  Modalidade de atendimento
                </label>
                <select
                  id="modality"
                  value={modality}
                  onChange={(e) => setModality(e.target.value)}
                  className="rounded-xl border border-mineral bg-white px-4 py-3 text-sm focus:border-blue"
                >
                  {FORM_MODALITIES.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <label htmlFor="period" className="text-sm font-medium text-navy">
                  Melhor período
                </label>
                <select
                  id="period"
                  value={period}
                  onChange={(e) => setPeriod(e.target.value)}
                  className="rounded-xl border border-mineral bg-white px-4 py-3 text-sm focus:border-blue sm:max-w-xs"
                >
                  {FORM_PERIODS.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <label htmlFor="message" className="text-sm font-medium text-navy">
                  Mensagem (opcional)
                </label>
                <textarea
                  id="message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="resize-none rounded-xl border border-mineral px-4 py-3 text-sm focus:border-blue"
                />
              </div>

              <div className="flex items-start gap-3 rounded-xl bg-mist p-4 text-xs text-graphite/70 sm:col-span-2">
                <ShieldAlert size={16} className="mt-0.5 shrink-0 text-blue" aria-hidden />
                {FORM_SENSITIVE_NOTICE}
              </div>

              <div className="flex items-start gap-3 sm:col-span-2">
                <input
                  id="accept"
                  type="checkbox"
                  required
                  checked={accepted}
                  onChange={(e) => setAccepted(e.target.checked)}
                  className="mt-1 h-5 w-5 shrink-0 rounded border-mineral text-blue focus:ring-blue"
                />
                <label htmlFor="accept" className="text-sm text-graphite/80">
                  Li e aceito a{" "}
                  <a href="/politica-de-privacidade" className="font-medium text-blue underline">
                    Política de Privacidade
                  </a>
                  .
                </label>
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-blue px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-navy sm:col-span-2 sm:w-fit min-h-[48px]"
              >
                <Send size={16} aria-hidden />
                Enviar pelo WhatsApp
              </button>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
