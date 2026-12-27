import { ArrowUpRight, Award, ChevronDown, GraduationCap } from 'lucide-react';
import { codingProfiles, credentials, education, skills } from '../data';
import KnowledgeMap, { type TopicSelection } from './KnowledgeMap';
import { skillTopics } from '../knowledge';

export default function Background({ selected, onSelect }: TopicSelection) {
  return (
    <>
      <section id="skills" className="wrap block-section">
        <h2>Technical skills<span>.</span></h2>
        <div className="grid gap-7 md:grid-cols-2">
          {skills.map(group => (
            <div key={group.title}>
              <h3>{group.title}</h3>
              <ul className="tags">
                {group.items.map(item => (
                  <li key={item}>
                    <a href="#skills-map" aria-label={item + ' on the skills map'}
                      onClick={() => onSelect(skillTopics[item])}>{item}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <KnowledgeMap selected={selected} onSelect={onSelect} />
        <div className="profiles" id="coding-profiles">
          <h3>Competitive programming</h3>
          <p>I practice data structures and algorithms in C++ and earned five stars in problem solving on HackerRank.</p>
          <div className="actions">
            {codingProfiles.map(([label, url]) => (
              <a className="link" href={url} key={url} target="_blank" rel="noreferrer">{label} <ArrowUpRight /></a>
            ))}
          </div>
        </div>
      </section>

      <section id="timeline" className="wrap block-section education">
        <h2>Education<span>.</span></h2>
        {education.map(entry => (
          <article key={entry.title}>
            <small><GraduationCap /> {entry.date}</small>
            <div>
              <h3>{entry.title}</h3>
              <p>{entry.school}</p>
              <p>{entry.detail}</p>
            </div>
            <strong>{entry.grade}</strong>
          </article>
        ))}
        <details>
          <summary>Hackathons &amp; events <ChevronDown /></summary>
          <p>I participated in the 36-hour Mission Schrödinger’s Cat hackathon at SRM University-AP and the 24-hour VVIT 2K25 hackathon. I also took part in Digital Campus 2.0 on Google Cloud and the ISTE student chapter’s YARIN event at PVPSIT.</p>
        </details>
      </section>

      <section id="research" className="wrap block-section">
        <h2>Certifications<span>.</span></h2>
        <div className="credentials grid md:grid-cols-2">
          {credentials.map(item => (
            <details id={item.id} key={item.id} tabIndex={-1}>
              <summary>
                <Award />
                <span>{item.title}<small>{item.issuer}</small></span>
                <ChevronDown />
              </summary>
              <p>{item.summary}</p>
              {item.url && <a href={item.url} className="link" target="_blank" rel="noreferrer"
                aria-label={'Verify credential for ' + item.title}>Verify credential <ArrowUpRight /></a>}
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
