import { useRef } from 'react';
import { ArrowDown, ArrowUpRight, CodeXml, Github, Linkedin, Mail, GraduationCap } from 'lucide-react';
import portrait from '../assets/images/mario_seelam_portrait.webp';
import { profile } from '../data';

function Portrait() {
  const start = useRef<number | null>(null);
  return (
    <div className="portrait-stage" aria-hidden="true">
      <div className="lanyard"
        onPointerDown={e => {
          if (e.button !== 0 || !e.isPrimary) return;
          start.current = e.clientX;
          e.currentTarget.setPointerCapture(e.pointerId);
          e.currentTarget.classList.add('dragging');
        }}
        onPointerMove={e => {
          if (start.current === null || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
          const angle = Math.min(19, Math.max(-19, (start.current - e.clientX) / 5));
          e.currentTarget.style.setProperty('--pull', angle + 'deg');
        }}
        onLostPointerCapture={e => {
          start.current = null;
          e.currentTarget.classList.remove('dragging');
          e.currentTarget.style.removeProperty('--pull');
        }}>
        <div className="strap"><CodeXml /><CodeXml /><CodeXml /></div>
        <div className="badge">
          <div className="clip" />
          <img src={portrait} alt="" draggable="false" fetchPriority="high" width="768" height="768" />
          <div className="badge-print">
            <CodeXml />
            <span>Developer</span>
            <i />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="about" className="hero">
      <div className="wrap hero-layout">
        <div className="intro">
          <div className="status"><i /> Open to work</div>
          <h1>{profile.name}<span>.</span></h1>
          <p className="role">Software Developer</p>
          <p className="bio">I’m a Computer Science student at PVPSIT. I build web apps and machine learning tools, from traffic maps to crop yield forecasts.</p>
          <div className="actions">
            <a className="btn primary" href="#projects">View projects <ArrowDown /></a>
            <a className="btn" href="#contact">Get in touch <ArrowUpRight /></a>
          </div>
          <div className="socials">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a>
            <a href={'mailto:' + profile.email} aria-label="Email Mario"><Mail /></a>
            <span><GraduationCap /> Class of 2028</span>
          </div>
        </div>
        <Portrait />
      </div>
    </section>
  );
}
