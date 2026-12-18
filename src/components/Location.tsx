import { Clock3, MapPin, Monitor, Phone } from 'lucide-react';
import { contactConfig, contactLinks } from '../contacts';

export function Location() {
  return <section id="localizacao" className="location-section" aria-labelledby="location-title">
    <div className="section-shell">
      <div className="location-layout">
        <div className="location-copy reveal">
          <p className="eyebrow">LOCALIZAÇÃO E CONTATO</p>
          <h2 id="location-title">Onde me <em>encontrar.</em></h2>
          <dl className="location-details">
            <div><Monitor size={20} strokeWidth={1.4} aria-hidden="true"/><dt>Modalidades de atendimento</dt><dd>{contactConfig.attendanceModes}</dd></div>
            <div><Clock3 size={20} strokeWidth={1.4} aria-hidden="true"/><dt>Horário de atendimento</dt><dd>{contactConfig.attendanceHours}</dd></div>
            <div><MapPin size={20} strokeWidth={1.4} aria-hidden="true"/><dt>Localização</dt><dd>{contactConfig.professionalAddress ?? contactConfig.locationName}</dd></div>
            <div><Phone size={20} strokeWidth={1.4} aria-hidden="true"/><dt>Telefone e WhatsApp</dt><dd><a href={contactLinks.whatsapp} target="_blank" rel="noopener noreferrer">{contactConfig.whatsappDisplay}</a></dd></div>
          </dl>
        </div>
        <div className="location-map-area reveal">
          <div className="location-map-panel map-enabled" id="location-map-panel">
            <iframe className="location-map-frame" src={contactLinks.googleMapsEmbed} title={`Localização do consultório: ${contactConfig.professionalAddress}`} width={640} height={500} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen/>
          </div>
        </div>
      </div>
    </div>
  </section>;
}
