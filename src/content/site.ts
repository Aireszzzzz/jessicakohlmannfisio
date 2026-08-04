/**
 * Fonte única de dados do site — edite aqui para atualizar qualquer informação exibida.
 *
 * Campos marcados com "[CONFIRMAR]" ainda não foram validados pelo consultório e
 * NÃO devem ser publicados sem confirmação. Nenhum dado clínico, técnica cirúrgica,
 * convênio, horário ou credencial foi inventado — todos os campos incertos estão
 * sinalizados explicitamente para revisão antes da publicação.
 */

export const DOCTOR = {
  fullName: "Dr. Jônatas Laurindo Giacomini",
  displayName: "Dr. Jônatas Giacomini",
  role: "Ortopedista e Traumatologista",
  specialtyHighlight: "Especialista em Quadril",
  crm: "[CRM — CONFIRMAR]",
  rqe: "[RQE de Ortopedia e Traumatologia — CONFIRMAR]",
  hipCredential: "[Registro/título de especialização em Quadril — CONFIRMAR]",
  education: "[Formação acadêmica — CONFIRMAR]",
  residency: "[Residência médica — CONFIRMAR]",
  hipFellowship: "[Fellowship/especialização em Quadril — CONFIRMAR]",
  societies: [] as string[], // adicionar somente sociedades médicas confirmadas
};

export const CLINIC = {
  name: "Clínica Santa Maria",
  city: "Botucatu – SP",
  addressLine1: "Rua Major Leônidas Cardoso, 853",
  addressLine2: "Centro, Botucatu – SP",
  zip: "18602-010",
  fullAddress:
    "Rua Major Leônidas Cardoso, 853 — Centro, Botucatu – SP, CEP 18602-010",
  phoneDisplay: "(14) 99856-3389",
  phoneE164: "+5514998563389",
  whatsappNumber: "5514998563389",
  mapsQuery: "Rua Major Leônidas Cardoso, 853, Centro, Botucatu - SP, 18602-010",
  hoursNote:
    "Consultas realizadas com horário agendado. Consulte a disponibilidade pelo WhatsApp ou pela Doctoralia.",
};

export const LINKS = {
  whatsappBase: `https://wa.me/${CLINIC.whatsappNumber}`,
  doctoralia: "[INSERIR LINK EXATO DO PERFIL NA DOCTORALIA]",
  instagram: "[INSERIR LINK DO INSTAGRAM]",
  instagramHandle: "[@INSERIR]",
  currentSite: "",
  googleReviews: "[INSERIR LINK DO PERFIL NO GOOGLE]",
  googleMapsDirections: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    CLINIC.mapsQuery
  )}`,
  googleMapsEmbed: `https://www.google.com/maps?q=${encodeURIComponent(
    CLINIC.mapsQuery
  )}&output=embed`,
  tel: `tel:${CLINIC.phoneE164}`,
};

export function buildWhatsappLink(message: string) {
  return `${LINKS.whatsappBase}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_MESSAGES = {
  general:
    "Olá! Gostaria de receber informações sobre o atendimento do Dr. Jônatas Giacomini e consultar os horários disponíveis.",
  hip: "Olá! Tenho dor ou limitação relacionada ao quadril e gostaria de agendar uma avaliação com o Dr. Jônatas Giacomini.",
  trauma:
    "Olá! Sofri um trauma e gostaria de consultar a disponibilidade para uma avaliação ortopédica.",
  postOp:
    "Olá! Gostaria de receber informações sobre acompanhamento ortopédico durante a recuperação de uma cirurgia.",
  secondOpinion:
    "Olá! Gostaria de agendar uma consulta para segunda avaliação ortopédica com o Dr. Jônatas Giacomini.",
  hipEvaluation:
    "Olá! Gostaria de agendar uma consulta para avaliação do quadril com o Dr. Jônatas Giacomini.",
  insurance:
    "Olá! Gostaria de confirmar a modalidade de atendimento (particular, Unimed, Clube Prever ou reembolso) para uma consulta com o Dr. Jônatas Giacomini.",
  location:
    "Olá! Gostaria de confirmar como chegar até a Clínica Santa Maria para minha consulta com o Dr. Jônatas Giacomini.",
};

