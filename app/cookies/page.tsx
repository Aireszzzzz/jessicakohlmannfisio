import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/layout/LegalPageLayout";
import { doctor } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Política de Cookies",
  description: "Política de Cookies do site da Dra. Natália Mondini.",
};

export default function CookiesPage() {
  return (
    <LegalPageLayout title="Política de Cookies">
      <p>
        Este site de {doctor.fullNameDisplay} pode utilizar cookies e tecnologias semelhantes para
        garantir o funcionamento adequado das páginas e compreender, de forma agregada, como os
        visitantes utilizam o conteúdo.
      </p>

      <h2>O que são cookies</h2>
      <p>
        Cookies são pequenos arquivos de texto armazenados no seu navegador quando você visita um
        site. Eles ajudam o site a lembrar preferências e a melhorar a experiência de navegação.
      </p>

      <h2>Tipos de cookies utilizados</h2>
      <ul>
        <li>Cookies essenciais, necessários para o funcionamento básico do site.</li>
        <li>Cookies de desempenho, utilizados para entender como o site é utilizado e melhorá-lo.</li>
      </ul>

      <h2>Como gerenciar cookies</h2>
      <p>
        Você pode configurar seu navegador para bloquear ou excluir cookies a qualquer momento. A
        desativação de determinados cookies pode afetar a experiência de navegação em algumas
        partes do site.
      </p>
    </LegalPageLayout>
  );
}
