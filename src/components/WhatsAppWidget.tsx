import { useEffect, useState } from 'react';
import { contactLinks } from '../contacts';

export function WhatsAppWidget() {
  const [formFocused, setFormFocused] = useState(false);

  useEffect(() => {
    let active = true;
    const updateFocus = (event?: FocusEvent) => {
      const target = event?.target ?? document.activeElement;
      const editing = target instanceof Element && !!target.closest('form, dialog[open]');
      setFormFocused(editing);
    };
    // A click on plain page content can blur a field without another focusin.
    // Read activeElement after the focus transition, including explicit blur().
    const updateAfterBlur = () => queueMicrotask(() => { if (active) updateFocus(); });
    updateFocus();
    document.addEventListener('focusin', updateFocus);
    document.addEventListener('focusout', updateAfterBlur);
    return () => {
      active = false;
      document.removeEventListener('focusin', updateFocus);
      document.removeEventListener('focusout', updateAfterBlur);
    };
  }, []);

  return <aside className="whatsapp-widget" aria-label="Contato por WhatsApp" hidden={formFocused}>
    <a className="whatsapp-toggle" href={contactLinks.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Conversar com Geane pelo WhatsApp">
      <img src="/brand/whatsapp-white.svg" alt="" width={28} height={28} aria-hidden="true"/>
    </a>
  </aside>;
}