export const NAV_AXES = [
  { id: "dor", label: "Dor" },
  { id: "movimento", label: "Movimento" },
  { id: "quadril", label: "Quadril" },
  { id: "recuperacao", label: "Recuperação" },
] as const;

export const NAV_SECONDARY = [
  { id: "sobre", label: "Dr. Jônatas" },
  { id: "clinica", label: "Clínica" },
  { id: "agendamento", label: "Agendamento" },
] as const;

export type NeedOption = {
  id: string;
  label: string;
  explanation: string;
  whatsappMessage: string;
};

export const NEEDS_OPTIONS: NeedOption[] = [
  {
    id: "dor-desconforto",
    label: "Estou com dor ou desconforto",
    explanation:
      "Dores articulares ou musculares podem ter diferentes origens. Uma avaliação ajuda a entender o quadro antes de definir qualquer conduta.",
    whatsappMessage:
      "Olá! Estou com dor ou desconforto e gostaria de agendar uma avaliação ortopédica com o Dr. Jônatas Giacomini.",
  },
  {
    id: "queda-trauma",
    label: "Sofri uma queda ou trauma",
    explanation:
      "Traumas podem afetar ossos, articulações ou tecidos moles de formas variadas. A avaliação orienta os próximos passos com segurança.",
    whatsappMessage: WHATSAPP_MESSAGES.trauma,
  },
  {
    id: "dificuldade-caminhar",
    label: "Tenho dificuldade para caminhar",
    explanation:
      "A dificuldade para caminhar pode estar relacionada a diferentes articulações e estruturas. Uma avaliação funcional ajuda a compreender a causa.",
    whatsappMessage:
      "Olá! Tenho dificuldade para caminhar e gostaria de agendar uma avaliação com o Dr. Jônatas Giacomini.",
  },
  {
    id: "dor-quadril",
    label: "Tenho dor no quadril",
    explanation:
      "A dor no quadril pode se manifestar na virilha, na lateral ou na região glútea, e pode ter diferentes causas. A avaliação especializada esclarece o quadro.",
    whatsappMessage: WHATSAPP_MESSAGES.hip,
  },
  {
    id: "limitacao-movimento",
    label: "Tenho limitação de movimento",
    explanation:
      "A limitação de movimento pode ter origem articular, muscular ou neurológica. A avaliação identifica a extensão e as possíveis causas.",
    whatsappMessage:
      "Olá! Tenho limitação de movimento e gostaria de agendar uma avaliação ortopédica com o Dr. Jônatas Giacomini.",
  },
  {
    id: "lesao-esportiva",
    label: "Pratico atividade física e senti uma lesão",
    explanation:
      "Lesões relacionadas à atividade física variam bastante em origem e intensidade. A avaliação orienta o cuidado adequado ao seu caso.",
    whatsappMessage:
      "Olá! Sofri uma lesão praticando atividade física e gostaria de agendar uma avaliação ortopédica com o Dr. Jônatas Giacomini.",
  },
  {
    id: "pos-operatorio",
    label: "Estou me recuperando de uma cirurgia",
    explanation:
      "O acompanhamento durante a recuperação cirúrgica ajuda a monitorar a evolução e ajustar orientações quando necessário.",
    whatsappMessage: WHATSAPP_MESSAGES.postOp,
  },
  {
    id: "segunda-opiniao",
    label: "Quero uma segunda avaliação",
    explanation:
      "Uma segunda avaliação pode ajudar a compreender melhor o diagnóstico, revisar exames e conversar sobre as possibilidades de tratamento.",
    whatsappMessage: WHATSAPP_MESSAGES.secondOpinion,
  },
  {
    id: "acompanhamento",
    label: "Preciso acompanhar uma condição ortopédica",
    explanation:
      "Condições ortopédicas de evolução mais longa costumam se beneficiar de acompanhamento regular e ajustes de conduta ao longo do tempo.",
    whatsappMessage:
      "Olá! Preciso acompanhar uma condição ortopédica e gostaria de agendar uma consulta com o Dr. Jônatas Giacomini.",
  },
  {
    id: "conversar",
    label: "Quero conversar diretamente durante a consulta",
    explanation:
      "Nem toda dúvida precisa de uma resposta pronta no site. Muitas vezes o mais seguro é conversar diretamente durante a consulta.",
    whatsappMessage: WHATSAPP_MESSAGES.general,
  },
];

