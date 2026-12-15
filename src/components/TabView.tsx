import { BAR, TICKS, type LickNote } from '../theory/lick'

const LEFT = 30
const ROW_W = 1120
const GAP = 17
const TOP = 34
const ROW_H = TOP + GAP * 5 + 40

const COUNTS: Record<number, string> = { 12: 'e', 24: '&', 36: 'a', 16: 'trip', 32: 'let' }

/** Where a note falls in the spoken count, such as 1 & 2 &. */
function count(tick: number) {
  const inBeat = tick % TICKS
  return inBeat === 0 ? String((Math.floor(tick / TICKS) % 4) + 1) : COUNTS[inBeat] ?? '·'
}

export function TabView({ notes, ticks, activeTick }: { notes: LickNote[]; ticks: number; activeTick: number }) {
  const bars = ticks / BAR
  const perRow = Math.min(2, bars)
  const rows = Math.ceil(bars / perRow)
  const barW = (ROW_W - LEFT - 6) / perRow
  const place = (tick: number) => {
    const bar = Math.floor(tick / BAR)
    return { row: Math.floor(bar / perRow), x: LEFT + (bar % perRow) * barW + 26 + ((tick % BAR) / BAR) * (barW - 34) }
  }
  const y = (row: number, string: number) => row * ROW_H + TOP + (string - 1) * GAP
  const starts = [...new Set(notes.map((n) => n.tick))]

  return (
    <div className="neck-scroll">
      <svg className="tab" viewBox={`0 0 ${ROW_W} ${rows * ROW_H}`} role="img" aria-label="Guitar tab">
        {Array.from({ length: rows }, (_, row) => {
          const n = Math.min(perRow, bars - row * perRow)
          return (
            <g key={row}>
              {['E', 'B', 'G', 'D', 'A', 'E'].map((name, i) => (
                <g key={i}>
                  <line className="tab-line" x1={LEFT} x2={LEFT + n * barW} y1={y(row, i + 1)} y2={y(row, i + 1)} />
                  <text className="string-name" x={12} y={y(row, i + 1) + 4}>{name}</text>
                </g>
              ))}
              {Array.from({ length: n + 1 }, (_, i) => (
                <line key={i} className="bar-line" x1={LEFT + i * barW} x2={LEFT + i * barW} y1={y(row, 1)} y2={y(row, 6)} />
              ))}
            </g>
          )
        })}
        {starts.map((t) => {
          const { row, x } = place(t)
          return <text key={t} className={t % TICKS ? 'count' : 'count strong'} x={x} y={y(row, 6) + 26}>{count(t)}</text>
        })}
        {notes.filter((n) => n.pick).map((n) => {
          const { row, x } = place(n.tick)
          const top = row * ROW_H + 2
          return <path key={n.tick} className={n.sweep ? 'stroke sweep' : 'stroke'}
            d={n.pick === 'down' ? `M${x - 4} ${top + 9} v-8 h8 v8` : `M${x - 4} ${top} l4 9 l4 -9`} />
        })}
        {notes.map((n, i) => {
          const { row, x } = place(n.tick)
          const cy = y(row, n.string)
          const prev = n.link && notes.slice(0, i).findLast((p) => p.string === n.string && p.tick < n.tick)
          const from = prev ? place(prev.tick) : undefined
          const on = n.tick === activeTick
          return (
            <g key={i} className={`tab-note${n.passing ? ' passing' : ''}${on ? ' on' : ''}`}>
              {from && from.row === row && (n.link === 's'
                ? <line className="tech-line" x1={from.x + 11} x2={x - 11}
                    y1={cy + (prev!.fret < n.fret ? 5 : -5)} y2={cy + (prev!.fret < n.fret ? -5 : 5)} />
                : <>
                    <path className="tech-line" d={`M${from.x} ${cy - 10} Q${(from.x + x) / 2} ${cy - 20} ${x} ${cy - 10}`} />
                    <text className="tech" x={(from.x + x) / 2} y={cy - 18}>{n.link}</text>
                  </>)}
              <rect x={x - 10} y={cy - 9} width="20" height="18" rx="4" />
              <text className="fret-num" x={x} y={cy + 5}>{n.fret}</text>
              {n.bend && (
                <>
                  <path className="tech-line" d={`M${x + 11} ${cy} q9 0 9 -14${n.release ? ' q7 0 8 13' : ''}`} />
                  <text className="tech" x={x + 20} y={cy - 17}>{n.bend === 2 ? 'full' : '½'}</text>
                </>
              )}
              {n.vibrato && <path className="tech-line" d={`M${x + (n.bend ? 30 : 13)} ${cy - 10} q3 -5 6 0 t6 0 t6 0 t6 0`} />}
            </g>
          )
        })}
      </svg>
    </div>
  )
}

/** Explains only the symbols that this tab uses. */
export function TabKey({ notes }: { notes: LickNote[] }) {
  const has = (f: (n: LickNote) => unknown) => notes.some(f)
  return (
    <p className="hint">
      {[
        'The numbers under the tab are the beat count.',
        has((n) => n.pick) && 'Square bracket: pick down. V: pick up.',
        has((n) => n.sweep) && 'Orange stroke: keep the pick moving the same way into the next string.',
        has((n) => n.link === 'h') && 'h: hammer on without picking.',
        has((n) => n.link === 'p') && 'p: pull off to the lower note.',
        has((n) => n.link === 's') && 'Slanted line: slide.',
        has((n) => n.bend) && 'Curved line after a note: bend, full = 2 frets and ½ = 1 fret.',
        has((n) => n.vibrato) && 'Wavy line: vibrato.',
        has((n) => n.passing) && 'Violet: a note outside the scale.',
      ].filter(Boolean).join(' ')}
    </p>
  )
}
