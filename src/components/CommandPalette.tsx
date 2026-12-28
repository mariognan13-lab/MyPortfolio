import { useState } from 'react';
import { ArrowDownRight } from 'lucide-react';
import { credentials, projects, sections } from '../data';
import { skillTopics, topicIds, topics, type TopicId } from '../knowledge';
import Dialog from './Dialog';

const entries: { id: string; title: string; group: string; keywords: string; topic?: TopicId }[] = [
  ...projects.map(p => ({ ...p, group: 'Projects', keywords: p.stack.join(' ') })),
  ...credentials.map(c => ({ id: c.id, title: c.title, group: c.issuer, keywords: c.topic + ' ' + c.summary })),
  ...sections.map(([id, title]) => ({ id, title, group: 'Sections', keywords: '' })),
  ...topicIds.map(topic => ({
    id: 'skills-map', title: topics[topic].label, group: 'Skills map', topic,
    keywords: Object.keys(skillTopics).filter(key => skillTopics[key] === topic).join(' '),
  })),
];

export default function CommandPalette({ onClose, onSelect }: {
  onClose: () => void;
  onSelect: (id: TopicId) => void;
}) {
  const [term, setTerm] = useState('');
  const query = term.trim().toLowerCase();
  const matches = entries.filter(item =>
    [item.title, item.group, item.keywords].join(' ').toLowerCase().includes(query)
  ).sort((a, b) => Number(b.title.toLowerCase() === query) - Number(a.title.toLowerCase() === query));

  return (
    <Dialog title="Search portfolio" onClose={onClose}>
      <input type="search" value={term} onChange={e => setTerm(e.target.value)}
        placeholder="Projects, skills, certifications…" aria-label="Search portfolio"
        onKeyDown={e => {
          if (e.nativeEvent.isComposing) return;
          const first = e.currentTarget.parentElement?.querySelector('a');
          if (e.key === 'Enter') {
            e.preventDefault();
            first?.click();
          }
          if (e.key === 'ArrowDown' && first) {
            e.preventDefault();
            first.focus();
          }
        }} />
      <div className="results" onKeyDown={e => {
        if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
        e.preventDefault();
        const row = e.target as HTMLElement;
        const next = e.key === 'ArrowDown' ? row.nextElementSibling
          : row.previousElementSibling ?? e.currentTarget.previousElementSibling;
        if (next instanceof HTMLElement) next.focus();
      }}>
        {matches.map(item => (
          <a key={item.topic ?? item.id} href={'#' + item.id} onClick={() => {
            if (item.topic) onSelect(item.topic);
            onClose();
            requestAnimationFrame(() => {
              const el = document.getElementById(item.id);
              if (el instanceof HTMLDetailsElement) el.open = true;
              el?.focus({ preventScroll: true });
              el?.scrollIntoView();
            });
          }}>
            <span>{item.title}<small>{item.group}</small></span><ArrowDownRight />
          </a>
        ))}
        {!matches.length && <p role="status">No matches. Try a project name or technology.</p>}
      </div>
    </Dialog>
  );
}
