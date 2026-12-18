/** Contatos oficiais: endereços pendentes nunca são publicados como links. */
const professionalAddress = 'Atendimento online em todo brasil ou presencialmente na cidade de Lauro Muller, Santa Catarina, Brasil, para mais informações entre em contato.';
export const contactConfig = {
  whatsappPhone: '5548996154359',
  whatsappDisplay: '+55 48 99615-4359',
  messages: {
    contact: 'Olá, Geane! Conheci seu site e gostaria de saber mais sobre os atendimentos.',
    appointment: 'Olá, Geane! Conheci seu site e gostaria de saber mais sobre o agendamento de uma consulta.',
  },
  instagramUrl: 'https://www.instagram.com/psigeanecrozeta/',
  linkedinUrl: 'https://www.linkedin.com/in/geane-crozeta-5aa383456/',
  doctoraliaUrl: 'https://www.doctoralia.com.br/perfil/geane-aparecida-crozeta',
  lattesUrl: 'https://busca-cv-lattes.cnpq.br/curriculo/3095188281214022',
  facebookUrl: 'https://www.facebook.com/1258377054184556',
  googleMapsUrl: 'https://www.google.com/maps/place/Psicologa+Geane+Crozeta/@-28.3954601,-49.3779652,8z/data=!4m15!1m8!3m7!1s0x9521a74307774f69:0x37df92e5bc6715cc!2sPsicologa+Geane+Crozeta!8m2!3d-27.6553944!4d-51.0826116!10e5!16s%2Fg%2F11sd4gfgpx!3m5!1s0x9521a74307774f69:0x37df92e5bc6715cc!8m2!3d-27.6553944!4d-51.0826116!16s%2Fg%2F11sd4gfgpx?authuser=0&hl=en&entry=ttu&g_ep=EgoyMDI2MTIxNC4wIKXMDSoASAFQAw%3D%3D',
  googleMapsEmbedUrl: 'https://www.google.com/maps?q=-27.6553944,-51.0826116&hl=pt-BR&z=15&output=embed',
  locationName: 'Psicóloga Geane Crozeta',
  professionalAddress,
  attendanceModes: 'Atendimento online e presencial.',
  attendanceHours: 'Segunda a sábado, das 10h às 20h.',
  email: null as string | null,
  emailPendingConfirmation: 'contato@psigeanecrozeta',
  cnpj: null as string | null,
};

export function whatsappUrl(intent: keyof typeof contactConfig.messages = 'contact') {
  return `https://wa.me/${contactConfig.whatsappPhone}?text=${encodeURIComponent(contactConfig.messages[intent])}`;
}

export const contactLinks = {
  whatsapp: whatsappUrl(),
  appointment: whatsappUrl('appointment'),
  instagram: contactConfig.instagramUrl,
  linkedin: contactConfig.linkedinUrl,
  doctoralia: contactConfig.doctoraliaUrl,
  lattes: contactConfig.lattesUrl,
  facebook: contactConfig.facebookUrl,
  googleMaps: contactConfig.googleMapsUrl,
  googleMapsEmbed: contactConfig.googleMapsEmbedUrl,
};
