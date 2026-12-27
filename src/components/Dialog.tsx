import { useLayoutEffect, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';

export default function Dialog({ title, children, onClose, className }: {
  title: string;
  className?: string;
  children: ReactNode;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  // Close while the dialog is still mounted so the browser restores focus.
  useLayoutEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    dialog.querySelector('input')?.focus();
    return () => dialog.close();
  }, []);

  return (
    <dialog ref={ref} className={className} aria-labelledby="dialog-title" onCancel={onClose}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div>
        <div className="dialog-head">
          <h2 id="dialog-title">{title}</h2>
          <button className="icon" onClick={onClose} aria-label="Close dialog"><X /></button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
