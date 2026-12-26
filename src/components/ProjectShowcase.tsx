import { useState } from 'react';
import { ArrowUpRight, ArrowRight, Github } from 'lucide-react';
import { profile, projects } from '../data';
import Dialog from './Dialog';

type Project = typeof projects[number];

function Source({ project }: { project: Project }) {
  return (
    <a className="link" target="_blank" rel="noreferrer" href={profile.github + '/' + project.repo}
      aria-label={'GitHub repository for ' + project.title}><Github /> GitHub</a>
  );
}

export default function ProjectShowcase() {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <section id="projects" className="wrap block-section">
      <div className="section-heading">
        <h2>Selected projects<span>.</span></h2>
        <a href={profile.github + '?tab=repositories'} target="_blank" rel="noreferrer" className="link">
          All repositories <ArrowUpRight />
        </a>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {projects.map(project => (
          <article className="project" id={project.id} key={project.id} tabIndex={-1}>
            <img width="960" height="540" alt="" src={'/projects/' + project.id + '.webp'} />
            <div className="project-body">
              <small>{project.category}</small>
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
              <ul className="tags">{project.stack.map(tag => <li key={tag}>{tag}</li>)}</ul>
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
        <Dialog title={selected.title} onClose={() => setSelected(null)}>
          <img className="detail-art" alt="" src={'/projects/' + selected.id + '.webp'} />
          {selected.details.map(detail => <p key={detail}>{detail}</p>)}
          <div className="actions">
            <Source project={selected} />
            {selected.demo && <a className="link" href={selected.demo} target="_blank" rel="noreferrer">
              Open Streamlit app <ArrowUpRight />
            </a>}
          </div>
        </Dialog>
      )}
    </section>
  );
}
