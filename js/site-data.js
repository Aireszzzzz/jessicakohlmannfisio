/* Dados da clínica e das áreas de atuação — Jessica Kohlmann */

const CLINIC = {
  name: "Jessica Kohlmann",
  tagline: "Fisioterapia Integrativa",
  location: "Ilhabela — SP",
  phoneDisplay: "(12) 98858-8881",
  whatsapp: "5512988588881",
  hours: "Somente com hora marcada",
  modality: "Presencial e domiciliar",
  mapsQuery: "Ilhabela, SP",
};

const AREAS = [
  {
    id: "respiratoria",
    tag: "Respiratória",
    cardDesc: "Melhora a capacidade pulmonar, alivia a falta de ar e previne complicações.",
    heroTitle: "Fisioterapia respiratória",
    heroLead:
      "Melhora a capacidade pulmonar, alivia a falta de ar e ajuda a prevenir complicações — com avaliação individual antes de qualquer plano.",
    indications: [
      "Pessoas com falta de ar ou baixa capacidade respiratória",
      "Recuperação após quadros pulmonares",
      "Quem busca melhorar respiração e condicionamento",
    ],
    howItWorks:
      "A primeira sessão é uma avaliação completa: histórico, padrão respiratório e objetivos. A partir daí, monto um plano com exercícios e técnicas adequados ao seu caso, com acompanhamento a cada sessão.",
    whatToExpect:
      "Cada corpo responde no seu tempo. O plano é sempre individual e ajustado ao longo do acompanhamento — sem promessas de resultado, com foco no seu progresso real.",
    priceEval: "R$ 180",
    priceSession: "R$ 150",
  },
  {
    id: "ortopedica",
    tag: "Ortopédica",
    cardDesc: "Tratamento e recuperação de dores, lesões e disfunções musculoesqueléticas.",
    heroTitle: "Fisioterapia ortopédica",
    heroLead:
      "Tratamento e recuperação de dores, lesões e disfunções musculoesqueléticas — com um plano construído a partir da sua avaliação.",
    indications: [
      "Dores articulares, musculares ou na coluna",
      "Recuperação pós-cirúrgica ou pós-imobilização",
      "Lesões por esforço repetitivo ou má postura",
    ],
    howItWorks:
      "A avaliação identifica a origem da dor ou limitação, não só o sintoma. A partir disso, defino técnicas manuais, exercícios terapêuticos e orientações de movimento para o seu caso.",
    whatToExpect:
      "A evolução depende da causa e do tempo de queixa. O plano é revisado a cada retorno, sempre com foco em devolver função e reduzir dor de forma sustentável.",
    priceEval: "R$ 180",
    priceSession: "R$ 150",
  },
  {
    id: "preventiva",
    tag: "Preventiva",
    cardDesc: "Equilíbrio, postura e mobilidade para evitar futuras dores e lesões.",
    heroTitle: "Fisioterapia preventiva",
    heroLead:
      "Equilíbrio, postura e mobilidade trabalhados antes da dor aparecer — para reduzir o risco de futuras lesões.",
    indications: [
      "Quem já teve dores recorrentes e quer evitar que voltem",
      "Rotinas com muito tempo sentado ou movimentos repetitivos",
      "Quem quer envelhecer com mais mobilidade e equilíbrio",
    ],
    howItWorks:
      "A avaliação mapeia postura, mobilidade e pontos de sobrecarga. O plano combina exercícios de fortalecimento, mobilidade e orientações para o dia a dia.",
    whatToExpect:
      "Resultados em prevenção são construídos com constância. Acompanho a evolução a cada sessão e ajusto o plano conforme sua rotina muda.",
    priceEval: "R$ 180",
    priceSession: "R$ 150",
  },
  {
    id: "esportiva",
    tag: "Esportiva",
    cardDesc: "Reabilitação e preparo físico para quem pratica esporte ou quer voltar com segurança.",
    heroTitle: "Fisioterapia esportiva",
    heroLead:
      "Reabilitação de lesões e preparo físico para quem pratica esporte — ou quer voltar a praticar com segurança.",
    indications: [
      "Lesões relacionadas à prática esportiva",
      "Retorno ao esporte após afastamento ou cirurgia",
      "Atletas amadores ou profissionais buscando prevenção e desempenho",
    ],
    howItWorks:
      "A avaliação considera o esporte praticado, o histórico de lesões e os objetivos de desempenho. O plano une reabilitação, fortalecimento e trabalho específico para o gesto esportivo.",
    whatToExpect:
      "O retorno ao esporte é gradual e acompanhado de perto, com critérios claros de progressão — para voltar com segurança, não só com pressa.",
    priceEval: "R$ 180",
    priceSession: "R$ 150",
  },
  {
    id: "protocolo-postural",
    tag: "Protocolo postural",
    cardDesc: "Avaliação e plano individualizado para alinhar corpo, respiração e movimento.",
    heroTitle: "Protocolo postural",
    heroLead:
      "Avaliação completa e plano individualizado para alinhar corpo, respiração e movimento em um só programa.",
    indications: [
      "Quem sente que postura, respiração e dor estão conectadas",
      "Quem já passou por vários tratamentos pontuais sem resultado duradouro",
      "Quem quer um plano estruturado, não sessões avulsas",
    ],
    howItWorks:
      "O protocolo começa com uma avaliação ampla — postura, respiração e padrões de movimento — e organiza as sessões seguintes em etapas, com metas claras em cada uma.",
    whatToExpect:
      "Por unir várias frentes, o protocolo pede consistência. O acompanhamento é próximo, com reavaliações periódicas para ajustar o plano ao seu progresso.",
    priceEval: "R$ 220",
    priceSession: "R$ 150",
  },
];

function whatsappLink(context) {
  const message = `Olá! Gostaria de agendar uma avaliação de fisioterapia${context ? " (" + context + ")" : ""}.`;
  return `https://wa.me/${CLINIC.whatsapp}?text=${encodeURIComponent(message)}`;
}

const BRAND_ICON_SVG = `
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <circle cx="32" cy="26" r="5" fill="var(--orange)"></circle>
  <circle cx="68" cy="18" r="6" fill="var(--orange)"></circle>
  <path d="M50 22 C50 48, 50 58, 40 66 C31 73, 22 65, 30 58 C38 51, 50 54, 50 34" stroke="var(--navy-800)" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"></path>
  <path d="M50 26 C60 30, 66 38, 63 47" stroke="var(--sage-500)" stroke-width="4" fill="none" stroke-linecap="round"></path>
</svg>`;
