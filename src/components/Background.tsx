import { BrainCircuit, Braces, ChevronDown, GraduationCap, PanelsTopLeft, Terminal } from 'lucide-react';
import Certifications from './Certifications';
import { education, skills } from '../data';
import KnowledgeMap, { type TopicSelection } from './KnowledgeMap';
import { skillTopics } from '../knowledge';

const icons = [Braces, PanelsTopLeft, BrainCircuit, Terminal];

export default function Background({ selected, onSelect }: TopicSelection) {
  return (
    <>
      <section id="skills" className="wrap block-section">
        <h2 data-reveal><small aria-hidden="true">03</small>Technical skills<span>.</span></h2>
        <div className="skill-groups" data-reveal>
          {skills.map((group, index) => {
            const Icon = icons[index];
            return (
              <div className="skill-group" key={group.title}>
                <h3><Icon aria-hidden="true" />{group.title}</h3>
                <ul className="tags">
                  {group.items.map(item => (
                    <li key={item}>
                      <a href="#skills-map" aria-label={item + ' on the skills map'}
                        onClick={() => onSelect(skillTopics[item])}>{item}</a>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
        <KnowledgeMap selected={selected} onSelect={onSelect} />
      </section>

      <section id="timeline" className="wrap block-section education">
        <h2 data-reveal><small aria-hidden="true">04</small>Education<span>.</span></h2>
        <div className="timeline">
          {education.map(entry => (
            <article key={entry.title} data-reveal>
              <small><GraduationCap aria-hidden="true" /> {entry.date}</small>
              <div>
                <h3>{entry.title}</h3>
                <p>{entry.school}</p>
                <p>{entry.detail}</p>
              </div>
              <strong>{entry.grade}</strong>
            </article>
          ))}
        </div>
        <details>
          <summary>Hackathons &amp; events <ChevronDown /></summary>
          <p>I participated in the 36-hour Mission Schrödinger’s Cat hackathon at SRM University-AP and the 24-hour VVIT 2K25 hackathon. I also took part in Digital Campus 2.0 on Google Cloud and the ISTE student chapter’s YARIN event at PVPSIT.</p>
        </details>
      </section>

      <Certifications />
    </>
  );
}
