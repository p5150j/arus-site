'use client';

import { useEffect, useRef, useState, type MouseEvent } from 'react';
import {
  ReactFlow,
  Handle,
  Position,
  MarkerType,
  type Node,
  type Edge,
  type NodeProps,
} from '@xyflow/react';
import '@xyflow/react/dist/base.css';

/* The career as a pipeline: every full-time role, oldest to newest, wired like
   a data flow. Exits branch off as black terminals; the current role is the
   one inverted node. Clicking a node jumps to that job in Experience below. */

type Kind = 'role' | 'now' | 'exit' | 'side';
type Data = { range?: string; title: string; org?: string; kind: Kind; anchor?: string };

const ROLES: (Data & { id: string; exit?: string })[] = [
  { id: 'earlier', range: 'Before 2015', title: 'Engineer → Product Owner', org: 'Mozilla · Levels Beyond · more', kind: 'role', anchor: 'exp-earlier', exit: '2× EXIT · biemedia, Pegcog' },
  { id: 'ct', range: '2015 – 2016', title: 'Sr Engineer → Dir. R&D', org: 'CommercialTribe', kind: 'role', anchor: 'exp-commercialtribe' },
  { id: 'tt', range: '2016 – 2018', title: 'CTO', org: 'TurboTenant', kind: 'role', anchor: 'exp-turbotenant' },
  { id: 'radar', range: '2018 – 2020', title: 'Sr Eng → Director → VP', org: 'Radar Relay', kind: 'role', anchor: 'exp-radar', exit: 'EXIT · acquired' },
  { id: 'tilt', range: '2020 – 2021', title: 'CTO', org: 'TiLT', kind: 'role', anchor: 'exp-tilt' },
  { id: 'choi', range: '2021 – 2022', title: 'VP of Engineering', org: 'Choi Holdings', kind: 'role', anchor: 'exp-choi' },
  { id: 'spex', range: '2022 – 2025', title: 'ML Engineer & Product Owner', org: 'SpexAI GmbH', kind: 'role', anchor: 'exp-spexai', exit: 'EXIT · acquired' },
  { id: 'liberty', range: '2022 – 2025', title: 'Technical Product Manager', org: 'Project Liberty', kind: 'role', anchor: 'exp-liberty' },
  { id: 'mycoi', range: '2025 – 2026', title: 'AI Platform Architect', org: 'myCOI / Illumend', kind: 'role', anchor: 'exp-mycoi' },
  { id: 'engage', range: 'Nov 2026 → now', title: 'Chief Technology Officer', org: 'Engage Mobilize / TRACE', kind: 'now', anchor: 'exp-engage' },
];
const SIDE: (Data & { id: string })[] = [
  { id: 'techstars', range: '2023 → ongoing', title: 'All-Star Mentor', org: 'Techstars · in parallel', kind: 'side', anchor: 'exp-techstars' },
  { id: 'arus', range: '2010 → ongoing', title: 'Founder & Advisor', org: 'arus.io · in parallel', kind: 'side', anchor: 'exp-arus' },
];

const NODE_W = 220;
const NODE_H = 92;
const EXIT_H = 30;

const SIDES = [Position.Top, Position.Right, Position.Bottom, Position.Left];

function StepNode({ data }: NodeProps<Node<Data>>) {
  const { kind, range, title, org, anchor } = data;
  const base = 'block w-full h-full border-2 border-ink transition-colors';
  const look =
    kind === 'now'
      ? 'bg-ink text-yellow hover:bg-yellow hover:text-ink'
      : kind === 'exit'
        ? 'bg-ink text-yellow'
        : kind === 'side'
          ? 'bg-yellow text-ink border-dashed hover:bg-ink hover:text-yellow'
          : 'bg-yellow text-ink hover:bg-ink hover:text-yellow';

  const body =
    kind === 'exit' ? (
      <span className="label flex h-full items-center justify-center px-2 whitespace-nowrap">{title}</span>
    ) : (
      <span className="flex h-full flex-col justify-between px-3 py-2 text-left">
        <span className="label flex items-center justify-between">
          {range}
          {kind === 'now' && <span className="inline-block h-2 w-2 bg-yellow career-now" aria-hidden />}
        </span>
        <span className="font-bold text-[15px] leading-[1.1] tracking-[-0.01em]">{title}</span>
        <span className="font-mono text-[11px] leading-tight opacity-80">{org}</span>
      </span>
    );

  return (
    <>
      {SIDES.map((p) => (
        <Handle key={`t-${p}`} id={`t-${p}`} type="target" position={p} className="career-handle" />
      ))}
      {SIDES.map((p) => (
        <Handle key={`s-${p}`} id={`s-${p}`} type="source" position={p} className="career-handle" />
      ))}
      {anchor ? (
        <a href={`#${anchor}`} className={`${base} ${look}`} data-career-link>
          {body}
        </a>
      ) : (
        <span className={`${base} ${look}`}>{body}</span>
      )}
    </>
  );
}

