import { useId, useMemo } from 'react'
import type { ArchEdge, ArchGroup, ArchNode, Project } from '../data/portfolio'

interface ArchitectureDiagramProps {
  diagram: Project['diagram']
  compact?: boolean
}

const GROUP_STYLES: Record<
  NonNullable<ArchGroup['tone']>,
  { fill: string; stroke: string; text: string; dash?: string }
> = {
  vpc: {
    fill: 'rgba(15, 23, 42, 0.35)',
    stroke: 'rgba(148, 163, 184, 0.34)',
    text: '#CBD5E1',
    dash: '5 4',
  },
  public: {
    fill: 'rgba(16, 185, 129, 0.045)',
    stroke: 'rgba(52, 211, 153, 0.28)',
    text: '#6EE7B7',
  },
  private: {
    fill: 'rgba(56, 189, 248, 0.045)',
    stroke: 'rgba(56, 189, 248, 0.28)',
    text: '#7DD3FC',
  },
}

const TIER_STYLES: Record<
  ArchNode['tier'],
  { fill: string; stroke: string; dot: string; label: string }
> = {
  external: {
    fill: '#141923',
    stroke: 'rgba(148,163,184,0.32)',
    dot: '#94A3B8',
    label: '#E6EDF3',
  },
  edge: {
    fill: '#0E1F1B',
    stroke: 'rgba(52,211,153,0.42)',
    dot: '#34D399',
    label: '#ECFDF5',
  },
  compute: {
    fill: '#111926',
    stroke: 'rgba(56,189,248,0.32)',
    dot: '#38BDF8',
    label: '#E6EDF3',
  },
  data: {
    fill: '#17151F',
    stroke: 'rgba(148,163,184,0.28)',
    dot: '#A1A1AA',
    label: '#E6EDF3',
  },
  ops: {
    fill: '#1C1710',
    stroke: 'rgba(217,155,38,0.38)',
    dot: '#D99B26',
    label: '#FEF3C7',
  },
}

function getAnchor(node: ArchNode, side: NonNullable<ArchEdge['fromSide']>) {
  const w = node.w ?? 110
  const h = node.h ?? 46
  switch (side) {
    case 'top':
      return { x: node.x + w / 2, y: node.y }
    case 'bottom':
      return { x: node.x + w / 2, y: node.y + h }
    case 'left':
      return { x: node.x, y: node.y + h / 2 }
    case 'right':
      return { x: node.x + w, y: node.y + h / 2 }
  }
}

function getEdgePath(from: ArchNode, to: ArchNode, edge: ArchEdge) {
  const fw = from.w ?? 110
  const fh = from.h ?? 46
  const tw = to.w ?? 110
  const th = to.h ?? 46

  const fx = from.x + fw / 2
  const fy = from.y + fh / 2
  const tx = to.x + tw / 2
  const ty = to.y + th / 2

  const dx = tx - fx
  const dy = ty - fy

  let startSide: NonNullable<ArchEdge['fromSide']>
  let endSide: NonNullable<ArchEdge['toSide']>

  if (Math.abs(dx) >= Math.abs(dy)) {
    startSide = dx > 0 ? 'right' : 'left'
    endSide = dx > 0 ? 'left' : 'right'
  } else {
    startSide = dy > 0 ? 'bottom' : 'top'
    endSide = dy > 0 ? 'top' : 'bottom'
  }

  const fromSide = edge.fromSide ?? startSide
  const toSide = edge.toSide ?? endSide

  const start = getAnchor(from, fromSide)
  const end = getAnchor(to, toSide)
  const midX = (start.x + end.x) / 2
  const midY = (start.y + end.y) / 2

  const startHorizontal = fromSide === 'left' || fromSide === 'right'
  const endHorizontal = toSide === 'left' || toSide === 'right'

  let d: string
  if (startHorizontal && endHorizontal) {
    d = `M ${start.x} ${start.y} C ${midX} ${start.y}, ${midX} ${end.y}, ${end.x} ${end.y}`
  } else if (!startHorizontal && !endHorizontal) {
    d = `M ${start.x} ${start.y} C ${start.x} ${midY}, ${end.x} ${midY}, ${end.x} ${end.y}`
  } else if (startHorizontal) {
    d = `M ${start.x} ${start.y} C ${end.x} ${start.y}, ${end.x} ${start.y}, ${end.x} ${end.y}`
  } else {
    d = `M ${start.x} ${start.y} C ${start.x} ${end.y}, ${start.x} ${end.y}, ${end.x} ${end.y}`
  }

  return {
    d: edge.path ?? d,
    labelX: edge.labelX ?? midX,
    labelY: edge.labelY ?? midY,
  }
}

