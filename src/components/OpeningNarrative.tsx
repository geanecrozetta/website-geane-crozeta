import { useEffect, useRef } from 'react';
import type { CSSProperties } from 'react';
import { ArrowDown, Instagram, Linkedin } from 'lucide-react';
import { aboutContent, psychotherapyContent, timeline } from '../content';
import { contactLinks } from '../contacts';
import { AppointmentButton } from './AppointmentButton';
import graduationPhoto from '../../image-geane-1.png';
import portraitPhoto from '../../image-geane-2.png';
import seatedPhoto from '../../image-geane-3.png';

const clamp = (value: number) => Math.min(1, Math.max(0, value));

/** Native scroll remains in control; content is fully visible until enhancement succeeds. */
function useNarrativeScroll() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const journey = root.querySelector<HTMLElement>('.journey-section');
    const list = root.querySelector<HTMLOListElement>('.journey-list');
    const milestones = Array.from(root.querySelectorAll<HTMLElement>('.journey-milestone'));
    const manifesto = root.querySelector<HTMLElement>('.manifesto-section');
    const profile = root.querySelector<HTMLElement>('.profile-section');
    const offering = root.querySelector<HTMLElement>('.psychotherapy-intro');
    const offeringInner = root.querySelector<HTMLElement>('.psychotherapy-inner');
    const offeringStage = root.querySelector<HTMLElement>('.psychotherapy-stage');
    const offeringSteps = Array.from(root.querySelectorAll<HTMLElement>('.psychotherapy-step'));
    const offeringCTA = root.querySelector<HTMLElement>('.psychotherapy-cta');
    const words = Array.from(root.querySelectorAll<HTMLElement>('.manifesto-word'));
    if (!journey || !list || !manifesto || !profile || !milestones.length) return;

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const compact = window.matchMedia('(max-width: 760px), (max-width: 960px) and (max-height: 500px)');
    let frame = 0;

    const update = () => {
      frame = 0;
      const viewport = window.innerHeight;
      const enhanced = !motion.matches && !compact.matches;
      root.classList.toggle('narrative-motion', enhanced);
      const markerPositions = milestones.map(item => item.offsetTop + 28);
      const first = markerPositions[0];
      const last = markerPositions[markerPositions.length - 1];
      list.style.setProperty('--rail-top', `${first}px`);
      list.style.setProperty('--rail-height', `${last - first}px`);
      if (!enhanced) {
        // Compact screens use the same complete reading layout before and after JS.
        root.classList.remove('offering-motion');
        root.style.setProperty('--journey-top', '0px');
        root.style.setProperty('--profile-top', '0px');
        list.style.setProperty('--rail-progress', '1');
        milestones.forEach(item => item.classList.add('milestone-active'));
        words.forEach(word => word.style.setProperty('--word-opacity', '1'));
        manifesto.style.setProperty('--hint-opacity', '0');
        offeringSteps.forEach(step => {
          step.style.setProperty('--step-opacity', '1');
          step.style.setProperty('--step-y', '0px');
          step.style.setProperty('--step-line', '1');
        });
        if (offeringCTA) {
          offeringCTA.style.setProperty('--booking-opacity', '1');
          offeringCTA.style.setProperty('--booking-y', '0px');
          offeringCTA.inert = false;
        }
        return;
      }
      root.style.setProperty('--journey-top', `${Math.min(0, viewport - journey.offsetHeight)}px`);
      root.style.setProperty('--profile-top', `${Math.min(0, viewport - profile.offsetHeight)}px`);
      // Use natural flow when a short viewport or enlarged text needs more reading space.
      const offeringFits = !!offeringInner && offeringInner.offsetHeight <= viewport + 2 && viewport > 480;
      root.classList.toggle('offering-motion', offeringFits);
      const listTop = list.getBoundingClientRect().top;
      const readingLine = viewport * .74;
      // The final milestone must be readable before the next panel covers the sticky section.
      const journeyAtEnd = journey.getBoundingClientRect().bottom <= viewport + 1;
      list.style.setProperty('--rail-progress', String(journeyAtEnd ? 1 : clamp((readingLine - listTop - first) / Math.max(1, last - first))));
      milestones.forEach((item, index) => {
        item.classList.toggle('milestone-active', journeyAtEnd || listTop + markerPositions[index] <= readingLine);
      });

      const bounds = manifesto.getBoundingClientRect();
      // Finish the sentence before the light panel starts entering the viewport.
      const revealDistance = Math.max(1, bounds.height - viewport * 2) * .78;
      const progress = clamp(-bounds.top / revealDistance);
      words.forEach((word, index) => {
        const intensity = clamp(progress * (words.length + 1) - index);
        word.style.setProperty('--word-opacity', String(.18 + intensity * .82));
      });
      const panelTop = profile.getBoundingClientRect().top;
      manifesto.style.setProperty('--hint-opacity', String(clamp((panelTop - viewport * .82) / (viewport * .18))));

      if (offering && offeringStage && offeringFits) {
        const offeringBounds = offering.getBoundingClientRect();
        const progress = clamp(-offeringBounds.top / Math.max(1, offeringBounds.height - offeringStage.offsetHeight));
        offeringSteps.forEach((step, index) => {
          const start = [.06, .25, .44][index] ?? .44;
          const intensity = clamp((progress - start) / .2);
          step.style.setProperty('--step-opacity', String(intensity));
          step.style.setProperty('--step-y', `${(1 - intensity) * 22}px`);
          step.style.setProperty('--step-line', String(intensity));
        });
        const bookingIntensity = clamp((progress - .68) / .16);
        offeringCTA?.style.setProperty('--booking-opacity', String(bookingIntensity));
        offeringCTA?.style.setProperty('--booking-y', `${(1 - bookingIntensity) * 14}px`);
        if (offeringCTA) offeringCTA.inert = bookingIntensity < .05;
      } else if (offeringCTA) {
        offeringCTA.inert = false;
      }
    };
    const schedule = () => { if (!frame) frame = window.requestAnimationFrame(update); };
    const scroll = () => { if (!motion.matches && !compact.matches) schedule(); };
    const configure = () => {
      window.cancelAnimationFrame(frame);
      frame = 0;
      update();
    };
    configure();
    window.addEventListener('scroll', scroll, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    motion.addEventListener('change', configure);
    compact.addEventListener('change', configure);
    const resizeObserver = 'ResizeObserver' in window ? new ResizeObserver(schedule) : null;
    resizeObserver?.observe(journey);
    resizeObserver?.observe(list);
    resizeObserver?.observe(manifesto);
    resizeObserver?.observe(profile);
    if (offeringInner) resizeObserver?.observe(offeringInner);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', scroll);
      window.removeEventListener('resize', schedule);
      motion.removeEventListener('change', configure);
      compact.removeEventListener('change', configure);
      resizeObserver?.disconnect();
      root.classList.remove('narrative-motion');
      root.classList.remove('offering-motion');
      if (offeringCTA) offeringCTA.inert = false;
    };
  }, []);

  return rootRef;
}

