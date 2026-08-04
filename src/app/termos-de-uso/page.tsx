import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { DOCTOR, CLINIC } from "@/content/site";

export const metadata: Metadata = {
  title: "Termos de Uso",
  description: "Termos de Uso do site do Dr. Jônatas Giacomini.",
};

export default function TermosDeUsoPage() {
  return (
    <LegalPage title="Termos de Uso">
      <p>
        Ao acessar este site, você concorda com os termos descritos a seguir. Este site tem
        caráter informativo sobre o atendimento do {DOCTOR.fullName} na {CLINIC.name}, em
        Botucatu — SP.
      </p>

      <section>
        <h2 className="font-heading text-xl font-semibold text-navy">1. Caráter informativo</h2>
        <p className="mt-2">
          As informações apresentadas neste site possuem caráter educativo e informativo geral e
          não substituem uma consulta médica. Diagnósticos, tratamentos, procedimentos e cirurgias
          dependem sempre de avaliação individualizada.
        </p>
      </section>

      <section>
        <h2 className="font-heading text-xl font-semibold text-navy">2. Ferramentas educativas</h2>
        <p className="mt-2">
          Recursos interativos como o seletor de necessidades e o mapa funcional têm finalidade
          exclusivamente educativa e não realizam diagnóstico, classificação de gravidade ou
          indicação de tratamento.
        </p>
      </section>

      <section>
        <h2 className="font-heading text-xl font-semibold text-navy">3. Emergências</h2>
        <p className="mt-2">
          Este site e o consultório não substituem serviços de pronto atendimento. Em situações de
          emergência, traumas graves, deformidades, perda de movimento, sangramento ou dor
          intensa, procure imediatamente um serviço hospitalar.
        </p>
      </section>

      <section>
        <h2 className="font-heading text-xl font-semibold text-navy">4. Convênios e valores</h2>
        <p className="mt-2">
          Informações sobre convênios, cobertura e formas de atendimento estão sujeitas a
          confirmação e alteração pelas respectivas operadoras. Consulte a equipe do consultório
          para informações atualizadas.
        </p>
      </section>

      <section>
        <h2 className="font-heading text-xl font-semibold text-navy">5. Propriedade de conteúdo</h2>
        <p className="mt-2">
          Os textos, identidade visual e elementos gráficos deste site são de uso exclusivo do{" "}
          {DOCTOR.displayName} e não podem ser reproduzidos sem autorização.
        </p>
      </section>
    </LegalPage>
  );
}
