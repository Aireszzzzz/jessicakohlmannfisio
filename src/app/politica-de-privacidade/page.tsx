import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { CLINIC, DOCTOR } from "@/content/site";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description: "Política de Privacidade do site do Dr. Jônatas Giacomini.",
};

export default function PoliticaDePrivacidadePage() {
  return (
    <LegalPage title="Política de Privacidade">
      <p>
        Esta Política de Privacidade explica como {DOCTOR.fullName} e a equipe da {CLINIC.name}{" "}
        tratam as informações fornecidas por visitantes deste site, em conformidade com a Lei
        Geral de Proteção de Dados (LGPD — Lei nº 13.709/2018).
      </p>

      <section>
        <h2 className="font-heading text-xl font-semibold text-navy">
          1. Quais dados coletamos
        </h2>
        <p className="mt-2">
          Coletamos apenas os dados que você opta por fornecer voluntariamente, como nome,
          telefone/WhatsApp, motivo geral de contato, modalidade de atendimento, melhor período e
          mensagens opcionais enviadas pelo formulário de agendamento. Não solicitamos exames,
          laudos, diagnósticos ou outros dados sensíveis de saúde por meio deste site.
        </p>
      </section>

      <section>
        <h2 className="font-heading text-xl font-semibold text-navy">
          2. Como os dados são utilizados
        </h2>
        <p className="mt-2">
          As informações enviadas pelo formulário são utilizadas exclusivamente para viabilizar o
          contato e o agendamento de consultas, sendo encaminhadas diretamente para o WhatsApp da
          equipe do consultório.
        </p>
      </section>

      <section>
        <h2 className="font-heading text-xl font-semibold text-navy">
          3. Compartilhamento de dados
        </h2>
        <p className="mt-2">
          Os dados fornecidos não são vendidos ou compartilhados com terceiros para fins de
          marketing. Podem ser utilizados serviços de terceiros para hospedagem do site, mapas e
          comunicação (como WhatsApp e Google Maps), sujeitos às políticas de privacidade dessas
          plataformas.
        </p>
      </section>

      <section>
        <h2 className="font-heading text-xl font-semibold text-navy">4. Seus direitos</h2>
        <p className="mt-2">
          Você pode solicitar, a qualquer momento, informações sobre os dados fornecidos,
          correção, ou exclusão, entrando em contato diretamente com a equipe do consultório pelo
          WhatsApp ou telefone informados neste site.
        </p>
      </section>

      <section>
        <h2 className="font-heading text-xl font-semibold text-navy">5. Contato</h2>
        <p className="mt-2">
          Dúvidas sobre esta política podem ser esclarecidas com a equipe da {CLINIC.name} pelo
          telefone {CLINIC.phoneDisplay}.
        </p>
      </section>
    </LegalPage>
  );
}
