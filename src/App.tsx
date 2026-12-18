import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { navigation } from './content';
import { contactLinks } from './contacts';
import { Specialties, CareProcess } from './components/ClinicalJourney';
import { FAQ, FinalContact } from './components/ClosingSections';
import { Feedbacks } from './components/Feedbacks';
import { ProfessionalFooter } from './components/ProfessionalFooter';
import { OpeningNarrative } from './components/OpeningNarrative';
import { Hero } from './components/Hero';
import { WhatsAppWidget } from './components/WhatsAppWidget';
import { pageSEO } from './seo';

function Header({ homePage }: { homePage: boolean }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('#inicio');
  const toggleRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const homeLink = (href: string) => homePage ? href : `/${href}`;

  useEffect(() => {
    const scroll = () => setScrolled(window.scrollY > 20);
    scroll();
    window.addEventListener('scroll', scroll, { passive: true });
    const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) setActive(`#${entry.target.id}`); });
    }, { rootMargin: '-15% 0px -65% 0px', threshold: 0 }) : null;
    if (homePage) navigation.forEach(item => { const element = document.querySelector(item.href); if (element) observer?.observe(element); });
    const resize = () => { if (window.innerWidth > 1180) setOpen(false); };
    window.addEventListener('resize', resize);
    return () => { window.removeEventListener('scroll', scroll); window.removeEventListener('resize', resize); observer?.disconnect(); };
  }, [homePage]);

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => { if (event.key === 'Escape') { setOpen(false); toggleRef.current?.focus(); } };
    const outside = (event: PointerEvent) => { if (event.target instanceof Node && !headerRef.current?.contains(event.target)) setOpen(false); };
    document.addEventListener('keydown', close);
    document.addEventListener('pointerdown', outside);
    return () => { document.removeEventListener('keydown', close); document.removeEventListener('pointerdown', outside); };
  }, [open]);

  const contact = <a className="header-contact" href={contactLinks.whatsapp} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>Entre em contato</a>;
  return <header ref={headerRef} className={`header ${scrolled ? 'header-scrolled' : ''}${homePage ? '' : ' header-on-page'}`}>
    <div className="header-inner">
      <a className="brand" href={homeLink('#inicio')} aria-label="Geane Crozeta. Voltar ao início"><span>Geane Crozeta</span></a>
      <div className="header-navigation"><nav aria-label="Navegação principal" className="desktop-nav">{navigation.map(item => <a key={item.href} href={homeLink(item.href)} aria-current={homePage && active === item.href ? 'location' : undefined}>{item.label}</a>)}{contact}</nav></div>
      <button type="button" ref={toggleRef} className="icon-button menu-toggle" aria-label={open ? 'Fechar menu' : 'Abrir menu'} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
    </div>
    <nav className={`mobile-nav ${open ? 'is-open' : ''}`} id="mobile-navigation" aria-label="Navegação mobile" aria-hidden={!open} inert={!open}>{navigation.map(item => <a key={item.href} href={homeLink(item.href)} onClick={() => setOpen(false)} aria-current={homePage && active === item.href ? 'location' : undefined}>{item.label}</a>)}{contact}</nav>
  </header>;
}

export default function App(_props: { path?: string } = {}) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    document.title = pageSEO().title;
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll('.reveal');
    const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer?.unobserve(entry.target); }
    }), { threshold: .12 }) : null;
    elements.forEach(element => { if (observer) { element.classList.add('reveal-ready'); observer.observe(element); } });
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
    };
    const scroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', scroll, { passive: true });
    return () => { observer?.disconnect(); cancelAnimationFrame(frame); window.removeEventListener('scroll', scroll); };
  }, []);

  return <>
    <a href="#conteudo" className="skip-link">Pular para o conteúdo</a>
    <div className="scroll-progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true"/>
    <Header homePage/>
    <main id="conteudo" tabIndex={-1}><><Hero/><OpeningNarrative/><Specialties/><CareProcess/><FAQ/><Feedbacks/><FinalContact/></>
    </main>
    <ProfessionalFooter homePage/>
    <WhatsAppWidget/>
    <a className="mobile-scroll" href="#sobre" aria-label="Conhecer Geane"><ChevronDown size={18}/></a>
  </>;
}