const nodeTypes = { step: StepNode };

function edge(source: string, target: string, from: Position, to: Position, flow = true): Edge {
  return {
    id: `${source}-${target}`,
    source,
    target,
    sourceHandle: `s-${from}`,
    targetHandle: `t-${to}`,
    type: 'step',
    animated: flow,
    style: { stroke: 'var(--ink)', strokeWidth: 2 },
    markerEnd: flow ? { type: MarkerType.ArrowClosed, color: '#111111', width: 14, height: 14 } : undefined,
  };
}

/** Desktop: a 4-column snake (left→right, then back right→left, then left→right). Phone: one column. */
function layout(cols: 1 | 4) {
  const nodes: Node<Data>[] = [];
  const edges: Edge[] = [];
  const gapX = 40;
  const rowH = NODE_H + (cols === 1 ? 36 : 78);
  const top = cols === 1 ? 0 : EXIT_H + 30; // room for the exit above the first node
  const pos = (i: number) => {
    const row = Math.floor(i / cols);
    const c = i % cols;
    const col = row % 2 === 1 ? cols - 1 - c : c;
    return { x: col * (NODE_W + gapX), y: top + row * rowH, row };
  };

  ROLES.forEach((r, i) => {
    const { x, y, row } = pos(i);
    nodes.push({ id: r.id, type: 'step', position: { x, y }, data: r, width: NODE_W, height: NODE_H });

    if (i > 0) {
      const prev = pos(i - 1);
      const ltr = row % 2 === 0;
      if (prev.row !== row) edges.push(edge(ROLES[i - 1].id, r.id, Position.Bottom, Position.Top));
      else edges.push(edge(ROLES[i - 1].id, r.id, ltr ? Position.Right : Position.Left, ltr ? Position.Left : Position.Right));
    }

    if (r.exit) {
      const id = `${r.id}-exit`;
      const w = 260;
      // First-row exits sit above their node; the rest drop below it into the row gap.
      const ex = cols === 1 ? { x: NODE_W + 20, y: y + (NODE_H - EXIT_H) / 2 } : { x: x + (NODE_W - w) / 2, y: row === 0 ? y - EXIT_H - 30 : y + NODE_H + 24 };
      nodes.push({ id, type: 'step', position: ex, data: { title: r.exit, kind: 'exit' }, width: cols === 1 ? 84 : w, height: EXIT_H });
      edges.push(
        cols === 1
          ? edge(r.id, id, Position.Right, Position.Left)
          : row === 0
            ? edge(r.id, id, Position.Top, Position.Bottom)
            : edge(r.id, id, Position.Bottom, Position.Top),
      );
    }
  });

  SIDE.forEach((s, j) => {
    const { x, y } = pos(ROLES.length + j);
    nodes.push({ id: s.id, type: 'step', position: { x, y }, data: s, width: NODE_W, height: NODE_H });
  });

  // Exit labels are too long for a phone column; shorten them there.
  if (cols === 1) nodes.forEach((n) => n.data.kind === 'exit' && (n.data = { ...n.data, title: n.data.title.split(' · ')[0] }));

  const maxY = Math.max(...nodes.map((n) => n.position.y + (n.height ?? 0)));
  return { nodes, edges, height: maxY + 8 };
}

export default function CareerFlow() {
  const wrap = useRef<HTMLDivElement>(null);
  const [cols, setCols] = useState<1 | 4 | null>(null);
  const dragged = useRef(false);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setCols(e.contentRect.width < 900 ? 1 : 4));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const { nodes, edges, height } = layout(cols ?? 4);
  const desktop = cols === 4;
  const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // A drag ends in a click on the same node; swallow it so dragging doesn't jump the page.
  const onClick = (e: MouseEvent) => {
    if (dragged.current && (e.target as Element).closest('[data-career-link]')) e.preventDefault();
    dragged.current = false;
  };

  return (
    <div ref={wrap} className="career-flow w-full" style={{ height: cols ? height : 540 }} onClickCapture={onClick}>
      {cols && (
        <ReactFlow
          key={cols}
          nodes={nodes}
          edges={reduce ? edges.map((e) => ({ ...e, animated: false })) : edges}
          nodeTypes={nodeTypes}
          fitView
          fitViewOptions={{ padding: 0.02, maxZoom: 1 }}
          nodesDraggable={desktop}
          onNodeDragStart={() => (dragged.current = true)}
          nodesConnectable={false}
          elementsSelectable={false}
          panOnDrag={false}
          panOnScroll={false}
          zoomOnScroll={false}
          zoomOnPinch={false}
          zoomOnDoubleClick={false}
          preventScrolling={false}
          proOptions={{ hideAttribution: true }}
        />
      )}
    </div>
  );
}
