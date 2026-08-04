import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import { DOCTOR } from "@/content/site";

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main className="mx-auto max-w-3xl px-6 py-20 sm:py-28">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm font-medium text-blue hover:text-navy"
      >
        <ArrowLeft size={16} aria-hidden />
        Voltar ao site
      </Link>
      <h1 className="mt-8 font-heading text-3xl font-semibold text-navy sm:text-4xl">{title}</h1>
      <p className="mt-2 text-sm text-graphite/50">
        {DOCTOR.displayName} · Última atualização: a definir na publicação
      </p>
      <div className="prose-legal mt-10 flex flex-col gap-6 text-graphite/85">{children}</div>
    </main>
  );
}
