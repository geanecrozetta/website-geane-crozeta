import { useEffect, useRef } from 'react';

const areas = ['Ansiedade', 'Depressão', 'Transtorno Bipolar', 'Compulsão Alimentar', 'Bulimia', 'Obesidade'];

const careSteps = [
  {
    title: 'Primeiro contato',
    description: 'Você inicia uma conversa para conhecer melhor os atendimentos e esclarecer suas primeiras dúvidas.',
  },
  {
    title: 'Agendamento de entrevista',
    description: 'Combinamos um momento inicial de conversa, considerando as necessidades e a disponibilidade de atendimento.',
  },
  {
    title: 'Diagnóstico',
    description: 'Na primeira sessão, fazemos a análise do diagnóstico e definimos o plano de tratamento.',
  },
  {
    title: 'Alinhamento de expectativas',
    description: 'Conversamos sobre o que motivou a busca pelo acompanhamento e sobre as expectativas em relação ao processo.',
  },
  {
    title: 'Próximos passos',
    description: 'Definimos as orientações necessárias para dar continuidade ao acompanhamento, de maneira clara e respeitosa.',
  },
  {
    title: 'Rotina de consultas',
    description: 'Os encontros passam a fazer parte de uma rotina de cuidado, considerando as particularidades e as necessidades de cada pessoa.',
  },
];

const clamp = (value: number) => Math.min(1, Math.max(0, value));

export function Specialties() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const rows = Array.from(section?.querySelectorAll<HTMLElement>('.specialties-row') ?? []);
    if (!section || !rows.length) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const readingLine = window.innerHeight * .52;
      let closest = 0;
      let distance = Infinity;
      rows.forEach((row, index) => {
        const bounds = row.getBoundingClientRect();
        const current = Math.abs(bounds.top + bounds.height / 2 - readingLine);
        if (current < distance) { distance = current; closest = index; }
      });
      rows.forEach((row, index) => row.classList.toggle('specialties-active', index === closest));
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    section.classList.add('specialties-enhanced');
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    const observer = 'ResizeObserver' in window ? new ResizeObserver(schedule) : null;
    rows.forEach(row => observer?.observe(row));
    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      section.classList.remove('specialties-enhanced');
      rows.forEach(row => row.classList.remove('specialties-active'));
    };
  }, []);

  return <section id="especializacoes" className="specialties-section" ref={sectionRef} aria-labelledby="specialties-title">
    <div className="section-shell">
      <div className="specialties-heading">
        <p className="eyebrow">EXPERIÊNCIA CLÍNICA</p>
        <h2 id="specialties-title">Principais áreas de <em>atuação</em></h2>
        <p>Um olhar atento para diferentes experiências e desafios relacionados à saúde emocional.</p>
      </div>
      <ul className="specialties-list">
        {areas.map(area => <li className="specialties-row" key={area}>
          <h3 className="specialties-name">{area}</h3>
        </li>)}
      </ul>
    </div>
  </section>;
}

