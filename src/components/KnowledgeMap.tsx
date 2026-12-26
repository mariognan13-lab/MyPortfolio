import { useState } from 'react';
import { ArrowUpRight, ChevronDown, RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';

const nodes = [
  { label: 'Web apps', x: 50, y: 50, target: 'projects', link: 'Selected projects' },
  { label: 'Data', x: 22, y: 50, target: 'rice', link: 'Rice Yield Predictor' },
  { label: 'Python', x: 22, y: 18, target: 'python-2', link: 'Python Essentials 2' },
  { label: 'FastAPI', x: 50, y: 18, target: 'traffic', link: 'Traffic IQ' },
  { label: 'Next.js', x: 78, y: 50, target: 'crime', link: 'CrimeAlert Pulse' },
  { label: 'CSS', x: 78, y: 82, target: 'responsive', link: 'Responsive Web Design' },
  { label: 'Cloud', x: 50, y: 82, target: 'aws-architecture', link: 'Cloud Architecting' },
];
const edges = [[0, 1], [0, 3], [0, 4], [0, 6], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6]];

export default function KnowledgeMap() {
  const [selected, select] = useState(0);
  const [zoom, scale] = useState(1);
  const node = nodes[selected];

  return (
    <details className="skill-map">
      <summary>Explore the skills map <ChevronDown /></summary>
      <div className="map-tools">
        <a className="link" href={'#' + node.target} onClick={() => {
          const target = document.getElementById(node.target);
          if (target instanceof HTMLDetailsElement) target.open = true;
        }}>{node.link} <ArrowUpRight /></a>
        <button className="icon" aria-label="Zoom in" disabled={zoom >= 2} onClick={() => scale(zoom + .25)}><ZoomIn /></button>
        <button className="icon" aria-label="Zoom out" disabled={zoom <= 1} onClick={() => scale(zoom - .25)}><ZoomOut /></button>
        <button className="icon" aria-label="Reset map" onClick={() => { scale(1); select(0); }}><RotateCcw /></button>
      </div>
      <div className="map" onPointerDown={e => {
        if (e.pointerType === 'mouse' && e.target === e.currentTarget.firstChild) {
          e.currentTarget.setPointerCapture(e.pointerId);
        }
      }} onPointerMove={e => {
        if (e.pointerType === 'mouse' && e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.scrollBy(-e.movementX, -e.movementY);
      }}>
        <div style={{ width: zoom * 100 + '%', height: zoom * 100 + '%' }}>
          <svg width="100%" height="100%" aria-hidden="true">
            {edges.map(([a, b]) => (
              <line key={a + '-' + b} x1={nodes[a].x + '%'} x2={nodes[b].x + '%'}
                y1={nodes[a].y + '%'} y2={nodes[b].y + '%'}
                stroke={selected === a || selected === b ? 'var(--accent)' : 'var(--line)'} strokeWidth="2" />
            ))}
          </svg>
          {nodes.map((item, i) => (
            <button key={item.label} aria-pressed={selected === i}
              style={{ left: item.x + '%', top: item.y + '%' }} onClick={() => select(i)}>
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </details>
  );
}
