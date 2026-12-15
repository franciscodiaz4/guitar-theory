import { midiAt, spotKey, type Spot } from '../theory/fretboard'
import { playNow } from '../audio/engine'
import { pretty } from '../theory/notes'

export interface Marker extends Spot {
  label: string
  kind?: 'root' | 'tone' | 'passing' | 'ghost'
}

interface Props {
  markers: Marker[]
  active?: Set<string>
  from?: number
  to?: number
  label: string
  /** Strings to mark with a cross because they are not played. */
  muted?: number[]
}

const LEFT = 46
const TOP = 18
const GAP = 30
const WIDTH = 1120
const OPEN_NAMES = ['E', 'B', 'G', 'D', 'A', 'E']

export function Fretboard({ markers, active, from = 0, to = 21, label, muted = [] }: Props) {
  const start = Math.max(0, from)
  const open = start === 0
  // The open-string column sits left of the nut.
  const firstFret = open ? 1 : start
  const count = to - firstFret + 1
  const x0 = LEFT + (open ? 34 : 0)
  const fretW = (WIDTH - x0 - 8) / count
  const yOf = (string: number) => TOP + (string - 1) * GAP
  const xOf = (fret: number) => (fret === 0 ? LEFT + 12 : x0 + (fret - firstFret + 0.5) * fretW)
  const bottom = yOf(6)
  const dots = [3, 5, 7, 9, 12, 15, 17, 19, 21].filter((f) => f >= firstFret && f <= to)

  return (
    <div className="neck-scroll">
      <svg className="neck" viewBox={`0 0 ${WIDTH} ${bottom + 44}`} role="group" aria-label={label}>
        <rect className="wood" x={x0} y={TOP - 11} width={fretW * count} height={bottom - TOP + 22} rx="3" />
        {dots.map((f) =>
          (f === 12 ? [1.5, 3.5] : [2.5]).map((row) => (
            <circle key={`${f}-${row}`} className="inlay" cx={xOf(f)} cy={TOP + row * GAP} r="6" />
          )),
        )}
        {Array.from({ length: count + 1 }, (_, i) => (
          <line key={i} className={open && i === 0 ? 'nut' : 'fret'}
            x1={x0 + i * fretW} x2={x0 + i * fretW} y1={TOP - 11} y2={bottom + 11} />
        ))}
        {[1, 2, 3, 4, 5, 6].map((s) => (
          <g key={s}>
            <line className="string" x1={open ? LEFT : x0} x2={x0 + fretW * count} y1={yOf(s)} y2={yOf(s)} strokeWidth={0.8 + s * 0.32} />
            {muted.includes(s) && <text className="mute" x={x0 - 14} y={yOf(s) + 6}>×</text>}
            <text className="string-name" x={18} y={yOf(s) + 5}>{OPEN_NAMES[s - 1]}</text>
          </g>
        ))}
        {Array.from({ length: count }, (_, i) => firstFret + i).map((f) => (
          <text key={f} className={dots.includes(f) ? 'fret-no strong' : 'fret-no'} x={xOf(f)} y={bottom + 36}>{f}</text>
        ))}
        {markers.filter((m) => m.fret === 0 ? open : m.fret >= firstFret && m.fret <= to).map((m) => {
          const on = active?.has(spotKey(m))
          return (
            <g key={spotKey(m)} className={`marker ${m.kind ?? 'tone'}${on ? ' on' : ''}`}
              transform={`translate(${xOf(m.fret)} ${yOf(m.string)})`} onClick={() => playNow([midiAt(m)])}>
              <title>{`${pretty(m.label)}: string ${m.string}, fret ${m.fret}`}</title>
              <circle r={on ? 15.5 : 12.5} />
              <text y="4.5">{pretty(m.label)}</text>
            </g>
          )
        })}
      </svg>
    </div>
  )
}
