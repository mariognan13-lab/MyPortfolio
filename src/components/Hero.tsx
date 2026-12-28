import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Pause, Play } from 'lucide-react';
import { profile } from '../data';
import AsciiFire from './AsciiFire';
import Sketches from './Sketches';
import './Hero.css';

function HeroArt({ paused }: { paused: boolean }) {
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const art = layer.current!;
    const hero = art.parentElement!;
    const motion = matchMedia('(prefers-reduced-motion: no-preference) and (pointer: fine)');
    const reset = () => {
      art.style.removeProperty('--dx');
      art.style.removeProperty('--dy');
    };
    const move = (e: PointerEvent) => {
      if (paused || !motion.matches || e.pointerType !== 'mouse') return;
      const box = hero.getBoundingClientRect();
      art.style.setProperty('--dx', ((e.clientX - box.left) / box.width - .5) * 24 + 'px');
      art.style.setProperty('--dy', ((e.clientY - box.top) / box.height - .5) * 24 + 'px');
    };
    hero.addEventListener('pointermove', move);
    hero.addEventListener('pointerleave', reset);
    return () => {
      hero.removeEventListener('pointermove', move);
      hero.removeEventListener('pointerleave', reset);
      reset();
    };
  }, [paused]);

  return (
    <div ref={layer} className="hero-art" aria-hidden="true">
      <Sketches />
    </div>
  );
}

export default function Hero() {
  const [paused, setPaused] = useState(false);
  const [first, last] = profile.name.split(' ');

  return (
    <section id="hero" className="hero" data-paused={paused} aria-labelledby="name">
      <AsciiFire paused={paused} />
      <HeroArt paused={paused} />
      <div className="intro">
        <div className="status"><i />Available for work</div>
        <h1 id="name" aria-label={profile.name + '.'}>
          <span className="name-mask"><span>{first}</span></span>{' '}
          <span className="surname">
            <span className="name-mask"><span>{last}<b>.</b></span></span>
            <svg className="underline-art" viewBox="0 0 400 34" fill="none" aria-hidden="true">
              <path d="M5 25C92 6 244 -1 385 11C305 8 174 18 115 29" pathLength="1" />
            </svg>
          </span>
        </h1>
        <p className="role">Software Developer <span>&amp;</span> Competitive Programmer</p>
        <p className="bio">I study Computer Science at PVPSIT and build web apps and machine learning tools, from traffic maps to crop yield forecasts.</p>
        <div className="actions">
          <a className="btn primary" href="#projects">View projects <ArrowDown /></a>
          <a className="btn" href="#contact">Get in touch <ArrowUpRight /></a>
        </div>
      </div>
      <div className="hero-foot wrap">
        <div className="socials">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a>
          <a href={'mailto:' + profile.email} aria-label="Email Mario"><Mail /></a>
        </div>
        <a className="explore" href="#about" aria-label="Scroll to explore About me">
          <span className="mouse" /> Scroll to explore
        </a>
        <button className="motion-control" onClick={() => setPaused(!paused)}
          aria-label={paused ? 'Play motion' : 'Pause motion'}>
          {paused ? <Play /> : <Pause />} <span>{paused ? 'Play' : 'Pause'} motion</span>
        </button>
      </div>
    </section>
  );
}
