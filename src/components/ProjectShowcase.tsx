import { useRef, useState } from 'react';
import { ArrowUpRight, Github, RotateCw } from 'lucide-react';
import { profile, projects } from '../data';
import { skillTopics, type TopicId } from '../knowledge';

type Project = typeof projects[number];

type Selection = { onSelect: (id: TopicId) => void };

function ProjectCard({ project, onSelect }: Selection & { project: Project }) {
  const [flipped, setFlipped] = useState(false);
  const card = useRef<HTMLElement>(null);

  function flip() {
    setFlipped(current => !current);
    requestAnimationFrame(() => card.current?.querySelector<HTMLButtonElement>(
      '.project-face:not([inert]) button'
    )?.focus({ preventScroll: true }));
  }

  return (
    <article className="project" id={project.id} ref={card} data-reveal tabIndex={-1}
      aria-label={project.title} onKeyDown={event => {
        if (flipped && event.key === 'Escape') flip();
      }}>
      <div className="project-turn" data-flipped={flipped}>
        {[false, true].map(details => (
          <div key={details ? 'details' : 'summary'} className="project-face"
            inert={details !== flipped} aria-hidden={details !== flipped}>
            <small>{details ? 'Project details' : project.category}</small>
            <h3>{project.title}</h3>
            {details ? project.details.map(detail => <p key={detail}>{detail}</p>) : (
              <>
                <p>{project.summary}</p>
                <ul className="tags">
                  {project.stack.map(tag => (
                    <li key={tag}>
                      <a href="#skills-map" aria-label={tag + ' on the skills map'}
                        onClick={() => onSelect(skillTopics[tag])}>{tag}</a>
                    </li>
                  ))}
                </ul>
              </>
            )}
            <div className="project-links">
              <button className="link" type="button" onClick={flip}
                aria-label={(details ? 'Back to summary for ' : 'View details for ') + project.title}>
                {details ? 'Back' : 'View details'} <RotateCw />
              </button>
              <a className="link" href={project.demo} target="_blank" rel="noreferrer"
                aria-label={'Open ' + project.title + ' live'}>Live <ArrowUpRight /></a>
              <a className="link" target="_blank" rel="noreferrer" href={profile.github + '/' + project.repo}
                aria-label={'GitHub repository for ' + project.title}><Github /> GitHub</a>
            </div>
          </div>
        ))}
      </div>
    </article>
  );
}

export default function ProjectShowcase({ onSelect }: Selection) {
  return (
    <section id="projects" className="wrap block-section" aria-labelledby="projects-title">
      <div className="section-heading" data-reveal>
        <h2 id="projects-title"><small aria-hidden="true">02</small>Selected projects<span>.</span></h2>
        <a href={profile.github + '?tab=repositories'} target="_blank" rel="noreferrer" className="link">
          All repositories <ArrowUpRight />
        </a>
      </div>
      <div className="project-list">
        {projects.map(project => <ProjectCard key={project.id} project={project} onSelect={onSelect} />)}
      </div>
    </section>
  );
}