export const NEEDS_DISCLAIMER =
  "Diferentes condições podem causar sintomas semelhantes. Esta seção tem caráter apenas orientativo e não substitui uma avaliação médica.";

export const MANIFESTO = {
  title: "Dor e limitação não contam a história completa do movimento.",
  text: "Uma avaliação ortopédica considera sintomas, histórico, mobilidade, força, atividades diárias, exames e objetivos do paciente antes de definir os próximos passos.",
  words: ["Dor", "Mobilidade", "Estabilidade", "Força", "Função", "Recuperação"],
};

/**
 * EXIBIR SOMENTE REGIÕES E CONDIÇÕES CONFIRMADAS PELO DR. JÔNATAS.
 * O mapa abaixo tem caráter educativo geral e não constitui diagnóstico.
 * Revisar com o consultório antes da publicação — remover regiões fora da atuação confirmada.
 */
export type BodyRegion = {
  id: string;
  label: string;
  isHighlight?: boolean;
  info: string;
  reasons: string[];
};

export const BODY_REGIONS: BodyRegion[] = [
  {
    id: "ombro",
    label: "Ombro",
    info: "Dores, limitações ou traumas no ombro podem estar relacionados a diferentes estruturas articulares e musculares.",
    reasons: ["Dor ao levantar o braço", "Limitação de movimento", "Trauma ou queda"],
  },
  {
    id: "cotovelo",
    label: "Cotovelo",
    info: "Dores ou limitações no cotovelo podem ter origem articular, muscular ou tendínea.",
    reasons: ["Dor localizada", "Dificuldade de movimento", "Trauma"],
  },
  {
    id: "mao-punho",
    label: "Mão e punho",
    info: "Alterações na mão e no punho podem afetar força de preensão e atividades cotidianas.",
    reasons: ["Dor ou inchaço", "Formigamento", "Trauma ou queda"],
  },
  {
    id: "coluna",
    label: "Coluna",
    info: "Dores na coluna podem ter diferentes origens e intensidades, exigindo avaliação individualizada.",
    reasons: ["Dor lombar ou torácica", "Limitação de movimento", "Irradiação para membros"],
  },
  {
    id: "quadril",
    label: "Quadril",
    isHighlight: true,
    info: "O quadril conecta tronco e membros inferiores e é uma área de atuação especializada do Dr. Jônatas Giacomini.",
    reasons: [
      "Dor na virilha ou lateral do quadril",
      "Dificuldade para caminhar ou calçar sapatos",
      "Acompanhamento de artrose ou segunda opinião",
    ],
  },
  {
    id: "joelho",
    label: "Joelho",
    info: "O joelho é uma articulação de carga frequentemente relacionada a traumas e alterações degenerativas.",
    reasons: ["Dor ao caminhar ou subir escadas", "Instabilidade", "Trauma esportivo"],
  },
  {
    id: "pe-tornozelo",
    label: "Pé e tornozelo",
    info: "Entorses, dores e alterações no pé e tornozelo afetam diretamente o equilíbrio e a marcha.",
    reasons: ["Entorse recente", "Dor ao apoiar o pé", "Instabilidade ao caminhar"],
  },
  {
    id: "trauma-geral",
    label: "Trauma geral",
    info: "Traumas podem afetar diferentes regiões do corpo de forma isolada ou combinada.",
    reasons: ["Quedas", "Acidentes", "Impactos esportivos"],
  },
];

export const BODY_MAP_DISCLAIMER =
  "As informações acima têm caráter educativo geral. O atendimento depende da atuação confirmada do Dr. Jônatas Giacomini e de avaliação individual — esta ferramenta não realiza diagnóstico.";

export const HIP_REASONS = [
  "Dor na virilha",
  "Dor lateral no quadril",
  "Dor na região glútea",
  "Limitação de movimento",
  "Dificuldade para caminhar",
  "Estalos associados a sintomas",
  "Dificuldade para calçar sapatos",
  "Dor ao sentar ou levantar",
  "Lesões traumáticas",
  "Acompanhamento de artrose",
  "Revisão após procedimentos",
  "Segunda opinião",
];