function ExperienceTimeline() {
  return <section id="trajetoria" className="journey-section" aria-labelledby="journey-title">
    <div className="section-shell journey-inner">
      <div className="journey-heading reveal">
        <p className="eyebrow">MINHA TRAJETÓRIA</p>
        <h2 id="journey-title">Uma história construída<br className="journey-title-break"/> com dedicação <em>à Psicologia.</em></h2>
      </div>
      <ol className="journey-list">
        {timeline.map(item => <li className={`journey-milestone${item.year ? '' : ' journey-milestone-undated'}`} key={item.title}>
          {item.year && <span className="journey-date">{item.year}</span>}
          <span className="journey-marker" aria-hidden="true"/>
          <div className="journey-story"><h3>{item.title}</h3><p className="journey-details">({item.description})</p></div>
        </li>)}
      </ol>
    </div>
  </section>;
}

function Manifesto() {
  const words = aboutContent.manifesto.split(' ');
  return <section className="manifesto-section" aria-labelledby="manifesto-title">
    <div className="manifesto-stage">
      <h2 id="manifesto-title" className="manifesto-title" aria-label={aboutContent.manifesto}>
        <span aria-hidden="true">{words.map((word, index) => <span key={index} className={`manifesto-word${index === 2 || index === 3 ? ' manifesto-emphasis' : ''}`}>{word}{index < words.length - 1 ? ' ' : ''}</span>)}</span>
      </h2>
      <div className="manifesto-hint" aria-hidden="true"><span>ARRASTE PARA BAIXO</span><ArrowDown size={22} strokeWidth={1}/></div>
    </div>
  </section>;
}

