import { Instagram, Linkedin } from 'lucide-react';
import { siteConfig } from '../content';
import { contactConfig, contactLinks } from '../contacts';

/** Original Doctoralia symbol path, from its official SVG. See public/brand/SOURCES.md. */
function DoctoraliaIcon() {
  return <svg viewBox="0 0 632 600" width={22} height={22} fill="currentColor" aria-hidden="true"><path d="M27.2817 177.71c3.4614-10.569 14.4277-16.74 25.2607-14.216l162.5226 37.873c11.462 2.67 22.628-5.443 23.624-17.167l13.989-164.5657C253.622 8.53153 262.911 0 274.056 0h85.285c11.146 0 20.436 8.53319 21.379 19.6372l12.819 151.0558c.569 6.698-3.402 12.96-9.688 15.343-63.492 24.077-103.851 41.482-151.193 72.659-30.562 20.127-61.243 43.12-88.288 68.84-5.047 4.8-12.44 6.285-18.867 3.6l-112.3159-46.925c-10.32446-4.313-15.60156-15.835-12.11955-26.467l26.21185-80.033zm441.8883 418.258c-8.997 6.464-21.436 5.016-28.707-3.34l-80.753-92.801c-4.655-5.349-5.597-13.037-1.899-19.088 20.733-33.926 55.714-69.334 89.895-94.341 5.901-4.318 14.152-2.494 17.971 3.742l78.198 127.691c5.867 9.581 3.347 22.065-5.779 28.621l-68.926 49.516zm-288.038.205c10.509 7.274 24.989 3.786 31.425-7.255 89.37-153.318 229.418-267.187 404.47-306.9 11.369-2.579 18.325-14.299 14.695-25.374l-25.978-79.253c-3.168-9.666-12.708-15.812-22.787-14.422-216.184 29.82-400.643 155.877-505.3136 335.993-5.9933 10.398-2.7963 23.607 7.0926 30.452l96.4454 66.759z"/></svg>;
}

export function ProfessionalFooter({ homePage = true }: { homePage?: boolean }) {
  const homeLink = (href: string) => homePage ? href : `/${href}`;
  const confirmedEmail = contactConfig.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactConfig.email) ? contactConfig.email : null;

  return <footer id="redes" className="professional-footer">
    <div className="section-shell">
      <div className="professional-footer-grid">
        <div className="professional-footer-brand">
          <a href={homeLink('#inicio')} aria-label="Geane Crozeta. Voltar ao início">{siteConfig.name}</a>
          <p className="professional-registration">Psicóloga | {siteConfig.registration}</p>
        </div>
        <div className="professional-footer-column professional-footer-social-column">
          <h2>Minhas Redes Sociais</h2>
          <div className="professional-socials" aria-label="Plataformas profissionais">
            <a className="professional-social" href={contactLinks.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram de Geane Crozeta" title="Instagram"><Instagram size={17} strokeWidth={1.4} aria-hidden="true"/></a>
            {contactLinks.linkedin
              ? <a className="professional-social" href={contactLinks.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn de Geane Crozeta" title="LinkedIn"><Linkedin size={17} strokeWidth={1.4} aria-hidden="true"/></a>
              : <span className="professional-social professional-social-pending" role="img" aria-label="LinkedIn, endereço em confirmação" title="LinkedIn, endereço em confirmação"><Linkedin size={17} strokeWidth={1.4} aria-hidden="true"/></span>}
            <a className="professional-social" href={contactLinks.doctoralia} target="_blank" rel="noopener noreferrer" aria-label="Perfil de Geane Crozeta na Doctoralia" title="Doctoralia"><DoctoraliaIcon/></a>
            <a className="professional-social professional-social-lattes" href={contactLinks.lattes} target="_blank" rel="noopener noreferrer" aria-label="Currículo Lattes de Geane Crozeta, CNPq" title="Currículo Lattes: CNPq"><img src="/brand/cnpq-white.png" width={38} height={18} alt="" loading="lazy" decoding="async"/></a>
          </div>
        </div>
        <div className="professional-footer-column professional-footer-contact">
          <h2>Contato</h2>
          <dl className="professional-footer-details">
            <div><dt>Telefone / WhatsApp</dt><dd><a href={contactLinks.whatsapp} target="_blank" rel="noopener noreferrer">{contactConfig.whatsappDisplay}</a></dd></div>
            <div><dt>E-mail</dt><dd>{confirmedEmail ? <a href={`mailto:${confirmedEmail}`}>{confirmedEmail}</a> : contactConfig.emailPendingConfirmation}</dd></div>
            <div><dt>Horário de atendimento</dt><dd>{contactConfig.attendanceHours}</dd></div>
          </dl>
        </div>
      </div>
      <div className="professional-footer-bottom">
        <small>© {new Date().getFullYear()} Geane Crozeta. Todos os direitos reservados.</small>
        <span>Psicóloga | {siteConfig.registration}</span>
      </div>
    </div>
  </footer>;
}
