import { useState } from 'react';
import { ArrowUpRight, ArrowLeft, ArrowRight, Github } from 'lucide-react';
import { profile, projects } from '../data';
import { skillTopics, type TopicId } from '../knowledge';
import Dialog from './Dialog';

type Project = typeof projects[number];

function Source({ project }: { project: Project }) {
  return (
    <a className="link" target="_blank" rel="noreferrer" href={profile.github + '/' + project.repo}
      aria-label={'GitHub repository for ' + project.title}><Github /> GitHub</a>
  );
}

export default function ProjectShowcase({ onSelect }: { onSelect: (id: TopicId) => void }) {
  const [selected, setSelected] = useState<Project | null>(null);
  function browse(step: number) {
    if (!selected) return;
    const index = (projects.indexOf(selected) + step + projects.length) % projects.length;
    setSelected(projects[index]);
  }

  return (
    <section id="projects" className="wrap block-section" aria-labelledby="projects-title">
      <div className="section-heading" data-reveal>
        <h2 id="projects-title"><small aria-hidden="true">02</small>Selected projects<span>.</span></h2>
        <a href={profile.github + '?tab=repositories'} target="_blank" rel="noreferrer" className="link">
          All repositories <ArrowUpRight />
        </a>
      </div>
      <div className="project-list">
        {projects.map(project => (
          <article className="project" id={project.id} key={project.id} data-reveal tabIndex={-1}>
            <div className="project-art">
              <img width="960" height="540" alt="" fetchPriority="low" src={import.meta.env.BASE_URL + 'projects/' + project.id + '.webp'} />
            </div>
            <div className="project-body">
              <small>{project.category}</small>
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
              <ul className="tags">
                {project.stack.map(tag => (
                  <li key={tag}>
                    <a href="#skills-map" aria-label={tag + ' on the skills map'}
                      onClick={() => onSelect(skillTopics[tag])}>{tag}</a>
                  </li>
                ))}
              </ul>
              <div className="project-links">
                <button className="link" aria-label={'View details for ' + project.title}
                  onClick={() => setSelected(project)}>View details <ArrowRight /></button>
                {project.demo && <a className="link" href={project.demo} target="_blank" rel="noreferrer"
                  aria-label={'Open ' + project.title + ' demo'}>Demo <ArrowUpRight /></a>}
                <Source project={project} />
              </div>
            </div>
          </article>
        ))}
      </div>
      {selected && (
        <Dialog title={selected.title} className="project-dialog" onClose={() => setSelected(null)}>
          <div className="project-content" key={selected.id} tabIndex={0} role="region"
            aria-label={selected.title + ' details'}>
            <img className="detail-art" alt="" src={import.meta.env.BASE_URL + 'projects/' + selected.id + '.webp'} />
            {selected.details.map(detail => <p key={detail}>{detail}</p>)}
            <div className="actions">
              <Source project={selected} />
              {selected.demo && <a className="link" href={selected.demo} target="_blank" rel="noreferrer">
                Open Streamlit app <ArrowUpRight />
              </a>}
            </div>
          </div>
          <div className="project-pager">
            <button className="link" onClick={() => browse(-1)}><ArrowLeft /> Previous</button>
            <small aria-live="polite">
              <span className="sr-only">{selected.title}, project </span>
              {projects.indexOf(selected) + 1} / {projects.length}
            </small>
            <button className="link" onClick={() => browse(1)}>Next <ArrowRight /></button>
          </div>
        </Dialog>
      )}
    </section>
  );
}
