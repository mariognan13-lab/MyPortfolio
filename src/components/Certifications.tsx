import { useRef, useState } from 'react';
import { ArrowUpRight, Award, BrainCircuit, Braces, ChevronDown, Cloud, PanelsTopLeft, type LucideIcon } from 'lucide-react';
import { credentials } from '../data';

const topicIcons: Record<string, LucideIcon> = {
  'Cloud & Linux': Cloud,
  'Python': Braces,
  'Web development': PanelsTopLeft,
  'Machine learning': BrainCircuit,
};
const filters = ['All', ...new Set(credentials.map(item => item.topic))];

export default function Certifications() {
  const [filter, setFilter] = useState('All');
  const list = useRef<HTMLDivElement>(null);
  const matches = (topic: string) => filter === 'All' || topic === filter;

  function choose(next: string) {
    if (next === filter) return;
    // Close filtered-out items so opening one from search or the map
    // always fires its toggle event, even on a repeat visit.
    list.current?.querySelectorAll<HTMLDetailsElement>('details[open]').forEach(item => {
      if (next !== 'All' && item.dataset.topicName !== next) item.open = false;
    });
    setFilter(next);
  }

  return (
    <section id="research" className="wrap block-section" aria-labelledby="credentials-title">
      <h2 id="credentials-title" data-reveal><small aria-hidden="true">05</small>Certifications<span>.</span></h2>
      <div className="filters" role="group" aria-label="Filter certifications by topic">
        {filters.map(name => (
          <button key={name} aria-pressed={filter === name} onClick={() => choose(name)}>
            {name}
          </button>
        ))}
      </div>
      <span className="sr-only" role="status">
        {credentials.filter(item => matches(item.topic)).length} of {credentials.length} certifications shown
      </span>
      <div ref={list} className="credentials grid md:grid-cols-2" data-reveal>
        {credentials.map(item => {
          const Icon = topicIcons[item.topic] ?? Award;
          return (
            <details id={item.id} key={item.id} tabIndex={-1} data-topic-name={item.topic}
              hidden={!matches(item.topic)} onToggle={e => {
                const target = e.currentTarget;
                if (!target.open || !target.hidden) return;
                setFilter('All');
                requestAnimationFrame(() => {
                  target.focus({ preventScroll: true });
                  target.scrollIntoView();
                });
              }}>
              <summary>
                <Icon aria-hidden="true" />
                <span>{item.title}<small>{item.issuer}</small></span>
                <ChevronDown aria-hidden="true" />
              </summary>
              <p>{item.summary}</p>
              {item.url && <a href={item.url} className="link" target="_blank" rel="noreferrer"
                aria-label={'Verify credential for ' + item.title}>Verify credential <ArrowUpRight /></a>}
            </details>
          );
        })}
      </div>
    </section>
  );
}
