/** Shared by the browser and the Node contact endpoint. No persistence or logging. */
export const brazilianStates = [
  'AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA', 'MT', 'MS',
  'MG', 'PA', 'PB', 'PR', 'PE', 'PI', 'RJ', 'RN', 'RS', 'RO', 'RR',
  'SC', 'SP', 'SE', 'TO',
] as const;
export const recipientOptions = [
  'Para mim', 'Para meu filho ou filha', 'Para nós, casal', 'Para outra pessoa',
] as const;
export const attendanceOptions = [
  'Presencial em Lauro Müller', 'Online', 'Ainda não sei',
] as const;
export const treatmentOptions = [
  'Ansiedade', 'Depressão', 'Anorexia', 'Bulimia', 'Compulsão alimentar',
  'Transtorno bipolar', 'Conflitos no relacionamento', 'Autoconhecimento', 'Outro',
] as const;

export type ContactFormValues = {
  name: string;
  age: string;
  city: string;
  state: string;
  phone: string;
  recipient: string;
  attendance: string;
  treatment: string[];
  treatmentOther: string;
  consent: boolean;
  website: string;
};
export type ContactField = keyof ContactFormValues;
export type ContactErrors = Partial<Record<ContactField, string>>;
export type ContactSubmission = {
  nomeCompleto: string;
  idade: number;
  cidade: string;
  estado: string;
  telefoneWhatsapp: string;
  paraQuem: string;
  modalidade: string;
  tratamento: string[];
  website: string;
};

const limits = { name: 120, city: 160, treatmentOther: 300 } as const;
// eslint-disable-next-line no-control-regex -- Reject control characters in submitted text.
const blockedControls = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/;
const validDDD = /^(?:1[1-9]|2[12478]|3[1-578]|4[1-9]|5[1345]|6[1-9]|7[134579]|8[1-9]|9[1-9])$/;

export function emptyContactForm(): ContactFormValues {
  return { name: '', age: '', city: '', state: '', phone: '', recipient: '', attendance: '', treatment: [], treatmentOther: '', consent: false, website: '' };
}

export function formatBrazilianPhone(value: string): string {
  const input = value.replace(/\D/g, '');
  const digits = (input.length > 11 && input.startsWith('55') ? input.slice(2) : input).slice(0, 11);
  if (!digits.length) return '';
  if (digits.length < 3) return `(${digits}`;
  const area = `(${digits.slice(0, 2)}) `;
  const number = digits.slice(2);
  const split = number.length > 8 ? 5 : 4;
  return area + number.slice(0, split) + (number.length > split ? `-${number.slice(split)}` : '');
}

export function validBrazilianPhone(value: string): boolean {
  const digits = value.replace(/\D/g, '');
  if (!validDDD.test(digits.slice(0, 2))) return false;
  return /^\d{2}(?:[2-5]\d{7}|9\d{8})$/.test(digits);
}

export function validateContactForm(input: unknown): { errors: ContactErrors; data: ContactSubmission | null } {
  const errors: ContactErrors = {};
  const raw = input && typeof input === 'object' && !Array.isArray(input) ? input as Record<string, unknown> : {};
  const text = (field: Exclude<ContactField, 'consent' | 'treatment'>) => typeof raw[field] === 'string' ? (raw[field] as string).trim() : '';
  const treatment = Array.isArray(raw.treatment) ? raw.treatment.filter((item): item is string => typeof item === 'string') : [];
  const values = {
    name: text('name'), age: text('age'), city: text('city'), state: text('state'), phone: text('phone'),
    recipient: text('recipient'), attendance: text('attendance'), treatment,
    treatmentOther: text('treatmentOther'), consent: raw.consent === true, website: text('website'),
  };
  if (!values.name) errors.name = 'Informe seu nome completo.';
  else if (values.name.length > limits.name) errors.name = 'Use até 120 caracteres.';
  else if (blockedControls.test(values.name)) errors.name = 'Revise os caracteres informados.';
  if (!values.age || !/^\d{1,3}$/.test(values.age) || Number(values.age) < 1 || Number(values.age) > 120) errors.age = 'Informe uma idade inteira entre 1 e 120 anos.';
  if (!values.city) errors.city = 'Informe sua cidade.';
  else if (values.city.length > limits.city) errors.city = 'Use até 160 caracteres.';
  else if (blockedControls.test(values.city)) errors.city = 'Revise os caracteres informados.';
  if (!(brazilianStates as readonly string[]).includes(values.state)) errors.state = 'Selecione seu estado (UF).';
  if (!validBrazilianPhone(values.phone) || values.phone.length > 20) errors.phone = 'Informe um telefone brasileiro válido com DDD.';
  if (!(recipientOptions as readonly string[]).includes(values.recipient)) errors.recipient = 'Selecione para quem é o atendimento.';
  if (!(attendanceOptions as readonly string[]).includes(values.attendance)) errors.attendance = 'Selecione a modalidade de atendimento.';
  if (!values.treatment.length) errors.treatment = 'Selecione pelo menos um tratamento.';
  else if (values.treatment.some(item => !(treatmentOptions as readonly string[]).includes(item))) errors.treatment = 'Selecione opções válidas de tratamento.';
  if (values.treatment.includes('Outro') && !values.treatmentOther) errors.treatmentOther = 'Especifique o tratamento escolhido em Outro.';
  if (!values.consent) errors.consent = 'É necessário autorizar o contato para enviar o formulário.';
  if (values.website) errors.website = 'Envio bloqueado.';
  if (Object.keys(errors).length) return { errors, data: null };
  const treatmentPayload = values.treatment.map(item => item === 'Outro' ? `Outro: ${values.treatmentOther}` : item);
  return {
    errors,
    data: {
      nomeCompleto: values.name,
      idade: Number(values.age),
      cidade: values.city,
      estado: values.state,
      telefoneWhatsapp: values.phone.replace(/\D/g, ''),
      paraQuem: values.recipient,
      modalidade: values.attendance,
      tratamento: treatmentPayload,
      website: values.website,
    },
  };
}
