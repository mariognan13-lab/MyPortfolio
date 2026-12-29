import { Moon, Sun } from 'lucide-react';

export default function Appearance({ theme, onToggle }: {
  theme: 'light' | 'dark';
  onToggle: () => void;
}) {
  const dark = theme === 'dark';
  const label = dark ? 'Switch to light mode' : 'Switch to dark mode';

  return (
    <button type="button" className="icon" role="switch" aria-label="Dark mode"
      aria-checked={dark} title={label} onClick={onToggle}>
      {dark ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
    </button>
  );
}
