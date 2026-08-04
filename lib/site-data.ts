// ============================================================================
// DADOS EDITÁVEIS DO SITE — DRA. NATÁLIA MONDINI (PRISMA ENDÓCRINO)
// Todo texto exibido no site que depende de confirmação da médica está
// marcado com [A CONFIRMAR]. Substitua os valores abaixo antes da publicação.
// ============================================================================

export const doctor = {
  fullNameDisplay: "Dra. Natália Mondini",
  fullNameLegal: "Dra. Natália Mondini C. Dorighello", // [A CONFIRMAR] nome completo para uso público
  specialty: "Endocrinologia",
  crm: "[CRM A CONFIRMAR]",
  rqe: "[RQE A CONFIRMAR]",
  formacao: "[FORMAÇÃO A CONFIRMAR]",
  residencia: "[RESIDÊNCIA / ESPECIALIZAÇÃO A CONFIRMAR]",
  city: "Boituva – SP",
};

export const contact = {
  phoneDisplay: "(15) 99637-2865",
  phoneHref: "tel:+5515996372865",
  whatsappNumber: "5515996372865",
  addressLine1: "Rua José da Conceição Holtz, 61",
  addressLine2: "Residencial Primo",
  addressLine3: "Boituva – SP",
  cep: "18550-000",
  addressFull:
    "Rua José da Conceição Holtz, 61 — Residencial Primo, Boituva – SP, CEP 18550-000",
  mapsQuery: encodeURIComponent(
    "Rua José da Conceição Holtz, 61, Residencial Primo, Boituva - SP, 18550-000"
  ),
  instagramUrl: "#", // [INSERIR LINK DO INSTAGRAM]
  instagramHandle: "[USUÁRIO A CONFIRMAR]",
  facebookUrl: "#", // [INSERIR LINK DO FACEBOOK]
  currentSiteUrl: "", // [INSERIR LINK, CASO EXISTA]
  googleReviewsUrl: "#", // [INSERIR LINK DO PERFIL DO GOOGLE]
};

// Enquanto a grade completa não for confirmada, usar apenas a mensagem abaixo.
export const scheduleNotice =
  "Consultas realizadas com horário agendado. Consulte a disponibilidade pelo WhatsApp.";

export const hoursConfirmed = false;
export const confirmedHours: { day: string; hours: string }[] = [];

// Avaliações do Google — não publicar número/nota até confirmação explícita.
export const googleRatingConfirmed = false;
export const googleRatingText = "Nota 5,0 no Google, com 5 avaliações.";

