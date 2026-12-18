import { contactLinks } from '../contacts';

export function AppointmentButton({ className = '', label = 'Agende uma consulta' }: { className?: string; label?: string }) {
  return <a className={`button appointment-button ${className}`} href={contactLinks.appointment} target="_blank" rel="noopener noreferrer">{label}</a>;
}