export const HIP_PATHS = [
  {
    id: "conservador",
    title: "Tratamento conservador",
    text: "Possibilidades não cirúrgicas podem ser consideradas de acordo com o diagnóstico, o quadro clínico e as necessidades do paciente.",
  },
  {
    id: "procedimentos",
    title: "Procedimentos",
    text: "Algumas condições podem exigir procedimentos específicos, definidos após avaliação.",
  },
  {
    id: "cirurgia",
    title: "Cirurgia",
    text: "A indicação cirúrgica depende do diagnóstico, da intensidade dos sintomas, das limitações, dos exames e da resposta a outros tratamentos.",
  },
];

export const GENERAL_ORTHO_AREAS = [
  "Dores articulares",
  "Lesões musculares",
  "Entorses",
  "Contusões",
  "Fraturas",
  "Lesões esportivas",
  "Tendinites",
  "Bursites",
  "Alterações degenerativas",
  "Acompanhamento pós-operatório",
  "Avaliação de exames",
  "Segunda opinião",
];

export const EMERGENCY_NOTICE =
  "Situações de emergência, traumas graves ou sintomas intensos podem exigir atendimento imediato em serviço hospitalar.";

export const ASSESSMENT_MODULES = [
  {
    id: "01",
    title: "História",
    text: "Conversa sobre sintomas, trauma, início da dor, rotina e tratamentos anteriores.",
  },
  {
    id: "02",
    title: "Movimento",
    text: "Avaliação da mobilidade e das limitações relacionadas às atividades.",
  },
  {
    id: "03",
    title: "Força e estabilidade",
    text: "Observação funcional de acordo com a região e a necessidade clínica.",
  },
  {
    id: "04",
    title: "Exames",
    text: "Análise de radiografias, ressonâncias ou outros exames existentes, quando aplicável.",
  },
  {
    id: "05",
    title: "Plano",
    text: "Explicação das possibilidades, prioridades e próximos passos.",
  },
  {
    id: "06",
    title: "Acompanhamento",
    text: "Revisão da evolução e adaptação das orientações quando necessário.",
  },
];

export const NON_SURGICAL_CARE = [
  "Orientações",
  "Ajustes de atividade",
  "Medicamentos prescritos individualmente",
  "Fisioterapia",
  "Reabilitação",
  "Infiltrações ou procedimentos, se confirmados",
  "Acompanhamento",
  "Encaminhamentos",
];

export const SURGICAL_CARE_CONDITIONS = [
  "Existe indicação clínica",
  "Há limitação importante",
  "Exames e avaliação sustentam a indicação",
  "Outras opções não foram suficientes",
  "A relação entre riscos e benefícios foi discutida",
];

export const RECOVERY_PHASES = [
  { id: "proteger", title: "Proteger", text: "Cuidados iniciais e respeito às orientações." },
  {
    id: "recuperar-movimento",
    title: "Recuperar movimento",
    text: "Evolução da mobilidade conforme indicação.",
  },
  {
    id: "recuperar-funcao",
    title: "Recuperar função",
    text: "Trabalho progressivo para atividades do cotidiano.",
  },
  { id: "reavaliar", title: "Reavaliar", text: "Acompanhamento da evolução e das dificuldades." },
  {
    id: "retornar",
    title: "Retornar",
    text: "Retorno gradual às atividades conforme a condição clínica.",
  },
];

export const RECOVERY_NOTICE =
  "O tempo de recuperação varia conforme diagnóstico, procedimento, idade, saúde geral e resposta individual.";

export const SECOND_OPINION_ITEMS = [
  "Revisão do histórico",
  "Avaliação dos exames",
  "Discussão das opções",
  "Riscos e benefícios",
  "Possibilidades cirúrgicas ou não cirúrgicas",
  "Expectativas",
  "Próximos passos",
];

export const CLINIC_HIGHLIGHTS = [
  "Localização central",
  "Consultórios climatizados",
  "Wi-Fi",
  "Recepção",
  "Café e comodidades",
  "Estacionamento próximo",
  "Vaga para pessoas com deficiência",
  "Centro cirúrgico para pequenos procedimentos",
  "Proximidade de laboratórios",
  "Proximidade de centros de imagem",
  "Proximidade do Hospital Misericórdia Unimed",
];

export const INSURANCE_MODALITIES = [
  {
    id: "particular",
    title: "Particular",
    text: "Agendamento direto com a equipe.",
  },
  {
    id: "unimed",
    title: "Unimed",
    text: "Consulte planos, cobertura e necessidade de autorização.",
  },
  {
    id: "clube-prever",
    title: "Clube Prever",
    text: "Consulte as condições e orientações para agendamento.",
  },
  {
    id: "reembolso",
    title: "Reembolso",
    text: "Solicite informações sobre documentos, recibos e reembolso conforme as regras do seu plano.",
  },
];

