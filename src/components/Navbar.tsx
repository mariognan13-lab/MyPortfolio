import { useEffect, useRef, useState } from 'react';
import { Download, Menu, Search, X } from 'lucide-react';
import { sections } from '../data';
import Appearance from './Appearance';

export default function Navbar({ openSearch, theme, onToggleTheme }: {
  openSearch: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}) {
  const [active, setActive] = useState('');
  const [menu, setMenu] = useState(false);
  const progress = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const targets = sections.map(([id]) => document.getElementById(id)!);
    const update = () => {
      const range = document.documentElement.scrollHeight - innerHeight;
      const atEnd = window.scrollY >= range - 2;
      const current = targets.filter(el => el.getBoundingClientRect().top <= 125).pop();
      setActive(atEnd ? 'contact' : current?.id ?? '');
      if (progress.current) {
        progress.current.style.transform = 'scaleX(' + Math.min(1, Math.max(0, scrollY / (range || 1))) + ')';
      }
    };
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <header onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setMenu(false); }}
      onKeyDown={e => {
        if (menu && e.key === 'Escape') {
          setMenu(false);
          document.getElementById('menu-toggle')?.focus();
        }
      }}>
      <div className="wrap header-row">
        <a className="brand" href="#hero" aria-label="Mario Seelam home" onClick={() => setMenu(false)}>
          <img src={import.meta.env.BASE_URL + 'mark.svg'} alt="" width="36" height="36" />
          <span>Mario Seelam</span>
        </a>
        <nav id="navigation" className={menu ? 'expanded' : ''} aria-label="Main">
          {sections.map(([id, label]) => (
            <a key={id} href={'#' + id} aria-current={active === id ? 'location' : undefined}
              onClick={() => setMenu(false)}>{label}</a>
          ))}
        </nav>
        <div className="controls">
          <button className="icon" aria-label="Search portfolio" title="Search (Ctrl or ⌘ + K)"
            onClick={() => { setMenu(false); openSearch(); }}><Search /></button>
          <Appearance theme={theme} onToggle={() => { setMenu(false); onToggleTheme(); }} />
          <a className="btn resume" href={import.meta.env.BASE_URL + 'resume.pdf'} download="Mario-Seelam-Resume.pdf">
            Resume <Download />
          </a>
          <button id="menu-toggle" className="icon" aria-label={menu ? 'Close menu' : 'Open menu'}
            aria-controls="navigation" aria-expanded={menu} onClick={() => {
              if (!menu) requestAnimationFrame(() => document.querySelector<HTMLAnchorElement>('nav a')?.focus());
              setMenu(!menu);
            }}>
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      <div className="reading-progress" ref={progress} aria-hidden="true" />
    </header>
  );
}
