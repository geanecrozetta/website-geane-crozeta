import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

export type Feedback = { name: string; paragraphs: string[] };

// Relatos e ordem fornecidos pelo usuário para esta seção em 8 de dezembro de 2026.
export const feedbacks: Feedback[] = [
  {
    name: 'Júlia Z',
    paragraphs: [
      'A Geane é uma ótima profissional. Uma pessoa atenciosa e empática, me ajudou inicialmente em uma fase mais aguda da ansiedade, me ensinando a controlar crises e depois ainda passamos mais um tempo juntas trabalhando outras áreas da minha vida, com o intuito de identificar as causas e diminuir o estresse e a ansiedade. Um exemplo de uma conquista que obtivemos nesse período, foi eu conseguir dirigir, algo que eu não fazia por conta da ansiedade. Hoje eu também sei analisar e lidar melhor com as situações e questões emocionais. O tratamento foi todo online, o que facilitou muito.',
    ],
  },
  {
    name: 'Luciana Luna',
    paragraphs: [
      'Excelente psicóloga, atenciosa, dedicada aos pacientes.. Encontrei Geane em um momento muito difícil na minha vida. E, graças a ela, consegui sair daquela situação e hoje estou muito melhor e conseguindo viver normalmente. Sou muito grata.',
    ],
  },
  {
    name: 'Graziela Couto',
    paragraphs: [
      'Geane é sempre muito disponível, tem uma preocupação genuína e não mede esforço para ajudar.',
      'Ela tem habilidade de transformar "o bicho papão em ursinho de pelúcia".',
      'Nossos momentos juntas são sempre de muita troca, reflexão e aprendizado sobre si mesma.',
    ],
  },
  {
    name: 'Samantha Ribeiro',
    paragraphs: [
      'Geane é uma profissional Maravilhosa, experiente em terapia comportamental que mudou a minha vida.',
      'A terapia me tirou da ansiedade, de viver no piloto Automatico, no stress. Obrigada pelo seu excelente atendimento, que mudou a minha vida.',
    ],
  },
  {
    name: 'Priscila Luz',
    paragraphs: [
      'Geane é maravilhosa!',
      'Uma profissional interessada primeiro no bem-estar da gente.',
      'É muito procurada e interessada .',
      'Excelente terapêuta. Eu super indico!',
    ],
  },
  {
    name: 'Regina Froes',
    paragraphs: [
      'Geane é uma profissional acolhedora, dedicada, a terapia cognitiva comportamental aliada ao trabalho da Geane faz toda a diferença e mudou a minha visão de Vida, o atendimento on-line me flexibilidade com relação a minha rotina . Obrigada geane por todo apoio e por você ser essa profissional tão especial.',
    ],
  },
  {
    name: 'Patricia Modesto',
    paragraphs: [
      'Geane é uma profissional com bastante conhecimento. Referência.',
      'Consegue impactar seus pacientes de forma assertiva. Trazendo resultados rápidos nos tratamentos.',
      'Humanizada e técnica. Equilibro importante para profissionais que trabalham com comportamento e saude mental.',
    ],
  },
  {
    name: 'Kássia',
    paragraphs: [
      'Excelente profissional, muito atenciosa, cuidadosa nas observações, faz ponderações muito pertinentes que ajudam no processo de autoconhecimento. Além de ser uma querida as suas consultas me ajudam muito.',
    ],
  },
  {
    name: 'Sandra Regina Favero',
    paragraphs: [
      'A dra cuidou do meu irmão com todo carinho , respeito e profissionalismo. Meu irmão não ficava sozinho com 35 anos, medicos queriam só dar remédio. A dra geane não só o tratou, como o auxiliou na cura do medo, sindrome do pânico, e de melhorar como pessoa. Otima profissional',
    ],
  },
];

function FeedbackContent({ feedback }: { feedback: Feedback }) {
  return <>
    <h3 className="feedback-author">{feedback.name}</h3>
    <span className="feedback-stars" role="img" aria-label="5 de 5 estrelas">{Array.from({ length: 5 }, (_, star) => <Star key={star} size={20} fill="currentColor" strokeWidth={1} aria-hidden="true"/>)}</span>
    <blockquote>{feedback.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</blockquote>
  </>;
}

export function FeedbackCarousel({ items }: { items: Feedback[] }) {
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<'idle' | 'leaving' | 'entering'>('idle');
  const [direction, setDirection] = useState<1 | -1>(1);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const transitioning = useRef(false);
  const count = items.length;
  const currentIndex = count ? index % count : 0;

  useEffect(() => () => { if (timer.current !== null) clearTimeout(timer.current); }, []);

  const navigate = (step: 1 | -1) => {
    if (count < 2 || transitioning.current) return;
    const advance = () => setIndex(current => (current + step + count) % count);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      advance();
      return;
    }
    transitioning.current = true;
    setDirection(step);
    setPhase('leaving');
    // Trocar o conteúdo apenas depois que o relato anterior desaparecer.
    timer.current = setTimeout(() => {
      advance();
      setPhase('entering');
      timer.current = setTimeout(() => {
        setPhase('idle');
        transitioning.current = false;
      }, 260);
    }, 180);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (count < 2 || (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')) return;
    event.preventDefault();
    navigate(event.key === 'ArrowRight' ? 1 : -1);
  };

  if (!count) return null;
  return <section id="feedbacks" className="feedbacks-section" aria-labelledby="feedbacks-title">
    <div className="section-shell">
      <h2 id="feedbacks-title" className="reveal">Feedbacks</h2>
      <div className="feedbacks-carousel" role="group" aria-roledescription="carrossel" aria-labelledby="feedbacks-title" aria-describedby={count > 1 ? 'feedbacks-instructions' : undefined} tabIndex={count > 1 ? 0 : undefined} onKeyDown={onKeyDown}>
        {count > 1 && <p id="feedbacks-instructions" className="feedbacks-sr-only">Use as setas para a esquerda e para a direita para navegar pelos feedbacks.</p>}
        <div className="feedback-track" id="feedbacks-current" aria-live="polite" aria-atomic="true" aria-busy={phase === 'leaving'}>
          {/* Medidas invisíveis mantêm a altura do maior relato em cada largura. */}
          <div className="feedback-measurements" aria-hidden="true" inert>{items.map((feedback, itemIndex) => <div className="feedback-content" key={itemIndex}><FeedbackContent feedback={feedback}/></div>)}</div>
          <article className={`feedback-content feedback-current is-${phase} feedback-direction-${direction === 1 ? 'next' : 'previous'}`} key={currentIndex} aria-roledescription="slide" aria-label={`${currentIndex + 1} de ${count}`}>
            <FeedbackContent feedback={items[currentIndex]}/>
          </article>
        </div>
        {count > 1 && <>
          <button className="feedback-control feedback-previous" type="button" aria-label="Ver feedback anterior" aria-controls="feedbacks-current" aria-disabled={phase !== 'idle'} onClick={() => navigate(-1)}><ChevronLeft size={22} strokeWidth={1.5}/></button>
          <button className="feedback-control feedback-next" type="button" aria-label="Ver próximo feedback" aria-controls="feedbacks-current" aria-disabled={phase !== 'idle'} onClick={() => navigate(1)}><ChevronRight size={22} strokeWidth={1.5}/></button>
        </>}
      </div>
    </div>
  </section>;
}

export function Feedbacks() {
  return <FeedbackCarousel items={feedbacks}/>;
}