export const INSURANCE_NOTICE = "Cobertura e autorização dependem das regras de cada operadora.";

export const CHECKLIST_ITEMS = [
  "Documento de identificação",
  "Carteirinha do convênio, quando aplicável",
  "Exames de imagem",
  "Laudos",
  "Lista de medicamentos",
  "Informações sobre cirurgias anteriores",
  "Histórico de traumas",
  "Informações sobre fisioterapia",
  "Dúvidas que deseja esclarecer",
];

export type Testimonial = {
  quote: string;
  author: string;
};

/**
 * Somente depoimentos completos e autorizados. A avaliação de Maria Pereira foi recebida
 * incompleta ("...e o Dr...") e NÃO deve ser publicada até que o texto completo seja fornecido.
 */
export const TESTIMONIALS: Testimonial[] = [
  {
    quote: "Profissional top e uma pessoa extremamente gente boa.",
    author: "Tulio Munhoz",
  },
  {
    quote: "Além disso, o ambiente do consultório é impecável — bem organizado e acolhedor.",
    author: "Lucas Satiro",
  },
];

export const GOOGLE_RATING_NOTE =
  "Nota 5,0 no Google, com 196 avaliações. [CONFIRMAR antes da publicação]";

export const FAQ_GROUPS = [
  {
    title: "Dor e trauma",
    items: [
      {
        q: "Quando procurar um ortopedista?",
        a: "Entre em contato com a equipe para receber informações atualizadas.",
      },
      {
        q: "O consultório atende urgências?",
        a: "O consultório não substitui o atendimento de emergência. Situações de emergência, traumas graves ou sintomas intensos podem exigir atendimento imediato em serviço hospitalar.",
      },
      {
        q: "O que devo fazer após uma queda?",
        a: "Entre em contato com a equipe para receber orientações atualizadas sobre agendamento e, em casos graves, procure um serviço de pronto atendimento.",
      },
      {
        q: "É necessário levar exames?",
        a: "Exames de imagem e laudos anteriores, quando existirem, ajudam na avaliação. Confirme com a equipe quais documentos são recomendados para o seu caso.",
      },
      {
        q: "Uma fratura pode ser tratada no consultório?",
        a: "Depende do tipo e da gravidade da fratura. Entre em contato com a equipe para receber informações atualizadas.",
      },
    ],
  },
  {
    title: "Quadril",
    items: [
      {
        q: "Quais sintomas podem justificar uma avaliação?",
        a: "Dor na virilha, dor lateral no quadril, dor glútea, limitação de movimento ou dificuldade para caminhar podem justificar uma avaliação especializada.",
      },
      {
        q: "Toda dor no quadril vem da articulação?",
        a: "Não necessariamente. Diferentes estruturas podem causar sintomas semelhantes, por isso a avaliação é individual.",
      },
      {
        q: "Quando uma cirurgia pode ser considerada?",
        a: "A indicação cirúrgica depende do diagnóstico, da intensidade dos sintomas, das limitações, dos exames e da resposta a outros tratamentos.",
      },
      {
        q: "O tratamento sempre é cirúrgico?",
        a: "Não. Possibilidades não cirúrgicas podem ser consideradas de acordo com o diagnóstico e o quadro clínico de cada paciente.",
      },
      {
        q: "Como funciona uma segunda opinião?",
        a: "Uma segunda avaliação revisa histórico e exames e discute as possibilidades de tratamento, sem depreciar avaliações anteriores.",
      },
    ],
  },
  {
    title: "Consulta",
    items: [
      {
        q: "Como funciona a primeira avaliação?",
        a: "A avaliação considera história, movimento, força, exames existentes e objetivos do paciente antes de definir os próximos passos.",
      },
      {
        q: "O que devo levar?",
        a: "Documento de identificação, carteirinha do convênio quando aplicável, exames de imagem, laudos e lista de medicamentos. Confirme com a equipe quais documentos serão necessários.",
      },
      {
        q: "Quanto tempo dura a consulta?",
        a: "Entre em contato com a equipe para receber informações atualizadas.",
      },
      {
        q: "Posso levar exames de outro médico?",
        a: "Sim, exames e laudos anteriores ajudam na avaliação.",
      },
      {
        q: "Como funcionam os retornos?",
        a: "Entre em contato com a equipe para receber informações atualizadas.",
      },
    ],
  },
  {
    title: "Clínica e agendamento",
    items: [
      {
        q: "Como agendar pela Doctoralia?",
        a: "Acesse o perfil do Dr. Jônatas Giacomini na Doctoralia pelo link disponível neste site para consultar horários disponíveis.",
      },
      {
        q: "Quais são os horários?",
        a: CLINIC.hoursNote,
      },
      {
        q: "A clínica possui estacionamento?",
        a: "A Clínica Santa Maria conta com estacionamento próximo. Confirme detalhes com a equipe.",
      },
      {
        q: "O atendimento é particular?",
        a: "O atendimento particular está disponível. Consulte a equipe para confirmar cobertura, autorização e condições de outras modalidades.",
      },
      {
        q: "Aceita Unimed?",
        a: "Consulte a equipe para confirmar planos, cobertura e necessidade de autorização.",
      },
      {
        q: "Como funciona o Clube Prever?",
        a: "Consulte a equipe para confirmar as condições e orientações para agendamento pelo Clube Prever.",
      },
      {
        q: "É possível solicitar reembolso?",
        a: "Solicite à equipe informações sobre documentos, recibos e reembolso conforme as regras do seu plano.",
      },
      {
        q: "Onde fica a Clínica Santa Maria?",
        a: CLINIC.fullAddress,
      },
    ],
  },
];

