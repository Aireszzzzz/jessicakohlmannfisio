import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/layout/LegalPageLayout";
import { doctor } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Termos de Uso",
  description: "Termos de Uso do site da Dra. Natália Mondini.",
};

export default function TermosPage() {
  return (
    <LegalPageLayout title="Termos de Uso">
      <p>
        Ao acessar este site, você concorda com os termos descritos abaixo. Este site é mantido
        para apresentar informações institucionais sobre o atendimento de {doctor.fullNameDisplay},
        médica endocrinologista.
      </p>

      <h2>Caráter informativo</h2>
      <p>
        Todo o conteúdo deste site possui caráter informativo e educativo. Ele não substitui uma
        consulta médica, não constitui diagnóstico e não deve ser utilizado como base para decisões
        de tratamento. Diagnósticos, exames, medicamentos e tratamentos dependem sempre de
        avaliação individualizada, realizada presencialmente.
      </p>

      <h2>Emergências</h2>
      <p>Em situações de emergência, procure imediatamente um serviço de pronto atendimento.</p>

      <h2>Uso do conteúdo</h2>
      <p>
        Os textos, imagens e elementos visuais deste site são de uso exclusivo deste projeto,
        não podendo ser reproduzidos sem autorização prévia.
      </p>

      <h2>Formulário de contato</h2>
      <p>
        O formulário disponível neste site destina-se a um primeiro contato para agendamento. Não
        envie informações médicas sensíveis, como diagnósticos, exames ou histórico médico
        completo, por meio deste canal.
      </p>

      <h2>Alterações</h2>
      <p>
        Estes termos podem ser atualizados periodicamente para refletir mudanças no funcionamento
        do site ou do atendimento.
      </p>
    </LegalPageLayout>
  );
}
