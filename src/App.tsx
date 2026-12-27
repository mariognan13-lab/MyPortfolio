import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import CommandPalette from './components/CommandPalette';
import Hero from './components/Hero';
import ProjectShowcase from './components/ProjectShowcase';
import Background from './components/Background';
import Contact from './components/Contact';
import type { TopicId } from './knowledge';

export default function App() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [topic, setTopic] = useState<TopicId>('cs');

  useEffect(() => {
    const openSearch = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        if (!document.querySelector('dialog[open]')) setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', openSearch);
    // React mounts the targets after the browser's initial fragment lookup.
    document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
    return () => window.removeEventListener('keydown', openSearch);
  }, []);

  return (
    <>
      <a className="skip" href="#projects">Skip to projects</a>
      <Navbar openSearch={() => setSearchOpen(true)} />
      {searchOpen && <CommandPalette onSelect={setTopic} onClose={() => setSearchOpen(false)} />}
      <main>
        <Hero />
        <ProjectShowcase onSelect={setTopic} />
        <Background selected={topic} onSelect={setTopic} />
        <Contact />
      </main>
    </>
  );
}
