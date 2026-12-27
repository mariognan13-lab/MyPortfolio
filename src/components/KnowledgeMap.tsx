import { useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react';
import { ArrowUpRight, Expand, Minus, Network, Plus, RotateCcw } from 'lucide-react';
import { profile } from '../data';
import {
  categories, connections, evidenceTitles, relatedTopics, topicIds, topics, type TopicId,
} from '../knowledge';
import Dialog from './Dialog';
import './KnowledgeMap.css';

export interface TopicSelection {
  selected: TopicId;
  onSelect: (id: TopicId) => void;
}

function MapView({ selected, onSelect, onExpand, onNavigate }: TopicSelection & {
  onExpand?: () => void;
  onNavigate?: () => void;
}) {
  const [zoom, setZoom] = useState(1);
  const [compact, setCompact] = useState(false);
  const [preview, setPreview] = useState<TopicId | null>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number; left: number; top: number } | null>(null);
  const topic = topics[selected];
  const active = preview ?? selected;
  const neighbors = relatedTopics(active);
  const coordinate = compact ? 'compact' : 'position';
  const [x, y] = topic[coordinate];
  const TopicHeading = onExpand ? 'h4' : 'h3';
  const RelatedHeading = onExpand ? 'h5' : 'h4';

  useLayoutEffect(() => {
    const view = viewport.current!;
    const observer = new ResizeObserver(() => setCompact(view.clientWidth < 630));
    observer.observe(view);
    return () => observer.disconnect();
  }, []);

  // The browser clamps scrolling at the edges. Keep the selected topic in
  // view after zooming or following a connection outside the visible area.
  useLayoutEffect(() => {
    const view = viewport.current!;
    view.scrollLeft = view.scrollWidth * x / 100 - view.clientWidth / 2;
    view.scrollTop = view.scrollHeight * y / 100 - view.clientHeight / 2;
    setPreview(null);
  }, [x, y, zoom]);

  function moveFocus(event: KeyboardEvent<HTMLButtonElement>, id: TopicId) {
    const horizontal = event.key === 'ArrowLeft' || event.key === 'ArrowRight';
    if (!horizontal && event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
    event.preventDefault();
    const axis = horizontal ? 0 : 1;
    const direction = event.key === 'ArrowRight' || event.key === 'ArrowDown' ? 1 : -1;
    const origin = topics[id][coordinate];
    let closest: TopicId = id;
    let distance = Infinity;
    for (const candidate of topicIds) {
      const point = topics[candidate][coordinate];
      const forward = (point[axis] - origin[axis]) * direction;
      const sideways = Math.abs(point[1 - axis] - origin[1 - axis]);
      if (forward > 0 && forward + 2 * sideways < distance) {
        closest = candidate;
        distance = forward + 2 * sideways;
      }
    }
    onSelect(closest);
    viewport.current?.querySelector<HTMLButtonElement>('[data-topic="' + closest + '"]')?.focus();
  }

  return (
    <>
      <div className="map-tools">
        {onExpand && <h3><Network aria-hidden="true" /> Skills map</h3>}
        <div className="map-controls">
          <button className="icon" aria-label="Zoom out" title="Zoom out" disabled={zoom === 1}
            onClick={() => setZoom(zoom - .25)}><Minus /></button>
          <output aria-label="Zoom level">{zoom * 100}%</output>
          <button className="icon" aria-label="Zoom in" title="Zoom in" disabled={zoom === 2.5}
            onClick={() => setZoom(zoom + .25)}><Plus /></button>
          <button className="icon" aria-label="Reset map" title="Reset map"
            onClick={() => { setZoom(1); setPreview(null); onSelect('cs'); }}><RotateCcw /></button>
          {onExpand && <button className="icon" aria-label="Expand map" title="Expand map"
            onClick={onExpand}><Expand /></button>}
        </div>
      </div>

      <div className="map-layout">
        <div className="map" ref={viewport} role="group" aria-label="Computer science topics"
          data-zoomed={zoom > 1}
          onPointerDown={e => {
            if (e.pointerType !== 'mouse' || e.button !== 0 || zoom === 1) return;
            const { scrollLeft, scrollTop } = e.currentTarget;
            drag.current = { x: e.clientX, y: e.clientY, left: scrollLeft, top: scrollTop };
          }}
          onPointerMove={e => {
            const start = drag.current;
            if (!start || !(e.buttons & 1)) return;
            const dx = e.clientX - start.x;
            const dy = e.clientY - start.y;
            if (Math.hypot(dx, dy) < 4 && !e.currentTarget.hasPointerCapture(e.pointerId)) return;
            e.currentTarget.setPointerCapture(e.pointerId);
            e.currentTarget.scrollTo(start.left - dx, start.top - dy);
          }}
          onPointerUp={() => { drag.current = null; }}
          onPointerCancel={() => { drag.current = null; }}
          onPointerLeave={e => {
            if (!e.currentTarget.hasPointerCapture(e.pointerId)) drag.current = null;
            setPreview(null);
          }}>
          <div className="map-plane" style={{ width: zoom * 100 + '%', height: zoom * 100 + '%' }}>
            <svg width="100%" height="100%" aria-hidden="true">
              {connections.map(([from, to]) => {
                const [x1, y1] = topics[from][coordinate];
                const [x2, y2] = topics[to][coordinate];
                return <line key={from + to} className={from === active || to === active ? 'lit' : undefined}
                  x1={x1 + '%'} y1={y1 + '%'} x2={x2 + '%'} y2={y2 + '%'} />;
              })}
            </svg>
            {topicIds.map(id => {
              const node = topics[id];
              const [left, top] = node[coordinate];
              return (
                <button key={id} className="map-node" data-topic={id} data-category={node.category}
                  data-neighbor={neighbors.includes(id)} data-preview={id === preview}
                  aria-pressed={selected === id} style={{ left: left + '%', top: top + '%' }}
                  onClick={() => onSelect(id)} onKeyDown={e => moveFocus(e, id)}
                  onPointerEnter={e => { if (e.pointerType === 'mouse') setPreview(id); }}
                  onPointerLeave={() => setPreview(null)}
                  onFocus={e => { if (e.currentTarget.matches(':focus-visible')) setPreview(id); }}
                  onBlur={() => setPreview(null)}>
                  <span className="node-orbit" aria-hidden="true" />
                  <span className="node-label">{node.label}</span>
                </button>
              );
            })}
          </div>
        </div>
        <div className="topic-info" data-category={topic.category}>
          <div aria-live="polite" aria-atomic="true">
            <small>{categories[topic.category]}</small>
            <TopicHeading className="topic-title">{topic.label}</TopicHeading>
            <p>{topic.description}</p>
          </div>
          <div className="related">
            <RelatedHeading className="related-title">Connected topics</RelatedHeading>
            <div>
              {relatedTopics(selected).map(id => (
                <button key={id} data-category={topics[id].category} onClick={() => onSelect(id)}>
                  {topics[id].label}
                </button>
              ))}
            </div>
          </div>
          <div className="evidence">
            {topic.evidence.map(id => id === 'source' ? (
              <a key={id} className="link" href={profile.github + '/MyPortfolio'} target="_blank"
                rel="noreferrer">{evidenceTitles[id]} <ArrowUpRight /></a>
            ) : (
              <a key={id} className="link" href={'#' + id} onClick={() => {
                onNavigate?.();
                const target = document.getElementById(id);
                if (target instanceof HTMLDetailsElement) target.open = true;
              }}>{evidenceTitles[id]} <ArrowUpRight /></a>
            ))}
          </div>
        </div>
      </div>
      <p className="map-help">Select a topic to explore its connections. Zoom in and drag to pan, or use the arrow keys to move between topics.</p>
    </>
  );
}

export default function KnowledgeMap(props: TopicSelection) {
  const [expanded, setExpanded] = useState(false);
  return (
    <div className="skill-map" id="skills-map" tabIndex={-1}>
      <MapView {...props} onExpand={() => setExpanded(true)} />
      {expanded && (
        <Dialog title="Skills map" className="map-dialog" onClose={() => setExpanded(false)}>
          <MapView {...props} onNavigate={() => setExpanded(false)} />
        </Dialog>
      )}
    </div>
  );
}
