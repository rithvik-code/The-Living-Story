import { useEffect, useRef, useState } from 'react'
import {
  GENESIS_BONDS,
  GENESIS_FAMILY_LAYOUT,
  GENESIS_FAMILY_ROWS,
  GENESIS_PEOPLE,
  GENESIS_SIBLING_GROUPS,
} from '../../data/genesisIndex'
import { openReading } from '../../lib/genesis/genesisStore'

const W = 1440
const H = 1290
const NODE_W = 108
const NODE_H = 48
const ROW_STEP = 118
const ROW_BASE = 20

const PEOPLE = Object.fromEntries(GENESIS_PEOPLE.map((person) => [person.id, person]))
const rowOf = (id: string) => {
  const point = GENESIS_FAMILY_LAYOUT[id]
  if (!point) return -1
  return Math.round((point.y - ROW_BASE) / ROW_STEP)
}

const isInLayout = (id: string) => Boolean(GENESIS_FAMILY_LAYOUT[id])

interface Props {
  selectedId: string
  onSelect: (id: string) => void
}

/**
 * One family tree for the whole book, drawn from one bond list. Marriage,
 * descent, siblinghood, compressed genealogies and one traditional bond are
 * drawn differently and named in the legend.
 */
export function GenesisFamilyTree({ selectedId, onSelect }: Props) {
  const [zoom, setZoom] = useState(0.62)
  const [pan, setPan] = useState({ x: 0, y: 0 })
  const [hiddenRows, setHiddenRows] = useState<Set<number>>(new Set())
  const [showBonds, setShowBonds] = useState(true)
  const drag = useRef<{ x: number; y: number; px: number; py: number } | null>(null)
  const wheelRef = useRef<HTMLDivElement>(null)
  const viewportRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const node = wheelRef.current
    if (!node) return
    const onWheel = (event: WheelEvent) => {
      if (!event.ctrlKey && !event.metaKey) return
      event.preventDefault()
      setZoom((value) => Math.min(1.5, Math.max(0.35, value - event.deltaY * 0.0014)))
    }
    node.addEventListener('wheel', onWheel, { passive: false })
    return () => node.removeEventListener('wheel', onWheel)
  }, [])

  const nodeAt = (id: string) => {
    const point = GENESIS_FAMILY_LAYOUT[id]
    return point ? { x: point.x, y: point.y, cx: point.x + NODE_W / 2, cy: point.y + NODE_H / 2 } : null
  }

  const visible = (id: string) => isInLayout(id) && !hiddenRows.has(rowOf(id))

  const toggleRow = (row: number) => {
    setHiddenRows((current) => {
      const next = new Set(current)
      if (next.has(row)) next.delete(row)
      else next.add(row)
      return next
    })
  }

  const edgePath = (fromId: string, toId: string) => {
    const a = nodeAt(fromId)
    const b = nodeAt(toId)
    if (!a || !b) return ''
    const midY = a.y + NODE_H + (b.y - a.y - NODE_H) / 2
    return `M ${a.cx} ${a.y + NODE_H} C ${a.cx} ${midY}, ${b.cx} ${midY}, ${b.cx} ${b.y}`
  }

  const spousePath = (fromId: string, toId: string) => {
    const a = nodeAt(fromId)
    const b = nodeAt(toId)
    if (!a || !b) return ''
    if (Math.abs(a.cy - b.cy) < 6) return `M ${a.cx + NODE_W / 2 - 8} ${a.cy} L ${b.cx - NODE_W / 2 + 8} ${b.cy}`
    const midX = (a.cx + b.cx) / 2
    return `M ${a.cx} ${a.y + NODE_H} C ${midX} ${a.y + NODE_H + 34}, ${midX} ${b.y - 34}, ${b.cx} ${b.y}`
  }

  const zoomBy = (delta: number) =>
    setZoom((value) => Math.min(1.5, Math.max(0.35, Number((value + delta).toFixed(2)))))

  const reset = () => {
    setZoom(0.62)
    setPan({ x: 0, y: 0 })
    setHiddenRows(new Set())
  }

  const fit = () => {
    const node = viewportRef.current
    if (!node) return
    const scale = Math.min((node.clientWidth - 16) / W, (node.clientHeight - 16) / H, 1)
    const next = Math.max(0.22, Number(scale.toFixed(3)))
    setZoom(next)
    setPan({
      x: Math.max(0, (node.clientWidth - W * next) / 2),
      y: Math.max(0, (node.clientHeight - H * next) / 2),
    })
  }

  return (
    <div className="gx-tree" ref={wheelRef}>
      <div className="gx-tree__bar">
        <div className="gx-tree__legend" aria-label="Bond types">
          <span data-kind="parent">Descent</span>
          <span data-kind="spouse">Marriage</span>
          <span data-kind="union">Union</span>
          <span data-kind="sibling">Sibling</span>
          <span data-kind="line">Compressed line</span>
          <span data-kind="traditional">Traditional</span>
        </div>
        <div className="gx-tree__tools">
          <button type="button" className="gx-icon" onClick={() => zoomBy(-0.1)} aria-label="Zoom out">
            −
          </button>
          <span className="gx-tree__zoom">{Math.round(zoom * 100)}%</span>
          <button type="button" className="gx-icon" onClick={() => zoomBy(0.1)} aria-label="Zoom in">
            +
          </button>
          <button type="button" className="gx-icon gx-icon--wide" onClick={fit}>
            Fit all
          </button>
          <button type="button" className="gx-icon gx-icon--wide" onClick={reset}>
            Reset
          </button>
          <button
            type="button"
            className="gx-icon gx-icon--wide"
            aria-pressed={showBonds}
            onClick={() => setShowBonds((value) => !value)}
          >
            {showBonds ? 'Hide bonds' : 'Show bonds'}
          </button>
        </div>
      </div>

      <div
        className="gx-tree__viewport"
        ref={viewportRef}
        onPointerDown={(event) => {
          if ((event.target as HTMLElement).closest('button')) return
          drag.current = { x: event.clientX, y: event.clientY, px: pan.x, py: pan.y }
          event.currentTarget.setPointerCapture(event.pointerId)
        }}
        onPointerMove={(event) => {
          if (!drag.current) return
          setPan({
            x: drag.current.px + (event.clientX - drag.current.x),
            y: drag.current.py + (event.clientY - drag.current.y),
          })
        }}
        onPointerUp={() => {
          drag.current = null
        }}
        onPointerCancel={() => {
          drag.current = null
        }}
      >
        <div
          className="gx-tree__canvas"
          style={{ width: W, height: H, transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})` }}
        >
          <div className="gx-tree__rows" aria-hidden="true">
            {GENESIS_FAMILY_ROWS.map((row, index) => (
              <div
                key={row.label}
                className="gx-tree__row"
                data-hidden={hiddenRows.has(index)}
                style={{ top: row.y + 24 }}
              >
                <span>{row.label}</span>
              </div>
            ))}
          </div>

          {showBonds ? (
            <svg className="gx-tree__svg" width={W} height={H} aria-hidden="true">
              <defs>
                <marker id="gx-arrow" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
                  <path d="M0,0 L6,3 L0,6 z" fill="currentColor" />
                </marker>
              </defs>
              {GENESIS_BONDS.filter((bond) => isInLayout(bond.from) && isInLayout(bond.to)).map((bond) => {
                if (!visible(bond.from) || !visible(bond.to)) return null
                const related = bond.from === selectedId || bond.to === selectedId
                if (bond.kind === 'sibling') {
                  const a = nodeAt(bond.from)!
                  const b = nodeAt(bond.to)!
                  const y = a.cy - NODE_H / 2 - 10
                  return (
                    <path
                      key={bond.id}
                      className="gx-edge"
                      data-kind="sibling"
                      data-related={related}
                      d={`M ${a.cx} ${y} Q ${(a.cx + b.cx) / 2} ${y - 18}, ${b.cx} ${y}`}
                    />
                  )
                }
                if (bond.kind === 'spouse' || bond.kind === 'union' || bond.kind === 'levirate') {
                  return (
                    <path
                      key={bond.id}
                      className="gx-edge"
                      data-kind={bond.kind}
                      data-certainty={bond.certainty}
                      data-related={related}
                      d={spousePath(bond.from, bond.to)}
                    />
                  )
                }
                return (
                  <path
                    key={bond.id}
                    className="gx-edge"
                    data-kind={bond.kind}
                    data-certainty={bond.certainty}
                    data-related={related}
                    d={edgePath(bond.from, bond.to)}
                  />
                )
              })}
            </svg>
          ) : null}

          {GENESIS_SIBLING_GROUPS.map((group) => {
            const nodes = group.children.map(nodeAt).filter(Boolean)
            if (!nodes.length) return null
            const minX = Math.min(...nodes.map((node) => node!.x)) - 6
            const maxX = Math.max(...nodes.map((node) => node!.x)) + NODE_W + 6
            const y = Math.min(...nodes.map((node) => node!.y)) - 14
            if (group.children.every((id) => hiddenRows.has(rowOf(id)))) return null
            return (
              <div
                key={group.id}
                className="gx-tree__group"
                style={{ left: minX, top: y, width: maxX - minX }}
                aria-hidden="true"
              >
                <span>{group.mother}</span>
              </div>
            )
          })}

          {GENESIS_PEOPLE.filter((person) => isInLayout(person.id)).map((person) => {
            const point = nodeAt(person.id)!
            const hidden = hiddenRows.has(rowOf(person.id))
            return (
              <button
                key={person.id}
                type="button"
                className="gx-node"
                data-selected={person.id === selectedId}
                data-hidden={hidden}
                data-row={rowOf(person.id)}
                style={{ left: point.x, top: point.y, width: NODE_W, height: NODE_H }}
                onClick={() => onSelect(person.id)}
                aria-pressed={person.id === selectedId}
                title={`${person.name} — ${person.reference}`}
              >
                <span className="gx-node__name">{person.name}</span>
                <span className="gx-node__ref">{person.reference.split('·')[0].trim()}</span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="gx-tree__rows-ctl" aria-label="Collapse rows">
        {GENESIS_FAMILY_ROWS.map((row, index) => (
          <button
            key={row.label}
            type="button"
            className="gx-chip gx-chip--small"
            data-active={hiddenRows.has(index)}
            aria-pressed={hiddenRows.has(index)}
            onClick={() => toggleRow(index)}
          >
            {row.label}
          </button>
        ))}
      </div>

      <div className="gx-tree__notes">
        <p>
          Descent is drawn from father to child; motherhood is shown by the group label above each
          cluster and by the mother’s own bonds in the character panel. Genesis lists twelve sons;
          the tribal lists count Levi separately and carry Joseph by Ephraim and Manasseh. The tree
          shows the family as Genesis gives it, not the later tribal map.
        </p>
        <p>
          Dashed amber marks the one traditional bond (Terah as Sarah’s father, inferred from
          Genesis 20:12). Dashed gold marks a compressed genealogy: the text lists the generations,
          and the tree does not pretend to draw each person. The line from Perez to David is
          supplied by Ruth and Matthew, not by Genesis.
        </p>
        <button type="button" className="gx-link" onClick={() => openReading(49)}>
          Read the blessings of the twelve in Genesis 49
        </button>
      </div>
    </div>
  )
}