export function CareProcess() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const list = section?.querySelector<HTMLOListElement>('.care-flow');
    const viewport = section?.querySelector<HTMLElement>('.care-window');
    const sticky = section?.querySelector<HTMLElement>('.care-sticky');
    const heading = section?.querySelector<HTMLElement>('.care-heading');
    const steps = Array.from(section?.querySelectorAll<HTMLElement>('.care-step') ?? []);
    const markers = Array.from(section?.querySelectorAll<HTMLElement>('.care-marker') ?? []);
    if (!section || !list || !viewport || !sticky || !heading || !steps.length || markers.length !== steps.length) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const desktop = window.matchMedia('(min-width: 1000px) and (min-height: 720px)');
    let frame = 0;
    let horizontal = false;
    let scrollDistance = 0;
    let disposed = false;
    const update = () => {
      frame = 0;
      const bounds = list.getBoundingClientRect();
      const centers = markers.map(marker => {
        const rect = marker.getBoundingClientRect();
        return horizontal ? rect.left + rect.width / 2 - bounds.left : rect.top + rect.height / 2 - bounds.top;
      });
      const first = centers[0];
      const last = centers[centers.length - 1];
      list.style.setProperty('--care-rail-start', `${first}px`);
      list.style.setProperty('--care-rail-length', `${last - first}px`);
      if (horizontal) {
        // The document keeps scrolling normally; only the sticky track moves.
        const progress = clamp(-section.getBoundingClientRect().top / Math.max(1, scrollDistance));
        const travel = Math.max(0, list.scrollWidth - viewport.clientWidth);
        const active = Math.min(steps.length - 1, Math.floor(progress * (steps.length - 1) + .04));
        list.style.setProperty('--care-travel', `${-travel * progress}px`);
        list.style.setProperty('--care-rail-progress', String(progress));
        steps.forEach((step, index) => {
          step.classList.toggle('care-step-reached', index <= active);
          step.classList.toggle('care-step-active', index === active);
          if (index === active) step.setAttribute('aria-current', 'step');
          else step.removeAttribute('aria-current');
        });
      } else {
        const readingLine = window.innerHeight * .8 - bounds.top;
        list.style.setProperty('--care-rail-progress', String(reduced.matches ? 1 : clamp((readingLine - first) / Math.max(1, last - first))));
        steps.forEach((step, index) => {
          if (reduced.matches || centers[index] <= readingLine) step.classList.add('care-step-reached');
          step.classList.remove('care-step-active');
          step.removeAttribute('aria-current');
        });
      }
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const configure = () => {
      horizontal = desktop.matches && !reduced.matches;
      section.classList.toggle('care-horizontal', horizontal);
      list.style.removeProperty('--care-travel');
      // Browser zoom, larger text and short windows get the natural reading layout.
      if (horizontal && sticky.scrollHeight > window.innerHeight + 2) {
        horizontal = false;
        section.classList.remove('care-horizontal');
      }
      scrollDistance = horizontal ? Math.max(window.innerHeight * 1.75, (list.scrollWidth - viewport.clientWidth) * 1.6) : 0;
      section.style.setProperty('--care-scroll-distance', `${scrollDistance}px`);
      section.classList.toggle('care-enhanced', !reduced.matches);
      section.classList.toggle('care-intro-enhanced', !reduced.matches && 'IntersectionObserver' in window);
      update();
    };
    const introObserver = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        section.classList.add('care-intro-visible');
        introObserver?.disconnect();
      }
    }, { threshold: .15 }) : null;
    introObserver?.observe(heading);
    configure();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', configure, { passive: true });
    reduced.addEventListener('change', configure);
    desktop.addEventListener('change', configure);
    const observer = 'ResizeObserver' in window ? new ResizeObserver(configure) : null;
    observer?.observe(viewport);
    document.fonts.ready.then(() => { if (!disposed && section.isConnected) configure(); });
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer?.disconnect();
      introObserver?.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', configure);
      reduced.removeEventListener('change', configure);
      desktop.removeEventListener('change', configure);
      section.classList.remove('care-enhanced', 'care-horizontal', 'care-intro-enhanced');
      section.style.removeProperty('--care-scroll-distance');
    };
  }, []);

  return <section id="processo" className="care-section" ref={sectionRef} aria-labelledby="care-title">
    <div className="care-sticky">
      <div className="section-shell care-layout">
        <div className="care-heading">
          <p className="eyebrow">DO PRIMEIRO CONTATO AOS ENCONTROS</p>
          <h2 id="care-title">Entenda meu <em>processo.</em></h2>
          <p>Cada etapa é pensada para tornar o início do acompanhamento mais claro e tranquilo. Da primeira conversa à continuidade dos encontros, o processo é conduzido com atenção, respeito e organização.</p>
        </div>
        <div className="care-window">
          <ol className="care-flow">
            {careSteps.map((step, index) => <li className="care-step" key={step.title}>
              <span className="care-marker" aria-hidden="true"/>
              <div className="care-step-copy"><span className="care-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span><h3>{step.title}</h3><p>{step.description}</p></div>
            </li>)}
          </ol>
        </div>
      </div>
    </div>
  </section>;
}
