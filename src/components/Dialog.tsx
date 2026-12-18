import { useEffect, useRef } from 'react';
import type { ReactNode, RefObject } from 'react';
import { X } from 'lucide-react';

export function Dialog({ title, children, onClose, returnFocusRef }: { title: string; children: ReactNode; onClose: () => void; returnFocusRef?: RefObject<HTMLElement | null> }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    // A submit control may lose focus while disabled before the dialog mounts.
    const previousFocus = returnFocusRef?.current ?? (document.activeElement as HTMLElement | null);
    dialog?.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      dialog?.close();
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [returnFocusRef]);
  return <dialog ref={ref} className="dialog" onCancel={(event) => { event.preventDefault(); onClose(); }} onClick={(event) => { if (event.target === event.currentTarget) onClose(); }} aria-labelledby="dialog-title">
    <div className="dialog-inner">
      <button className="icon-button dialog-close" onClick={onClose} aria-label="Fechar janela"><X size={22}/></button>
      <span className="eyebrow">GEANE CROZETA · PSICOLOGIA</span>
      <h2 id="dialog-title">{title}</h2>
      {children}
    </div>
  </dialog>;
}
