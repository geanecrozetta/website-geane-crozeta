import { contactConfig } from './contacts';

/**
 * Conteúdo institucional e dados públicos configuráveis.
 * Preencher somente após confirmação da profissional. Telefone: DDI + DDD + número,
 * apenas dígitos (ex.: formato internacional), sem inventar dados de contato.
 */
export type SiteConfig = {
  name: string;
  fullName: string;
  profession: string;
  graduationYear: number;
  whatsappPhone: string | null;
  whatsappMessage: string;
  email: string | null;
  instagramUrl: string | null;
  doctoraliaUrl: string | null;
  registration: string | null;
  city: string | null;
  address: string | null;
  portraitUrl: string | null;
};

export const WHATSAPP_NUMBER = contactConfig.whatsappPhone;

export const siteConfig: SiteConfig = {
  name: 'Geane Crozeta',
  fullName: 'Geane Aparecida Crozeta',
  profession: 'Psicóloga',
  graduationYear: 1996,
  whatsappPhone: WHATSAPP_NUMBER,
  whatsappMessage: contactConfig.messages.contact,
  email: contactConfig.email,
  instagramUrl: contactConfig.instagramUrl,
  doctoraliaUrl: contactConfig.doctoraliaUrl,
  registration: 'CRP 06/52713',
  city: null,
  address: null,
  portraitUrl: '/images/geane-formada-image00.png',
};

export type NavigationItem = { label: string; href: string };

export const navigation: NavigationItem[] = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Atendimento', href: '#atendimentos' },
];

export const aboutContent = {
  eyebrow: 'SOBRE MIM',
  title: 'Prazer, sou Geane Crozeta.',
  paragraphs: [
    'Com mais de 30 anos de experiência, Geane Crozeta construiu uma sólida trajetória na Psicologia, reunindo diversas especializações e uma ampla atuação profissional em laboratórios, instituições hospitalares, centros de pesquisa e consultórios, incluindo oito anos como colaboradora e pesquisadora no Hospital das Clínicas da USP e experiência no AMBULIM (Ambulatório de Transtornos Alimentares do Instituto de Psiquiatria do Hospital das Clínicas da Faculdade de Medicina da USP).',
    'Sua jornada também é marcada pela produção de artigos e livros, pela participação em congressos, eventos e exposições, além de um amplo repertório cultural.',
    'Atende em seu consultório como psicóloga clínica, colocando toda a sua experiência e conhecimento a serviço de seus pacientes, com uma abordagem que une ciência, sensibilidade e acolhimento.',
  ],
  manifesto: 'Mais de 30 anos ajudando pessoas através da psicologia.',
};

export const psychotherapyContent = {
  introduction: 'O que eu ofereço',
  title: 'PSICOTERAPIA',
  audiences: ['Psicoterapia para adolescentes', 'Psicoterapia para adultos e idosos', 'Terapia de casal'],
};

export type Service = {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  description: string;
  detail: string;
  tone: 'blue' | 'yellow' | 'purple';
};

export const services: Service[] = [
  {
    id: 'adolescentes',
    number: '01',
    title: 'Psicoterapia para adolescentes',
    shortTitle: 'Adolescentes',
    description: 'Um espaço de escuta e acolhimento para os desafios emocionais, relacionais e as transformações da adolescência.',
    detail: 'A adolescência envolve descobertas e mudanças na forma de se relacionar consigo e com o mundo. O acompanhamento oferece um espaço de escuta e reflexão que considera a história e o contexto de cada adolescente. No primeiro contato, é possível conversar sobre a demanda e esclarecer como o atendimento pode ser iniciado.',
    tone: 'blue',
  },
  {
    id: 'adultos',
    number: '02',
    title: 'Psicoterapia para adultos',
    shortTitle: 'Adultos',
    description: 'Um acompanhamento voltado à escuta, ao autoconhecimento e à reflexão sobre experiências e desafios da vida adulta.',
    detail: 'Cada etapa da vida adulta traz experiências, emoções e escolhas particulares. A psicoterapia oferece um espaço para olhar para essas vivências com atenção, respeitando a individualidade e o ritmo de cada pessoa. Entre em contato para conhecer a proposta de acompanhamento e conversar sobre disponibilidade.',
    tone: 'yellow',
  },
  {
    id: 'casais',
    number: '03',
    title: 'Terapia de casal',
    shortTitle: 'Casais',
    description: 'Um espaço de diálogo e reflexão sobre a relação, suas dinâmicas e as questões vivenciadas pelo casal.',
    detail: 'O acompanhamento do casal abre espaço para escutar diferentes perspectivas e refletir sobre as experiências da relação. A proposta considera a história e as particularidades de cada casal, com respeito às pessoas envolvidas. O primeiro contato permite conhecer melhor o atendimento e esclarecer dúvidas sobre o início do processo.',
    tone: 'purple',
  },
];