function PersonalIntroduction() {
  return <section id="sobre" className="profile-section" aria-labelledby="profile-title">
    <div className="section-shell profile-grid">
      <div className="profile-visual about-photo-collage" role="group" aria-label="Geane Crozeta em diferentes momentos de sua trajetória">
        <figure className="about-photo about-photo-graduation reveal" style={{ '--delay': '0ms' } as CSSProperties}>
          <picture>
            <source type="image/webp" srcSet="/images/geane-sobre-formatura-240.webp 240w, /images/geane-sobre-formatura-400.webp 400w, /images/geane-sobre-formatura-640.webp 640w" sizes="(max-width: 760px) 45vw, (max-width: 960px) 260px, 22vw"/>
            <img src={graduationPhoto} alt="Geane Crozeta sorrindo em sua formatura em Psicologia" width={640} height={854} loading="lazy" decoding="async"/>
          </picture>
        </figure>
        <figure className="about-photo about-photo-portrait reveal" style={{ '--delay': '100ms' } as CSSProperties}>
          <picture>
            <source type="image/webp" srcSet="/images/geane-sobre-retrato-320.webp 320w, /images/geane-sobre-retrato-480.webp 480w, /images/geane-sobre-retrato-720.webp 720w, /images/geane-sobre-retrato-971.webp 971w" sizes="(max-width: 760px) 48vw, (max-width: 960px) 390px, 32vw"/>
            <img src={portraitPhoto} alt="Retrato de Geane Crozeta com blazer escuro e blusa de gola alta clara" width={971} height={1126} loading="lazy" decoding="async"/>
          </picture>
        </figure>
        <figure className="about-photo about-photo-seated reveal" style={{ '--delay': '200ms' } as CSSProperties}>
          <picture>
            <source type="image/webp" srcSet="/images/geane-sobre-sentada-320.webp 320w, /images/geane-sobre-sentada-480.webp 480w, /images/geane-sobre-sentada-720.webp 720w, /images/geane-sobre-sentada-934.webp 934w" sizes="(max-width: 760px) 85vw, (max-width: 960px) 380px, 31vw"/>
            <img src={seatedPhoto} alt="Geane Crozeta sorrindo, sentada em uma poltrona" width={934} height={1074} loading="lazy" decoding="async"/>
          </picture>
        </figure>
      </div>
      <div className="profile-copy">
        <p className="eyebrow reveal">{aboutContent.eyebrow}</p>
        <h2 id="profile-title" className="profile-title reveal"><span>Prazer, sou </span><span>Geane Crozeta.</span></h2>
        <div className="profile-paragraphs">{aboutContent.paragraphs.map(paragraph => <p className="reveal" key={paragraph}>{paragraph}</p>)}</div>
        <div className="profile-actions">
          <a className="button profile-primary reveal" href={contactLinks.whatsapp} target="_blank" rel="noopener noreferrer">Entre em contato</a>
          <div className="profile-socials reveal" aria-label="Redes profissionais">
            <a className="profile-social" href={contactLinks.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram de Geane Crozeta"><Instagram size={22} strokeWidth={1.5} aria-hidden="true"/></a>
            {contactLinks.linkedin ? <a className="profile-social" href={contactLinks.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn de Geane Crozeta"><Linkedin size={22} strokeWidth={1.5} aria-hidden="true"/></a> : <span className="profile-social profile-social-pending" role="img" aria-label="LinkedIn, em breve" title="LinkedIn, em breve"><Linkedin size={22} strokeWidth={1.5} aria-hidden="true"/><small>Em breve</small></span>}
          </div>
        </div>
      </div>
    </div>
  </section>;
}

function PsychotherapyOffer() {
  return <section id="atendimentos" className="psychotherapy-section" aria-labelledby="psychotherapy-title">
    <span id="psicoterapia" className="anchor-alias" aria-hidden="true"/>
    <div className="psychotherapy-intro">
      <div className="psychotherapy-stage">
        <div className="section-shell psychotherapy-inner">
          <div className="psychotherapy-heading">
            <p className="psychotherapy-introduction">{psychotherapyContent.introduction}</p>
            <h2 id="psychotherapy-title">{psychotherapyContent.title}</h2>
          </div>
          <ul className="psychotherapy-audiences" aria-label="Públicos atendidos">
            {psychotherapyContent.audiences.map((audience, index) => <li key={audience} className={`psychotherapy-step psychotherapy-audience psychotherapy-audience-${index}`}><span aria-hidden="true" className="psychotherapy-line"/><span>{audience}</span></li>)}
          </ul>
          <div className="psychotherapy-cta"><AppointmentButton/></div>
        </div>
      </div>
    </div>
  </section>;
}

export function OpeningNarrative() {
  const rootRef = useNarrativeScroll();
  return <div ref={rootRef} className="opening-narrative">
    <ExperienceTimeline/>
    <Manifesto/>
    <PersonalIntroduction/>
    <PsychotherapyOffer/>
  </div>;
}
