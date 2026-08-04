import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/layout/LegalPageLayout";
import { contact, doctor } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description: "Política de Privacidade do site da Dra. Natália Mondini.",
};

export default function PrivacidadePage() {
  return (
    <LegalPageLayout title="Política de Privacidade">
      <p>
        Esta Política de Privacidade explica como {doctor.fullNameDisplay} trata as informações
        coletadas por meio deste site, em conformidade com a Lei Geral de Proteção de Dados
        Pessoais (Lei nº 13.709/2018 — LGPD).
      </p>

      <h2>Quais dados coletamos</h2>
      <p>
        Coletamos apenas os dados fornecidos voluntariamente por você através do formulário de
        contato deste site: nome, número de WhatsApp, motivo geral do contato, período de
        preferência e mensagem opcional. Não solicitamos dados de saúde, exames, medicamentos ou
        qualquer informação médica sensível por meio deste site.
      </p>

      <h2>Finalidade do tratamento</h2>
      <p>
        Os dados fornecidos são utilizados exclusivamente para viabilizar o contato inicial e o
        agendamento de consultas, sendo direcionados ao canal de WhatsApp do consultório.
      </p>

      <h2>Compartilhamento de dados</h2>
      <p>
        Os dados informados não são vendidos, cedidos ou compartilhados com terceiros para fins de
        marketing. Podem ser utilizados serviços de terceiros para hospedagem e funcionamento
        técnico do site, sempre observando os padrões de segurança e confidencialidade.
      </p>

      <h2>Seus direitos</h2>
      <p>
        Você pode, a qualquer momento, solicitar a confirmação, o acesso, a correção ou a exclusão
        dos seus dados pessoais, entrando em contato pelo telefone {contact.phoneDisplay} ou pelo
        WhatsApp.
      </p>

      <h2>Segurança</h2>
      <p>
        Adotamos medidas técnicas e organizacionais razoáveis para proteger os dados pessoais
        contra acessos não autorizados e situações de perda, alteração ou vazamento.
      </p>

      <h2>Contato</h2>
      <p>
        Em caso de dúvidas sobre esta política, entre em contato pelo WhatsApp ou telefone{" "}
        {contact.phoneDisplay}.
      </p>
    </LegalPageLayout>
  );
}
