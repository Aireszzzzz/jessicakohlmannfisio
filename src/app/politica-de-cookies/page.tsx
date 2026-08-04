import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { DOCTOR } from "@/content/site";

export const metadata: Metadata = {
  title: "Política de Cookies",
  description: "Política de Cookies do site do Dr. Jônatas Giacomini.",
};

export default function PoliticaDeCookiesPage() {
  return (
    <LegalPage title="Política de Cookies">
      <p>
        Este site do {DOCTOR.displayName} pode utilizar cookies e tecnologias semelhantes para
        garantir o funcionamento adequado das páginas e, quando aplicável, para métricas gerais de
        audiência.
      </p>

      <section>
        <h2 className="font-heading text-xl font-semibold text-navy">1. O que são cookies</h2>
        <p className="mt-2">
          Cookies são pequenos arquivos armazenados no seu navegador que ajudam a lembrar
          preferências e a entender, de forma agregada, como o site é utilizado.
        </p>
      </section>

      <section>
        <h2 className="font-heading text-xl font-semibold text-navy">2. Tipos de cookies utilizados</h2>
        <p className="mt-2">
          Podem ser utilizados cookies essenciais, necessários para o funcionamento do site, e
          cookies de análise, que ajudam a entender o uso geral das páginas. Este site não utiliza
          cookies para fins de diagnóstico médico ou coleta de dados de saúde.
        </p>
      </section>

      <section>
        <h2 className="font-heading text-xl font-semibold text-navy">3. Gerenciamento de cookies</h2>
        <p className="mt-2">
          Você pode gerenciar ou desativar cookies diretamente nas configurações do seu navegador.
          A desativação de determinados cookies pode afetar algumas funcionalidades do site.
        </p>
      </section>
    </LegalPage>
  );
}
