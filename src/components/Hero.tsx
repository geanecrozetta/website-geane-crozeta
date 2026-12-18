import heroPhotograph from '../../site-foto-geane-secao-1.png';
import { AppointmentButton } from './AppointmentButton';

/** The current source photograph receives a new content hash in every changed build. */
export function Hero() {
  return <section id="inicio" className="hero" aria-labelledby="hero-title">
    <picture className="hero-background">
      <source type="image/webp" media="(max-width: 760px), (min-width: 600px) and (max-width: 960px) and (max-height: 500px) and (orientation: landscape) and (pointer: coarse)" srcSet="/images/mobile/hero-900.webp?v=blazer-c5b2bc2d 900w, /images/mobile/hero-1600.webp?v=blazer-c5b2bc2d 1600w, /images/mobile/hero-2400.webp?v=blazer-c5b2bc2d 2400w, /images/mobile/hero-2880.webp?v=blazer-c5b2bc2d 2880w" sizes="(max-width: 360px) 720px, (min-width: 600px) and (max-height: 500px) and (orientation: landscape) and (pointer: coarse) 864px, (max-width: 488px) 216vw, 1056px"/>
      <source type="image/webp" srcSet="/images/desktop/hero-3840.webp?v=c5b2bc2d"/>
      <img src={heroPhotograph} alt="Geane Crozeta em seu consultório, com livros e plantas ao fundo" width={3840} height={1920} fetchPriority="high" decoding="async"/>
    </picture>
    <div className="hero-grid">
      <div className="hero-copy">
        <h1 id="hero-title"><span className="hero-line"><span>Um espaço de escuta, </span></span><span className="hero-line"><span>cuidado e <em>confiança.</em></span></span></h1>
        <p className="hero-description">Há cerca de 30 anos, Geane Crozeta dedica sua trajetória à Psicologia, reunindo experiência clínica e conhecimentos em Terapia Cognitivo-Comportamental.</p>
        <div className="hero-actions"><AppointmentButton/></div>
      </div>
    </div>
  </section>;
}
