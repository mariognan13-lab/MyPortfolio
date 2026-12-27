import { useEffect, useState } from 'react';
import { Download, Menu, Search, X } from 'lucide-react';
import { sections } from '../data';
import Appearance from './Appearance';

export default function Navbar({ openSearch }: { openSearch: () => void }) {
  const [active, setActive] = useState('about');
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const targets = sections.map(([id]) => document.getElementById(id)!);
    const update = () => {
      const atEnd = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
      const current = targets.filter(el => el.getBoundingClientRect().top <= 125).pop();
      setActive(atEnd ? 'contact' : current?.id ?? 'about');
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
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
        <a className="brand" href="#about" aria-label="MS. Mario Seelam home" onClick={() => setMenu(false)}>
          MS<span>.</span>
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
          <Appearance onOpen={() => setMenu(false)} />
          <a className="btn resume" href="/resume.pdf" download="Mario-Seelam-Resume.pdf">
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
    </header>
  );
}