export function ArchitectureDiagram({ diagram, compact = false }: ArchitectureDiagramProps) {
  const uid = useId().replace(/:/g, '')
  const dotsId = `arch-dots-${uid}`
  const arrowMutedId = `arrow-muted-${uid}`
  const arrowEmeraldId = `arrow-emerald-${uid}`

  const nodeMap = useMemo(() => {
    const map = new Map<string, ArchNode>()
    for (const node of diagram.nodes) {
      map.set(node.id, node)
    }
    return map
  }, [diagram.nodes])

  return (
    <div className="min-w-0 max-w-full overflow-hidden rounded-xl border border-white/10 bg-[#0B0E14]/90">
      <div className={compact ? 'p-3' : 'p-4 sm:p-5'}>
        <svg
          viewBox={diagram.viewBox}
          className="h-auto w-full select-none"
          role="img"
          aria-label={diagram.caption}
        >
          <defs>
            <pattern id={dotsId} width="16" height="16" patternUnits="userSpaceOnUse">
              <circle cx="1.5" cy="1.5" r="0.8" fill="rgba(148,163,184,0.12)" />
            </pattern>
            <marker
              id={arrowMutedId}
              viewBox="0 0 8 8"
              refX="6.5"
              refY="4"
              markerWidth="5"
              markerHeight="5"
              orient="auto-start-reverse"
            >
              <path d="M 1 1 L 7 4 L 1 7 z" fill="rgba(148,163,184,0.55)" />
            </marker>
            <marker
              id={arrowEmeraldId}
              viewBox="0 0 8 8"
              refX="6.5"
              refY="4"
              markerWidth="5"
              markerHeight="5"
              orient="auto-start-reverse"
            >
              <path d="M 1 1 L 7 4 L 1 7 z" fill="rgba(52,211,153,0.85)" />
            </marker>
          </defs>

          <rect width="100%" height="100%" fill={`url(#${dotsId})`} rx="8" />

          {/* Optional subnet / VPC groups */}
          {diagram.groups?.map((group) => {
            const gStyle = GROUP_STYLES[group.tone ?? 'vpc']
            return (
              <g key={group.id}>
                <rect
                  x={group.x}
                  y={group.y}
                  width={group.w}
                  height={group.h}
                  rx={10}
                  fill={gStyle.fill}
                  stroke={gStyle.stroke}
                  strokeWidth={1}
                  strokeDasharray={gStyle.dash}
                />
                <text
                  x={group.x + 10}
                  y={group.y + 11}
                  dominantBaseline="central"
                  fill={gStyle.text}
                  fontSize="7.4"
                  fontWeight="600"
                  letterSpacing="0.08em"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {group.label}
                </text>
              </g>
            )
          })}

          {/* Edges */}
          {diagram.edges.map((edge, idx) => {
            const from = nodeMap.get(edge.from)
            const to = nodeMap.get(edge.to)
            if (!from || !to) return null
            const { d, labelX, labelY } = getEdgePath(from, to, edge)
            const isFlow = Boolean(edge.animated)
            return (
              <g key={`${edge.from}-${edge.to}-${idx}`}>
                <path
                  d={d}
                  fill="none"
                  stroke={isFlow ? 'rgba(16,185,129,0.22)' : 'rgba(148,163,184,0.28)'}
                  strokeWidth={isFlow ? 2 : 1.25}
                  strokeDasharray={edge.dashed ? '4 4' : undefined}
                  markerEnd={isFlow ? `url(#${arrowEmeraldId})` : `url(#${arrowMutedId})`}
                />
                {isFlow && (
                  <path
                    d={d}
                    fill="none"
                    stroke="#34D399"
                    strokeWidth={1.6}
                    strokeOpacity={0.85}
                    className="edge-flow"
                  />
                )}
                {edge.label && (
                  <g transform={`translate(${labelX}, ${labelY})`}>
                    <rect
                      x={-edge.label.length * 2.8 - 5}
                      y={-7}
                      width={edge.label.length * 5.6 + 10}
                      height={14}
                      rx={4}
                      fill="#0B0E14"
                      stroke="rgba(148,163,184,0.22)"
                      strokeWidth={0.75}
                    />
                    <text
                      textAnchor="middle"
                      dominantBaseline="central"
                      fill="#94A3B8"
                      fontSize="7.8"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {edge.label}
                    </text>
                  </g>
                )}
              </g>
            )
          })}

          {/* Nodes */}
          {diagram.nodes.map((node) => {
            const w = node.w ?? 110
            const h = node.h ?? 46
            const style = TIER_STYLES[node.tier]
            return (
              <g key={node.id} transform={`translate(${node.x}, ${node.y})`}>
                <rect
                  width={w}
                  height={h}
                  rx={8}
                  fill={style.fill}
                  stroke={style.stroke}
                  strokeWidth={1.1}
                />
                <circle cx={11} cy={14} r={2.8} fill={style.dot} />
                <text
                  x={19}
                  y={14}
                  dominantBaseline="central"
                  fill={style.label}
                  fontSize="10"
                  fontWeight="600"
                  fontFamily="Space Grotesk, sans-serif"
                >
                  {node.label}
                </text>
                <text
                  x={11}
                  y={node.sublabel2 ? 32 : h - 14}
                  dominantBaseline="central"
                  fill="#94A3B8"
                  fontSize="7.6"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {node.sublabel}
                </text>
                {node.sublabel2 && (
                  <text
                    x={11}
                    y={44}
                    dominantBaseline="central"
                    fill="#94A3B8"
                    fontSize="7.6"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {node.sublabel2}
                  </text>
                )}
              </g>
            )
          })}
        </svg>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/8 bg-[#0E131B] px-4 py-2.5">
        <span className="font-mono text-[11px] text-slate-400">{diagram.caption}</span>
        <div className="flex items-center gap-3 font-mono text-[10px] text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            edge
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
            compute
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
            ops/ci
          </span>
        </div>
      </div>
    </div>
  )
}