export type TimelineItem = { year?: string; title: string; description: string };

export const timeline: TimelineItem[] = [
  {
    year: '1992–1996',
    title: 'Graduação em Psicologia, Bacharelado e Licenciatura',
    description: 'Universidade Paulista, UNIP; Formação acadêmica/titulação',
  },
  {
    year: '1998–1999',
    title: 'Especialização em Terapia Cognitiva-Construtivista',
    description: 'Núcleo de Psicoterapia Cognitiva de São Paulo, NPC/SP; Formação acadêmica/titulação',
  },
  {
    year: '1999',
    title: 'Terapia de Grupos: Observar e Aprender',
    description: 'Associação Brasileira de Psicoterapia e Medicina Comportamental, ABPMC; Formação complementar',
  },
  {
    title: 'Psicoterapia Analítica Funcional',
    description: 'Associação Brasileira de Psicoterapia e Medicina Comportamental, ABPMC; Formação complementar',
  },
  {
    title: 'Depressão na Terceira Idade: Epidemiologia e Bases do Tratamento',
    description: 'Projeto Terceira Idade, PROTER/IPQ/HC/FMUSP; Formação complementar',
  },
  {
    title: 'Obesidade e Transtornos Alimentares na Prática Médica',
    description: 'Associação Brasileira de Psiquiatria, ABP e Associação Brasileira para o Estudo da Obesidade, ABESO; Formação complementar',
  },
  {
    year: '2003',
    title: 'Iniciação à Metodologia da Pesquisa para Profissionais da Área da Saúde',
    description: 'Faculdade de Medicina da USP, Instituto de Ortopedia e Traumatologia, IOT/HC/FMUSP; Formação complementar',
  },
];

export type AttendanceMode = {
  id: 'online' | 'presencial';
  title: string;
  description: string;
  detail: string;
  cta: string;
};

export const attendanceModes: AttendanceMode[] = [
  {
    id: 'online',
    title: 'Atendimento online',
    description: 'Um espaço de escuta que também pode fazer parte da sua rotina, a distância.',
    detail: 'Converse com Geane para conhecer o funcionamento do acompanhamento online e verificar as possibilidades de atendimento.',
    cta: 'Conversar sobre atendimento online',
  },
  {
    id: 'presencial',
    title: 'Atendimento presencial',
    description: 'O encontro em consultório, com atenção à sua história e ao seu momento.',
    detail: 'Informações sobre localização e disponibilidade serão fornecidas diretamente pela profissional.',
    cta: 'Conversar sobre atendimento presencial',
  },
];

export type FAQItem = { question: string; answer: string };

export const faqs: FAQItem[] = [
  {
    question: 'Como funciona o primeiro contato?',
    answer: 'O primeiro contato é uma oportunidade para conhecer a proposta de atendimento, esclarecer dúvidas e conversar sobre disponibilidade. Você pode começar com uma mensagem simples, sem precisar compartilhar informações sensíveis de saúde.',
  },
  {
    question: 'Você realiza atendimentos online?',
    answer: 'Sim, há a possibilidade de atendimento online. Entre em contato com Geane para conhecer o funcionamento e conversar sobre as condições para iniciar o acompanhamento nessa modalidade.',
  },
  {
    question: 'Existe atendimento presencial?',
    answer: 'Sim, há a possibilidade de atendimento presencial. A localização do consultório e a disponibilidade de horários devem ser consultadas diretamente com a profissional.',
  },
  {
    question: 'Quais públicos são atendidos?',
    answer: 'Os atendimentos são voltados a adolescentes, adultos e casais. Para esclarecer uma necessidade específica ou saber mais sobre o acompanhamento em outra fase da vida, converse diretamente com Geane.',
  },
  {
    question: 'Como posso conversar sobre disponibilidade de horários?',
    answer: 'Entre em contato com a profissional para consultar os horários disponíveis e as modalidades de atendimento. O agendamento é combinado diretamente, de acordo com a disponibilidade.',
  },
  {
    question: 'Como funciona o início do acompanhamento psicológico?',
    answer: 'O início envolve conhecer sua demanda, esclarecer a proposta de acompanhamento e conversar sobre os próximos passos. As informações específicas sobre o funcionamento dos encontros são apresentadas diretamente pela profissional.',
  },
];
