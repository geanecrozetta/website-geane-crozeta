import { useState } from 'react';
import type { CSSProperties } from 'react';
import { Plus } from 'lucide-react';
import { Artwork } from './Artwork';
import { ContactForm } from './ContactForm';
import { contactLinks } from '../contacts';

const questions = [
  {
    question: 'Como funciona o primeiro contato?',
    answer: 'O primeiro contato acontece pelo WhatsApp. Você pode enviar uma mensagem para conhecer melhor os atendimentos, esclarecer dúvidas iniciais e receber orientações sobre os próximos passos.',
  },
  {
    question: 'Os atendimentos são presenciais ou online?',
    answer: 'Existem possibilidades de atendimento presencial e online. Para saber mais sobre cada modalidade e verificar as condições de disponibilidade, entre em contato.',
  },
  {
    question: 'Quem pode buscar acompanhamento psicológico?',
    answer: 'O acompanhamento psicológico pode fazer parte de diferentes momentos da vida. Adolescentes, adultos e pessoas da terceira idade, além de casais, podem buscar acompanhamento psicológico, considerando suas necessidades e o momento de vida.',
  },
  {
    question: 'Como funciona a primeira entrevista?',
    answer: 'A entrevista inicial é um momento de conversa e compreensão das questões que motivaram a procura pelo atendimento. Também permite alinhar expectativas e esclarecer aspectos importantes sobre a continuidade do acompanhamento.',
  },
  {
    question: 'Preciso ter um diagnóstico para procurar atendimento?',
    answer: 'Não. A busca por acompanhamento psicológico não precisa começar com um diagnóstico. Dificuldades emocionais, questões de relacionamento, mudanças de vida e o desejo de compreender melhor as próprias experiências também podem motivar essa procura.',
  },
  {
    question: 'Quanto tempo dura o acompanhamento?',
    answer: 'A duração do processo varia conforme as necessidades, os objetivos e as particularidades de cada pessoa. Essas questões podem ser conversadas ao longo do acompanhamento.',
  },
  {
    question: 'Qual é o valor das consultas?',
    answer: 'Os valores das consultas podem variar conforme as condições do atendimento. Para receber informações atualizadas sobre os valores e esclarecer dúvidas, entre em contato diretamente pelo WhatsApp.',
  },
  {
    question: 'O atendimento psicológico é sigiloso?',
    answer: 'O sigilo profissional é um princípio fundamental da atuação em Psicologia, observadas as situações e os limites previstos pelas normas éticas e legais aplicáveis.',
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return <section id="perguntas" className="closing-faq" aria-labelledby="closing-faq-title">
    <div className="section-shell closing-faq-layout">
      <div className="closing-faq-intro reveal">
        <p className="eyebrow">DÚVIDAS FREQUENTES</p>
        <h2 id="closing-faq-title">Algumas respostas para você começar com mais <em>tranquilidade.</em></h2>
        <p>É natural ter dúvidas antes de iniciar um acompanhamento psicológico. Reuni algumas informações para ajudar você a compreender melhor esse primeiro passo.</p>
      </div>
      <div className="qa-list reveal">
        {questions.map((item, index) => {
          const expanded = open === index;
          return <article className={`qa-item${expanded ? ' qa-is-open' : ''}`} key={item.question}>
            <h3><button type="button" className="qa-trigger" id={`qa-trigger-${index}`} aria-expanded={expanded} aria-controls={`qa-answer-${index}`} onClick={() => setOpen(expanded ? null : index)}>
              <span className="qa-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <span>{item.question}</span>
              <Plus className="qa-plus" size={20} strokeWidth={1.4} aria-hidden="true"/>
            </button></h3>
            <div className="qa-panel" id={`qa-answer-${index}`} role="region" aria-labelledby={`qa-trigger-${index}`} aria-hidden={!expanded} inert={!expanded}>
              <div><p>{item.answer}{item.question === 'Qual é o valor das consultas?' && <><br/><a href={contactLinks.whatsapp} target="_blank" rel="noopener noreferrer">Conversar pelo WhatsApp</a></>}</p></div>
            </div>
          </article>;
        })}
      </div>
    </div>
  </section>;
}

export function FinalContact() {
  return <section id="contato" className="final-ct" aria-labelledby="final-ct-title">
    <Artwork variant="contact" className="final-ct-art"/>
    <div className="section-shell final-ct-inner">
      <div className="final-ct-heading">
        <p className="eyebrow reveal">VAMOS CONVERSAR</p>
        <h2 className="reveal" id="final-ct-title" style={{ '--delay': '70ms' } as CSSProperties}>O primeiro <em>passo.</em></h2>
      </div>
      <ContactForm/>
    </div>
  </section>;
}
