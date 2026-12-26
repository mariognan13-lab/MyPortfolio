import { useState } from 'react';
import { ArrowDownRight } from 'lucide-react';
import { credentials, projects, sections } from '../data';
import Dialog from './Dialog';

const entries = [
  ...projects.map(p => ({ ...p, group: 'Projects', keywords: p.stack.join(' ') })),
  ...credentials.map(c => ({ ...c, group: c.issuer, keywords: c.summary })),
  ...sections.map(([id, title]) => ({ id, title, group: 'Sections', keywords: '' })),
];

export default function CommandPalette({ onClose }: { onClose: () => void }) {
  const [term, setTerm] = useState('');
  const matches = entries.filter(item =>
    [item.title, item.group, item.keywords].join(' ').toLowerCase().includes(term.trim().toLowerCase())
  );

  return (
    <Dialog title="Search portfolio" onClose={onClose}>
      <input type="search" value={term} onChange={e => setTerm(e.target.value)}
        placeholder="Projects, technologies, certifications…" aria-label="Search portfolio"
        onKeyDown={e => {
          if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
            e.currentTarget.parentElement?.querySelector('a')?.click();
          }
        }} />
      <div className="results">
        {matches.map(item => (
          <a key={item.id} href={'#' + item.id} onClick={() => {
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
