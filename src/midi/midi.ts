import type { NoteEvent, Voice } from '../audio/engine'

const PPQ = 480
const text = (s: string) => [...new TextEncoder().encode(s)]
const u32 = (n: number) => [n >>> 24, (n >>> 16) & 255, (n >>> 8) & 255, n & 255]
function varLen(n: number): number[] {
  const out = [n & 127]
  while ((n >>= 7)) out.unshift((n & 127) | 128)
  return out
}

/** Channel, General MIDI program and name for each part. */
const PARTS: [Voice, number, number, string][] = [
  ['drum', 9, 0, 'Drums'], ['bass', 1, 34, 'Bass'], ['rhythm', 2, 30, 'Rhythm guitar'],
  ['pad', 3, 48, 'Strings'], ['lead', 0, 29, 'Lead guitar'],
]

/** Writes a standard MIDI file (format 1) with one track per instrument. */
export function writeMidi(title: string, events: NoteEvent[], tempo: number): Uint8Array<ArrayBuffer> {
  const track = (list: [number, number[]][]) => {
    const body: number[] = []
    let last = 0
    for (const [tick, bytes] of list.sort((a, b) => a[0] - b[0])) {
      body.push(...varLen(tick - last), ...bytes)
      last = tick
    }
    body.push(0, 0xff, 0x2f, 0)
    return [...text('MTrk'), ...u32(body.length), ...body]
  }
  const name = (s: string) => [0xff, 3, ...varLen(text(s).length), ...text(s)]
  const us = Math.round(60e6 / tempo)
  const tracks = [track([[0, name(title)], [0, [0xff, 0x51, 3, ...u32(us).slice(1)]], [0, [0xff, 0x58, 4, 4, 2, 24, 8]]])]

  for (const [voice, channel, program, label] of PARTS) {
    const mine = events.filter((e) => e.voice === voice)
    if (!mine.length) continue
    const list: [number, number[]][] = [[0, name(label)], [0, [0xc0 | channel, program]]]
    const wheel = (beat: number, semis: number) => {
      const v = Math.min(16383, Math.round(8192 + (semis / 2) * 8192))
      list.push([Math.round(beat * PPQ), [0xe0 | channel, v & 127, v >> 7]])
    }
    // Note-offs go in first so a repeated pitch is released before it is struck again.
    for (const e of mine) list.push([Math.round((e.beat + e.beats) * PPQ) - 1, [0x80 | channel, e.midi, 0]])
    for (const e of mine) {
      if (e.bend) {
        for (let i = 1; i <= 8; i++) wheel(e.beat + (e.beats * 0.35 * i) / 8, (e.bend * i) / 8)
        if (e.release) for (let i = 1; i <= 8; i++) wheel(e.beat + e.beats * (0.6 + (0.25 * i) / 8), e.bend * (1 - i / 8))
        wheel(e.beat + e.beats, 0)
      }
      list.push([Math.round(e.beat * PPQ), [0x90 | channel, e.midi, Math.min(127, Math.round((e.gain ?? 0.75) * 127))]])
    }
    tracks.push(track(list))
  }
  return new Uint8Array([...text('MThd'), ...u32(6), 0, 1, 0, tracks.length, PPQ >> 8, PPQ & 255, ...tracks.flat()])
}

export interface MidiTrack { name: string; drums: boolean; events: NoteEvent[] }
export interface MidiSong { tempo: number; beats: number; tempoChanges: boolean; tracks: MidiTrack[] }

const voiceFor = (program: number): Voice =>
  program >= 29 && program <= 30 ? 'lead' : program >= 32 && program <= 39 ? 'bass' : program >= 40 && program <= 95 ? 'pad' : 'clean'

/**
 * Reads format 0 and 1 files. Tempo changes are folded into note positions, so playback
 * speed is right, but the click only lines up when the tempo is constant.
 */
