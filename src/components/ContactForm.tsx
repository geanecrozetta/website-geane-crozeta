import { useEffect, useId, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowUpRight, Check, CheckCircle2, LoaderCircle } from 'lucide-react';
import { contactFormConfig, resolveContactEndpoint } from '../contact-form-config';
import { attendanceOptions, brazilianStates, emptyContactForm, formatBrazilianPhone, recipientOptions, treatmentOptions, validateContactForm } from '../contact-form-schema';
import type { ContactErrors, ContactField, ContactFormValues } from '../contact-form-schema';
import { Dialog } from './Dialog';

type ContactFormProps = { endpoint?: string | null };
type TextField = 'name' | 'age' | 'city' | 'phone' | 'treatmentOther';

/** Answers live in React memory only. They are never added to URLs, analytics or local storage. */
export function ContactForm({ endpoint = contactFormConfig.endpoint }: ContactFormProps = {}) {
  const prefix = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const submitRef = useRef<HTMLButtonElement>(null);
  const sending = useRef(false);
  const request = useRef<AbortController | null>(null);
  const audio = useRef<AudioContext | null>(null);
  const played = useRef(false);
  const [values, setValues] = useState<ContactFormValues>(emptyContactForm);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'success'>('idle');
  const [notice, setNotice] = useState('');
  const [success, setSuccess] = useState(false);
  const configuredEndpoint = endpoint ? resolveContactEndpoint(endpoint) : null;
  const treatmentOther = values.treatment.includes('Outro');
  const fieldId = (field: ContactField) => `${prefix}-${field}`;
  const errorId = (field: ContactField) => `${fieldId(field)}-error`;

  useEffect(() => () => { request.current?.abort(); void audio.current?.close().catch(() => {}); }, []);

  function change(field: ContactField, value: string | boolean | string[]) {
    setValues(previous => ({ ...previous, [field]: value } as ContactFormValues));
    setErrors(previous => ({ ...previous, [field]: undefined }));
    setNotice('');
    // A changed submission gets a new id; retries of unchanged answers reuse their id.
    if (status === 'success') setStatus('idle');
  }

  function blur(field: ContactField) {
    const validation = validateContactForm(values);
    setErrors(previous => ({ ...previous, [field]: validation.errors[field] }));
  }

  function fieldError(field: ContactField) {
    return errors[field] ? <span id={errorId(field)} className="contact-field-error">{errors[field]}</span> : null;
  }

  function input(field: TextField, label: string, options: { type?: 'text' | 'number' | 'tel'; autoComplete?: string; maxLength?: number; className?: string } = {}) {
    return <div className={`contact-field ${options.className ?? ''}`}>
      <label htmlFor={fieldId(field)}>{label}</label>
      <input id={fieldId(field)} name={field} type={options.type ?? 'text'} value={values[field]} required={field !== 'treatmentOther' || treatmentOther}
        disabled={status === 'sending' || (field === 'treatmentOther' && !treatmentOther)} autoComplete={options.autoComplete} maxLength={options.maxLength}
        min={field === 'age' ? 1 : undefined} max={field === 'age' ? 120 : undefined} step={field === 'age' ? 1 : undefined}
        inputMode={field === 'age' ? 'numeric' : field === 'phone' ? 'tel' : undefined}
        aria-invalid={Boolean(errors[field])} aria-describedby={errors[field] ? errorId(field) : undefined}
        onChange={event => change(field, field === 'phone' ? formatBrazilianPhone(event.target.value) : event.target.value)} onBlur={() => blur(field)} />
      {fieldError(field)}
    </div>;
  }

  function radioGroup(field: 'attendance', title: string, options: readonly string[]) {
    return <fieldset className="contact-choice-group" aria-describedby={errors[field] ? errorId(field) : undefined} disabled={status === 'sending'}>
      <legend>{title}</legend>
      <div className="contact-choice-list">{options.map((option, index) => <label className={`contact-choice${values[field] === option ? ' is-selected' : ''}`} key={option}>
        <input type="radio" name={field} id={index === 0 ? fieldId(field) : `${fieldId(field)}-${index}`} value={option} checked={values[field] === option} required
          aria-invalid={Boolean(errors[field])} onChange={() => change(field, option)} />
        <span className="contact-choice-mark" aria-hidden="true"><Check size={12}/></span><span>{option}</span>
      </label>)}</div>
      {fieldError(field)}
    </fieldset>;
  }

  function treatmentGroup() {
    const toggle = (option: string) => {
      const treatment = values.treatment.includes(option)
        ? values.treatment.filter(item => item !== option)
        : [...values.treatment, option];
      change('treatment', treatment);
    };
    return <fieldset className="contact-choice-group contact-field-full" aria-describedby={errors.treatment ? errorId('treatment') : undefined} disabled={status === 'sending'}>
      <legend>Qual tratamento você busca?</legend>
      <div className="contact-choice-list">{treatmentOptions.map(option => <label className={`contact-choice${values.treatment.includes(option) ? ' is-selected' : ''}`} key={option}>
        <input type="checkbox" name="treatment" value={option} checked={values.treatment.includes(option)} onChange={() => toggle(option)} />
        <span className="contact-choice-mark" aria-hidden="true"><Check size={12}/></span><span>{option === 'Outro' ? 'Outro' : option}</span>
      </label>)}</div>
      {fieldError('treatment')}
    </fieldset>;
  }

  function prepareAudio() {
    if (played.current || audio.current || typeof window.AudioContext !== 'function') return;
    try {
      audio.current = new window.AudioContext();
      // Primed only by an intentional submit. No sound is produced until receipt is confirmed.
      void audio.current.resume().catch(() => {});
    } catch { /* The visual confirmation remains available when audio is unsupported. */ }
  }

  function confirmAudio() {
    if (played.current) return;
    played.current = true;
    const context = audio.current;
    if (!context || context.state !== 'running') return;
    try {
      const start = context.currentTime;
      for (const [frequency, offset] of [[660, 0], [880, .1]]) {
        const oscillator = context.createOscillator();
        const gain = context.createGain();
        oscillator.type = 'sine';
        oscillator.frequency.value = frequency;
        gain.gain.setValueAtTime(0, start + offset);
        gain.gain.linearRampToValueAtTime(.025, start + offset + .015);
        gain.gain.exponentialRampToValueAtTime(.0001, start + offset + .18);
        oscillator.connect(gain);
        gain.connect(context.destination);
        oscillator.start(start + offset);
        oscillator.stop(start + offset + .2);
      }
      window.setTimeout(() => { void context.close().catch(() => {}); }, 500);
    } catch { /* Browser/device audio settings must never prevent the success dialog. */ }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    const validation = validateContactForm(values);
    setErrors(validation.errors);
    if (!validation.data) {
      setNotice('Revise os campos indicados para continuar.');
      const first = Object.keys(validation.errors)[0] as ContactField;
      document.getElementById(fieldId(first))?.focus();
      return;
    }
    if (!configuredEndpoint) { setNotice('O envio pelo formulário ainda não está disponível. Entre em contato pelo WhatsApp.'); return; }
    if (window.location.protocol !== 'https:' && !['localhost', '127.0.0.1', '[::1]'].includes(window.location.hostname)) {
      setNotice('Para proteger suas informações, abra este site por uma conexão HTTPS.'); return;
    }
    sending.current = true;
    setStatus('sending');
    setNotice('');
    const controller = new AbortController();
    request.current = controller;
    const timeout = window.setTimeout(() => controller.abort(), contactFormConfig.timeoutMs);
    prepareAudio();
    const honeypot = formRef.current?.elements.namedItem('website') as HTMLInputElement | null;
    try {
      const response = await fetch(configuredEndpoint, {
        method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8', 'Accept': 'application/json' },
        body: JSON.stringify({
          nomeCompleto: values.name,
          idade: Number(values.age),
          cidade: values.city,
          estado: values.state,
          telefoneWhatsapp: values.phone,
          paraQuem: values.recipient,
          modalidade: values.attendance,
          tratamento: values.treatment.map(item => item === 'Outro' ? `Outro: ${values.treatmentOther}` : item),
                    consent: values.consent,
          website: honeypot?.value ?? '',
        }),
        credentials: 'omit', cache: 'no-store', referrerPolicy: 'no-referrer', redirect: 'follow', signal: controller.signal,
      });
      const json: unknown = response.headers.get('content-type')?.includes('application/json') ? await response.json() : null;
      const receipt = json && typeof json === 'object' ? json as Record<string, unknown> : null;
      if (!response.ok || receipt?.ok !== true || receipt?.received !== true || typeof receipt.receiptId !== 'string' || !/^[A-Za-z0-9_-]{8,100}$/.test(receipt.receiptId)) {
        if (response.status === 429) setNotice('Recebemos muitas tentativas em pouco tempo. Aguarde alguns minutos e tente novamente ou fale pelo WhatsApp: https://wa.me/5548996154359');
        else if (response.status === 503) setNotice('O envio está temporariamente indisponível. Seus campos foram mantidos; fale pelo WhatsApp: https://wa.me/5548996154359');
        else if (response.status === 422) {
          const serverErrors = receipt?.errors;
          if (serverErrors && typeof serverErrors === 'object') {
            // Only allow known field names; messages are local rather than trusted server markup.
            const localErrors = validateContactForm(values).errors;
            setErrors(localErrors);
          }
          setNotice('Não foi possível validar o envio. Revise suas respostas ou fale pelo WhatsApp: https://wa.me/5548996154359');
        }         else setNotice('Não foi possível confirmar o recebimento. Seus dados foram mantidos. Tente novamente ou fale pelo WhatsApp: https://wa.me/5548996154359');
        setStatus('idle');
        return;
      }
      setStatus('success');
      setSuccess(true);
      setValues(emptyContactForm());
      confirmAudio();
    } catch {
      if (!controller.signal.aborted || request.current === controller) {
        setNotice('A conexão não permitiu confirmar o recebimento. Seus dados foram mantidos. Tente novamente ou fale pelo WhatsApp: https://wa.me/5548996154359');
        setStatus('idle');
      }
    } finally {
      window.clearTimeout(timeout);
      sending.current = false;
      if (request.current === controller) request.current = null;
    }
  }

  return <>
    <form ref={formRef} className="contact-form" method="post" action={configuredEndpoint ?? undefined} noValidate onSubmit={submit} aria-label="Formulário de primeiro contato" aria-busy={status === 'sending'}>
      <div className="contact-form-heading"><span className="contact-form-detail">UM ESPAÇO PARA COMEÇAR</span></div>
      <div className="contact-fields-grid">
        {input('name', 'Nome completo', { autoComplete: 'name', maxLength: 120, className: 'contact-field-wide' })}
        {input('age', 'Idade', { type: 'number', className: 'contact-field-short' })}
        {input('city', 'Cidade', { autoComplete: 'address-level2', maxLength: 160, className: 'contact-field-half' })}
        <div className="contact-field contact-field-half">
          <label htmlFor={fieldId('state')}>Estado</label>
          <div className="contact-select-wrap"><select id={fieldId('state')} name="state" value={values.state} required disabled={status === 'sending'} aria-invalid={Boolean(errors.state)} aria-describedby={errors.state ? errorId('state') : undefined} onChange={event => change('state', event.target.value)} onBlur={() => blur('state')}>
            <option value="" disabled>Selecione seu estado</option>{brazilianStates.map(option => <option key={option} value={option}>{option}</option>)}
          </select></div>{fieldError('state')}
        </div>
        {input('phone', 'Telefone/WhatsApp', { type: 'tel', autoComplete: 'tel-national', maxLength: 24, className: 'contact-field-half' })}
        <div className="contact-field contact-field-half">
          <label htmlFor={fieldId('recipient')}>Para quem é o atendimento?</label>
          <div className="contact-select-wrap"><select id={fieldId('recipient')} name="recipient" value={values.recipient} required disabled={status === 'sending'} aria-invalid={Boolean(errors.recipient)} aria-describedby={errors.recipient ? errorId('recipient') : undefined} onChange={event => change('recipient', event.target.value)} onBlur={() => blur('recipient')}>
            <option value="" disabled>Selecione uma opção</option>{recipientOptions.map(option => <option key={option} value={option}>{option}</option>)}
          </select></div>{fieldError('recipient')}
        </div>
        {radioGroup('attendance', 'Presencial ou Online', attendanceOptions)}
        {treatmentGroup()}
        <div className={`contact-other contact-field-full${treatmentOther ? ' is-open' : ''}`} aria-hidden={!treatmentOther} inert={!treatmentOther}><div>{input('treatmentOther', 'Qual outro tratamento você busca?', { maxLength: 300 })}</div></div>
      </div>
      <div className="contact-honeypot" aria-hidden="true" inert><label htmlFor={`${prefix}-website`}>Deixe este campo vazio</label><input id={`${prefix}-website`} name="website" type="text" tabIndex={-1} autoComplete="off"/></div>
      <div className="contact-consent">
        <label htmlFor={fieldId('consent')}><input id={fieldId('consent')} name="consent" type="checkbox" checked={values.consent} required disabled={status === 'sending'} aria-invalid={Boolean(errors.consent)} aria-describedby={errors.consent ? errorId('consent') : undefined} onChange={event => change('consent', event.target.checked)}/><span>Autorizo o contato referente à minha solicitação.</span></label>
        {fieldError('consent')}
      </div>
      <div className="contact-form-submit-row"><button ref={submitRef} className="contact-form-submit" type="submit" disabled={status === 'sending' || !configuredEndpoint}>{status === 'sending' ? <><LoaderCircle size={19} className="contact-submit-spinner" aria-hidden="true"/> Enviando…</> : <>Enviar formulário <ArrowUpRight size={19} aria-hidden="true"/></>}</button><span className="contact-form-submit-note">Seu contato será tratado com cuidado.</span></div>
      <p className={`contact-form-feedback${notice ? ' has-notice' : ''}`} aria-live="assertive" aria-atomic="true" role={notice ? 'alert' : undefined}>{notice}</p>
    </form>
    {success && <Dialog title="Solicitação recebida" onClose={() => setSuccess(false)} returnFocusRef={submitRef}><div className="contact-success"><span className="contact-success-icon"><CheckCircle2 size={32} strokeWidth={1.4} aria-hidden="true"/></span><p>Recebemos sua solicitação.</p><button className="button" type="button" onClick={() => setSuccess(false)}>Continuar no site</button></div></Dialog>}
  </>;
}
