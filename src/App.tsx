import { useEffect, useLayoutEffect, useState } from 'react';
import Navbar from './components/Navbar';
import CommandPalette from './components/CommandPalette';
import AsciiFire from './components/AsciiFire';
import Hero from './components/Hero';
import About from './components/About';
import ProjectShowcase from './components/ProjectShowcase';
import Background from './components/Background';
import Contact from './components/Contact';
import type { TopicId } from './knowledge';

export default function App() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [topic, setTopic] = useState<TopicId>('cs');
  const [theme, setTheme] = useState<'light' | 'dark'>(() =>
    document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('theme', theme);
    } catch { /* Keep the selection for this page when storage is blocked. */ }
  }, [theme]);

  useEffect(() => {
    const openSearch = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        if (!document.querySelector('dialog[open]')) setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', openSearch);
    const revealFragment = () => {
      const target = document.getElementById(location.hash.slice(1));
      if (target instanceof HTMLDetailsElement) target.open = true;
      return target;
    };
    // React mounts the targets after the browser's initial fragment lookup.
    revealFragment()?.scrollIntoView({ behavior: 'instant' });
    window.addEventListener('hashchange', revealFragment);
    return () => {
      window.removeEventListener('keydown', openSearch);
      window.removeEventListener('hashchange', revealFragment);
    };
  }, []);

  useEffect(() => {
    // Only animate on entry. Content stays visible without the observer and
    // keyboard focus and fragment links never have to wait for a reveal.
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        if (!entry.target.matches(':focus-within, :target')) entry.target.classList.add('entered');
        observer.unobserve(entry.target);
      }
    });
    document.querySelectorAll('[data-reveal]').forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <a className="skip" href="#projects">Skip to projects</a>
      <Navbar openSearch={() => setSearchOpen(true)} theme={theme}
        onToggleTheme={() => setTheme(current => current === 'dark' ? 'light' : 'dark')} />
      {searchOpen && <CommandPalette onSelect={setTopic} onClose={() => setSearchOpen(false)} />}
      <main>
        <AsciiFire theme={theme} />
        <Hero />
        <About />
        <ProjectShowcase onSelect={setTopic} />
        <Background selected={topic} onSelect={setTopic} />
        <Contact />
      </main>
    </>
  );
}