export function readMidi(buffer: ArrayBuffer): MidiSong {
  const d = new DataView(buffer)
  const tag = (p: number) => String.fromCharCode(...[0, 1, 2, 3].map((i) => d.getUint8(p + i)))
  if (d.byteLength < 14 || tag(0) !== 'MThd') throw new Error('This is not a MIDI file.')
  const division = d.getUint16(12)
  if (division & 0x8000) throw new Error('This MIDI file uses film timecode, which is not supported.')

  type Raw = { tick: number; end: number; midi: number; vel: number; channel: number; program: number }
  const tempos: [number, number][] = []
  const groups = new Map<string, { name: string; channel: number; program: number; notes: Raw[] }>()
  let p = 8 + d.getUint32(4)
  for (let t = 0; p + 8 <= d.byteLength; t++) {
    const end = Math.min(d.byteLength, p + 8 + d.getUint32(p + 4))
    const isTrack = tag(p) === 'MTrk'
    p += 8
    if (!isTrack) { p = end; continue }
    let tick = 0, status = 0, name = ''
    const program = new Array<number>(16).fill(0)
    const open = new Map<number, Raw[]>()
    const notes: Raw[] = []
    const varInt = () => {
      let v = 0, b
      do { b = d.getUint8(p++); v = (v << 7) | (b & 127) } while (b & 128)
      return v
    }
    while (p < end) {
      tick += varInt()
      if (d.getUint8(p) & 128) status = d.getUint8(p++)
      if (status === 0xff) {
        const type = d.getUint8(p++)
        const len = varInt()
        if (type === 3 && !name) name = new TextDecoder().decode(new Uint8Array(buffer, p, len)).trim()
        if (type === 0x51) tempos.push([tick, (d.getUint8(p) << 16) | d.getUint16(p + 1)])
        p += len
      } else if (status >= 0xf0) p += varInt()
      else {
        const kind = status >> 4, channel = status & 15
        const a = d.getUint8(p++)
        const b = kind === 0xc || kind === 0xd ? 0 : d.getUint8(p++)
        const key = channel * 128 + a
        if (kind === 0xc) program[channel] = a
        else if (kind === 9 && b > 0) {
          const n = { tick, end: -1, midi: a, vel: b, channel, program: program[channel] }
          notes.push(n)
          open.set(key, [...(open.get(key) ?? []), n])
        } else if (kind === 8 || kind === 9) {
          const n = open.get(key)?.shift()
          if (n) n.end = tick
        }
      }
    }
    for (const n of notes) {
      if (n.end < 0) n.end = tick
      const id = `${t}-${n.channel}`
      if (!groups.has(id)) groups.set(id, { name, channel: n.channel, program: n.program, notes: [] })
      groups.get(id)!.notes.push(n)
    }
    p = end
  }
  if (!groups.size) throw new Error('This MIDI file has no notes in it.')

  tempos.sort((a, b) => a[0] - b[0])
  const first = tempos[0]?.[1] ?? 500000
  // Beats are measured at the starting tempo.
  const beatAt = (tick: number) => {
    let beat = 0, from = 0, us = first
    for (const [at, next] of tempos) {
      if (at >= tick) break
      beat += ((at - from) / division) * (us / first)
      from = at
      us = next
    }
    return beat + ((tick - from) / division) * (us / first)
  }
  const tracks = [...groups.values()].map((g): MidiTrack => {
    const drums = g.channel === 9
    return {
      name: g.name || (drums ? 'Drums' : `Channel ${g.channel + 1}`), drums,
      events: g.notes.map((n) => {
        const beat = beatAt(n.tick)
        return { beat, beats: Math.max(0.05, beatAt(n.end) - beat), midi: n.midi, gain: (n.vel / 127) * 0.7, voice: drums ? 'drum' : voiceFor(n.program) }
      }),
    }
  })
  const last = tracks.reduce((m, t) => t.events.reduce((x, e) => Math.max(x, e.beat + e.beats), m), 0)
  return { tempo: Math.round(60e6 / first), beats: Math.max(4, Math.ceil(last / 4 - 0.01) * 4), tempoChanges: tempos.some((t) => t[1] !== first), tracks }
}