export const SEO = {
  title: "Dr. Jônatas Giacomini | Ortopedista e Especialista em Quadril em Botucatu",
  description:
    "Atendimento em Ortopedia e Traumatologia com o Dr. Jônatas Giacomini, especialista em Quadril, na Clínica Santa Maria em Botucatu.",
};

export const LEGAL_DISCLAIMER =
  "Este site possui caráter informativo e não substitui uma consulta médica. Diagnósticos, tratamentos, procedimentos e cirurgias dependem de avaliação individualizada.";

export const EMERGENCY_FOOTER_NOTICE =
  "Em situações de emergência, traumas graves, deformidades, perda de movimento, sangramento ou dor intensa, procure um serviço de pronto atendimento.";

export const BOOKING_OPTIONS = [
  {
    id: "whatsapp",
    title: "WhatsApp",
    text: "Converse diretamente com a equipe.",
    href: buildWhatsappLink(WHATSAPP_MESSAGES.general),
    isPrimary: true,
  },
  {
    id: "doctoralia",
    title: "Doctoralia",
    text: "Consulte os horários disponíveis na agenda on-line.",
    href: LINKS.doctoralia,
    isPrimary: false,
  },
  {
    id: "telefone",
    title: "Telefone",
    text: "Entre em contato por ligação.",
    href: LINKS.tel,
    isPrimary: false,
  },
];

export const FORM_REASONS = [
  "Quadril",
  "Dor articular",
  "Trauma",
  "Lesão esportiva",
  "Fratura",
  "Pós-operatório",
  "Segunda opinião",
  "Procedimento",
  "Retorno",
  "Outro assunto",
];

export const FORM_MODALITIES = [
  "Particular",
  "Unimed",
  "Clube Prever",
  "Reembolso",
  "Preciso de orientação sobre a modalidade",
];

export const FORM_PERIODS = ["Manhã", "Tarde", "Fim de tarde", "Sem preferência"];

export const FORM_SENSITIVE_NOTICE =
  "Não envie exames ou informações médicas sensíveis por este formulário.";

export function buildFormWhatsappMessage(data: {
  name: string;
  whatsapp: string;
  reason: string;
  modality: string;
  period: string;
  message?: string;
}) {
  const lines = [
    "Olá! Gostaria de agendar uma consulta com o Dr. Jônatas Giacomini.",
    `Nome: ${data.name}`,
    `WhatsApp para contato: ${data.whatsapp}`,
    `Motivo: ${data.reason}`,
    `Modalidade de atendimento: ${data.modality}`,
    `Melhor período: ${data.period}`,
  ];
  if (data.message) {
    lines.push(`Mensagem: ${data.message}`);
  }
  return lines.join("\n");
}