export function buildWhatsAppLink(message: string) {
  return `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const defaultWhatsAppMessage =
  "Olá! Gostaria de receber informações sobre o atendimento da Dra. Natália Mondini e consultar os horários disponíveis.";

// ---------------------------------------------------------------------------
// Menu em facetas
// ---------------------------------------------------------------------------
export const navItems = [
  { label: "Avaliação", href: "#avaliacao" },
  { label: "Endocrinologia", href: "#areas" },
  { label: "Dra. Natália", href: "#sobre" },
  { label: "Consulta", href: "#consulta" },
  { label: "Conteúdos", href: "#conteudos" },
  { label: "Localização", href: "#localizacao" },
  { label: "Agendar", href: "#agendar" },
];

// ---------------------------------------------------------------------------
// Manifesto — revelação gradual, sem cards
// ---------------------------------------------------------------------------
export const manifestoWords = [
  "Escuta",
  "Contexto",
  "Investigação",
  "Interpretação",
  "Orientação",
  "Acompanhamento",
];

// ---------------------------------------------------------------------------
// "O que trouxe você até aqui?" — seletor de motivos
// ---------------------------------------------------------------------------
export type Reason = {
  id: string;
  label: string;
  explanation: string;
  notice: string;
  guidance: string;
  whatsappMessage: string;
};

export const reasons: Reason[] = [
  {
    id: "exames",
    label: "Tenho alterações em exames",
    explanation:
      "Um resultado fora da referência pode ter diferentes origens e nem sempre indica uma condição específica.",
    notice: "Situações muito diferentes podem gerar alterações semelhantes em exames.",
    guidance: "A avaliação individual ajuda a interpretar o resultado dentro do seu contexto clínico.",
    whatsappMessage:
      "Olá! Tenho alterações em exames e gostaria de agendar uma avaliação com a Dra. Natália.",
  },
  {
    id: "tireoide",
    label: "Quero avaliar a tireoide",
    explanation:
      "Alterações da tireoide podem se manifestar de formas variadas, e cada caso pede uma leitura individual.",
    notice: "Sintomas relacionados à tireoide também podem ter outras causas.",
    guidance: "Uma avaliação específica ajuda a entender o que está acontecendo com clareza.",
    whatsappMessage:
      "Olá! Gostaria de consultar os horários para uma avaliação relacionada à tireoide com a Dra. Natália Mondini.",
  },
  {
    id: "glicose",
    label: "Tenho dúvidas sobre glicose ou metabolismo",
    explanation:
      "Questões metabólicas envolvem diversos fatores — alimentação, rotina, histórico familiar e outros aspectos individuais.",
    notice: "Um valor isolado de glicose não define, sozinho, um diagnóstico.",
    guidance: "A avaliação reúne diferentes informações para uma orientação mais clara.",
    whatsappMessage:
      "Olá! Tenho dúvidas sobre glicose e metabolismo e gostaria de agendar uma avaliação com a Dra. Natália.",
  },
  {
    id: "acompanhamento",
    label: "Quero acompanhar uma condição já diagnosticada",
    explanation:
      "O acompanhamento contínuo permite observar a evolução ao longo do tempo e ajustar orientações quando necessário.",
    notice: "Cada condição evolui de forma diferente em cada pessoa.",
    guidance: "A consulta pode revisar o histórico e organizar os próximos passos.",
    whatsappMessage:
      "Olá! Já tenho uma condição diagnosticada e gostaria de agendar uma consulta de acompanhamento com a Dra. Natália.",
  },
  {
    id: "mudancas",
    label: "Percebi mudanças no meu corpo ou na rotina",
    explanation:
      "Mudanças percebidas ao longo do tempo podem ser informações relevantes para uma avaliação clínica.",
    notice: "Mudanças semelhantes podem ter causas muito diferentes entre pessoas.",
    guidance: "Vale conversar sobre o que foi percebido em uma consulta.",
    whatsappMessage:
      "Olá! Percebi mudanças na minha rotina e gostaria de agendar uma avaliação com a Dra. Natália.",
  },
  {
    id: "peso",
    label: "Quero conversar sobre peso e saúde",
    explanation:
      "Questões relacionadas ao peso podem envolver fatores metabólicos, biológicos, genéticos e da rotina — sem relação com padrões estéticos.",
    notice: "O peso é uma informação entre várias consideradas na avaliação, não uma meta isolada.",
    guidance: "A consulta busca compreender o contexto de saúde de cada pessoa.",
    whatsappMessage:
      "Olá! Gostaria de agendar uma consulta para conversar sobre peso e saúde metabólica com a Dra. Natália.",
  },
  {
    id: "fase-hormonal",
    label: "Estou passando por uma nova fase hormonal",
    explanation:
      "Diferentes fases da vida podem trazer novas necessidades de avaliação e acompanhamento.",
    notice: "Sintomas de fases hormonais distintas podem se sobrepor.",
    guidance: "Uma avaliação individual ajuda a entender o momento atual.",
    whatsappMessage:
      "Olá! Estou passando por uma nova fase hormonal e gostaria de agendar uma avaliação com a Dra. Natália.",
  },
  {
    id: "sintomas",
    label: "Tenho sintomas que desejo investigar",
    explanation:
      "Sintomas isolados podem ter múltiplas explicações e merecem ser investigados com cuidado.",
    notice: "Um sintoma isolado não define, por si só, um diagnóstico.",
    guidance: "A investigação clínica organiza as informações para uma conclusão mais segura.",
    whatsappMessage:
      "Olá! Tenho sintomas que gostaria de investigar e gostaria de agendar uma avaliação com a Dra. Natália.",
  },
  {
    id: "preventiva",
    label: "Quero uma avaliação preventiva",
    explanation:
      "A avaliação preventiva ajuda a organizar informações de saúde mesmo sem sintomas específicos.",
    notice: "A prevenção também depende do contexto individual de cada pessoa.",
    guidance: "Podemos conversar sobre o que faz sentido para o seu momento.",
    whatsappMessage:
      "Olá! Gostaria de agendar uma avaliação preventiva com a Dra. Natália.",
  },
  {
    id: "explicar",
    label: "Prefiro explicar diretamente durante a consulta",
    explanation:
      "Tudo bem — algumas questões são mais fáceis de conversar pessoalmente.",
    notice: "Toda avaliação é individual, feita a partir do que é trazido na consulta.",
    guidance: "Vamos agendar um horário para você explicar com calma.",
    whatsappMessage:
      "Olá! Gostaria de agendar uma consulta com a Dra. Natália Mondini para conversar sobre o meu caso.",
  },
];

// ---------------------------------------------------------------------------
// Prisma da avaliação — faces educativas
// ---------------------------------------------------------------------------
export type PrismFace = {
  id: string;
  title: string;
  description: string;
};

export const evaluationFaces: PrismFace[] = [
  { id: "sintomas", title: "Sintomas", description: "O que foi percebido, quando começou e como afeta a rotina." },
  { id: "historico", title: "Histórico", description: "Condições anteriores, tratamentos, cirurgias e histórico familiar." },
  { id: "exames", title: "Exames", description: "Resultados existentes interpretados dentro do contexto clínico." },
  { id: "rotina", title: "Rotina", description: "Sono, alimentação, movimento, trabalho e hábitos cotidianos." },
  { id: "medicamentos", title: "Medicamentos", description: "Tratamentos em uso também podem influenciar diferentes aspectos da saúde." },
  { id: "fases-vida", title: "Fases da vida", description: "As necessidades podem mudar conforme idade e momento de vida." },
  { id: "acompanhamento", title: "Acompanhamento", description: "A evolução ao longo do tempo pode contribuir para decisões e ajustes." },
];

// ---------------------------------------------------------------------------
// Áreas da Endocrinologia — PUBLICAR SOMENTE ÁREAS CONFIRMADAS PELA DRA. NATÁLIA
// ---------------------------------------------------------------------------
export type AreaGroup = {
  id: string;
  title: string;
  items: string[];
  confirmed: boolean;
};

export const areaGroups: AreaGroup[] = [
  {
    id: "tireoide",
    title: "Tireoide",
    items: [
      "Alterações da função tireoidiana",
      "Hipotireoidismo",
      "Hipertireoidismo",
      "Nódulos",
      "Acompanhamento de exames",
    ],
    confirmed: false, // [A CONFIRMAR PELA DRA. NATÁLIA]
  },
  {
    id: "metabolica",
    title: "Saúde metabólica",
    items: ["Glicemia", "Resistência à insulina", "Diabetes", "Colesterol", "Triglicérides", "Síndrome metabólica"],
    confirmed: false,
  },
  {
    id: "peso",
    title: "Peso e composição corporal",
    items: ["Avaliação clínica", "Obesidade", "Condições associadas", "Histórico", "Rotina", "Acompanhamento individualizado"],
    confirmed: false,
  },
  {
    id: "hormonal-feminina",
    title: "Saúde hormonal feminina",
    items: ["Alterações do ciclo", "Síndrome dos ovários policísticos", "Climatério", "Menopausa", "Sintomas que precisam de investigação"],
    confirmed: false,
  },
  {
    id: "ossea",
    title: "Saúde óssea",
    items: ["Osteopenia", "Osteoporose", "Avaliação de fatores de risco", "Acompanhamento quando indicado"],
    confirmed: false,
  },
  {
    id: "outras",
    title: "Outras condições endócrinas",
    items: ["[CAMPO EDITÁVEL — A CONFIRMAR]"],
    confirmed: false,
  },
];

// ---------------------------------------------------------------------------
// Consulta em cinco perspectivas
// ---------------------------------------------------------------------------
export const perspectives = [
  { id: "escutar", number: "01", title: "Escutar", description: "Compreensão do motivo da consulta, dos sintomas e das principais dúvidas." },
  { id: "organizar", number: "02", title: "Organizar", description: "Reunião do histórico, da rotina, dos tratamentos e das informações relevantes." },
  { id: "avaliar", number: "03", title: "Avaliar", description: "Análise clínica e interpretação de exames quando necessários." },
  { id: "orientar", number: "04", title: "Orientar", description: "Explicação das possibilidades e construção dos próximos passos." },
  { id: "acompanhar", number: "05", title: "Acompanhar", description: "Revisão da evolução e ajustes quando indicados." },
];

// ---------------------------------------------------------------------------
// Exames com contexto
// ---------------------------------------------------------------------------
export const examContextItems = [
  { title: "Resultado isolado", description: "Pode não ser suficiente para definir uma condição." },
  { title: "Valores de referência", description: "Precisam ser compreendidos dentro do contexto." },
  { title: "Evolução", description: "Mudanças ao longo do tempo também podem ser relevantes." },
  { title: "Decisão clínica", description: "Depende da análise individualizada." },
];

// ---------------------------------------------------------------------------
// Peso e saúde
// ---------------------------------------------------------------------------
export const weightEvaluationElements = [
  "Histórico",
  "Exames quando indicados",
  "Condições associadas",
  "Medicamentos",
  "Sono",
  "Rotina",
  "Saúde metabólica",
  "Objetivos relacionados à saúde",
  "Acompanhamento",
];

// ---------------------------------------------------------------------------
// Primeira consulta — checklist
// ---------------------------------------------------------------------------
export const firstConsultChecklist = [
  "Documento de identificação",
  "Exames anteriores, caso existam",
  "Lista de medicamentos",
  "Informações sobre tratamentos anteriores",
  "Histórico familiar relevante",
  "Anotações sobre mudanças percebidas",
  "Dúvidas que deseja esclarecer",
];

// ---------------------------------------------------------------------------
// Conteúdo educativo — textos devem ser escritos ou revisados pela médica
// antes da publicação. Os títulos abaixo são sugestões de pauta.
// ---------------------------------------------------------------------------
export type Article = {
  id: string;
  title: string;
  summary: string;
};

export const articles: Article[] = [
  { id: "quando-procurar", title: "Quando procurar um endocrinologista", summary: "[TEXTO A SER ESCRITO OU REVISADO PELA DRA. NATÁLIA]" },
  { id: "avaliacao-tireoide", title: "Como funciona a avaliação da tireoide", summary: "[TEXTO A SER ESCRITO OU REVISADO PELA DRA. NATÁLIA]" },
  { id: "saude-metabolica", title: "O que é saúde metabólica", summary: "[TEXTO A SER ESCRITO OU REVISADO PELA DRA. NATÁLIA]" },
  { id: "exames-contexto", title: "Por que exames precisam de contexto", summary: "[TEXTO A SER ESCRITO OU REVISADO PELA DRA. NATÁLIA]" },
  { id: "resistencia-insulina", title: "Resistência à insulina", summary: "[TEXTO A SER ESCRITO OU REVISADO PELA DRA. NATÁLIA]" },
  { id: "diabetes-acompanhamento", title: "Diabetes e acompanhamento", summary: "[TEXTO A SER ESCRITO OU REVISADO PELA DRA. NATÁLIA]" },
  { id: "peso-alem-balanca", title: "Peso além da balança", summary: "[TEXTO A SER ESCRITO OU REVISADO PELA DRA. NATÁLIA]" },
  { id: "climaterio-menopausa", title: "Climatério e menopausa", summary: "[TEXTO A SER ESCRITO OU REVISADO PELA DRA. NATÁLIA]" },
  { id: "saude-ossea", title: "Saúde óssea", summary: "[TEXTO A SER ESCRITO OU REVISADO PELA DRA. NATÁLIA]" },
  { id: "informacao-redes", title: "Informações médicas nas redes sociais", summary: "[TEXTO A SER ESCRITO OU REVISADO PELA DRA. NATÁLIA]" },
];

// ---------------------------------------------------------------------------
// Avaliações reais — não criar novas, usar somente as fornecidas
// ---------------------------------------------------------------------------
export const testimonials = [
  {
    text: "Profissional maravilhosa, atenciosa com todos os pacientes. Super indico.",
    author: "Rosiméri Candido",
  },
  {
    text: "Dra. Natália é uma médica sem igual.",
    author: "Marilia Mari",
  },
];

// ---------------------------------------------------------------------------
// FAQ
// ---------------------------------------------------------------------------
export const contactTeamNotice = "Entre em contato com a equipe para receber informações atualizadas.";

export type FaqItem = { question: string; answer: string };
export type FaqCategory = { category: string; items: FaqItem[] };

export const faqCategories: FaqCategory[] = [
  {
    category: "Primeira consulta",
    items: [
      { question: "Como funciona a primeira avaliação?", answer: "A primeira avaliação reúne informações sobre sintomas, histórico, rotina e exames anteriores para construir um panorama individual." },
      { question: "O que devo levar?", answer: "Documento de identificação, exames anteriores (caso existam), lista de medicamentos e suas principais dúvidas." },
      { question: "Posso levar exames anteriores?", answer: "Sim. Exames anteriores ajudam a compreender a evolução ao longo do tempo." },
      { question: "Preciso estar em jejum?", answer: contactTeamNotice },
      { question: "Quanto tempo dura a consulta?", answer: contactTeamNotice },
    ],
  },
  {
    category: "Endocrinologia",
    items: [
      { question: "A consulta é apenas para questões relacionadas ao peso?", answer: "Não. A Endocrinologia acompanha diversas condições, incluindo tireoide, saúde metabólica, saúde óssea e saúde hormonal." },
      { question: "Quando procurar um endocrinologista?", answer: "Diante de sintomas, alterações em exames ou dúvidas sobre saúde hormonal e metabólica. A avaliação individual ajuda a esclarecer cada situação." },
      { question: "Sempre é necessário pedir exames?", answer: "Depende da avaliação clínica de cada caso." },
      { question: "Um exame alterado confirma um diagnóstico?", answer: "Não. Um resultado isolado precisa ser interpretado dentro do contexto clínico completo." },
      { question: "Quais áreas são acompanhadas?", answer: "Consulte a seção “Áreas da Endocrinologia” para as áreas confirmadas de atuação." },
    ],
  },
  {
    category: "Acompanhamento",
    items: [
      { question: "Como funcionam os retornos?", answer: contactTeamNotice },
      { question: "Posso revisar um tratamento já iniciado?", answer: "Sim, a avaliação pode incluir a revisão de tratamentos já em andamento." },
      { question: "Como são definidas as orientações?", answer: "As orientações são construídas a partir da avaliação individual de cada paciente." },
      { question: "O tratamento é igual para todos?", answer: "Não. Cada orientação é construída de acordo com o contexto de cada pessoa." },
    ],
  },
  {
    category: "Agendamento",
    items: [
      { question: "Como consultar os horários?", answer: "Pelo WhatsApp, através do botão de agendamento disponível no site." },
      { question: "O atendimento é particular?", answer: contactTeamNotice },
      { question: "Existem convênios?", answer: contactTeamNotice },
      { question: "Quais formas de pagamento são aceitas?", answer: contactTeamNotice },
      { question: "Onde fica o consultório?", answer: "Rua José da Conceição Holtz, 61 — Residencial Primo, Boituva – SP, CEP 18550-000." },
      { question: "Como remarcar?", answer: contactTeamNotice },
    ],
  },
];

// ---------------------------------------------------------------------------
// Formulário de contato
// ---------------------------------------------------------------------------
export const contactFormReasons = [
  "Primeira consulta",
  "Tireoide",
  "Glicose ou metabolismo",
  "Alterações em exames",
  "Peso e saúde",
  "Saúde hormonal",
  "Acompanhamento",
  "Retorno",
  "Outra dúvida",
];

export const contactFormPeriods = ["Manhã", "Tarde", "Sem preferência"];
