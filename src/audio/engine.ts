/** One audio clock drives every layer, so melody, backing and click cannot drift apart. */
import { drum } from './drums'

export type Voice = 'clean' | 'lead' | 'rhythm' | 'bass' | 'pad' | 'drum'

export interface NoteEvent {
  /** Defaults to 'clean'. For 'drum', `midi` is the General MIDI drum number. */
  voice?: Voice
  /** Palm-muted: short and dull. */
  muted?: boolean
  beat: number
  beats: number
  midi: number
  gain?: number
  bend?: number
  release?: boolean
  vibrato?: boolean
  /** Pitch the note slides from. */
  slideFrom?: number
  /** Hammer-ons and pull-offs have a softer attack. */
  soft?: boolean
}
export interface Layer { events: NoteEvent[]; beats: number }

export interface PlayOptions {
  melody?: Layer
  backing?: Layer
  tempo: number
  click: boolean
  countIn: boolean
  loop: boolean
}

export const hz = (midi: number) => 440 * 2 ** ((midi - 69) / 12)

let ctx: AudioContext | undefined
let out: AudioNode
const strings = new Map<number, AudioBuffer>()

function audio(): AudioContext {
  if (!ctx) {
    ctx = new AudioContext()
    const tone = ctx.createBiquadFilter()
    tone.type = 'lowpass'
    tone.frequency.value = 4200
    const body = ctx.createBiquadFilter()
    body.type = 'peaking'
    body.frequency.value = 220
    body.gain.value = 3
    const limiter = ctx.createDynamicsCompressor()
    limiter.threshold.value = -14
    // The limiter adds make-up gain, so leave headroom after it to avoid clipping.
    const master = ctx.createGain()
    master.gain.value = 0.6
    tone.connect(body).connect(limiter).connect(master).connect(ctx.destination)
    out = tone
  }
  void ctx.resume()
  return ctx
}

/** Karplus-Strong plucked string: a burst of noise circulating in a tuned, damped delay line. */
function pluckedString(ac: AudioContext, midi: number): AudioBuffer {
  const cached = strings.get(midi)
  if (cached) return cached
  const rate = ac.sampleRate
  const freq = hz(midi)
  const exact = rate / freq - 0.5
  const n = Math.floor(exact)
  const frac = exact - n
  const length = Math.floor(rate * 3)
  const buffer = ac.createBuffer(1, length, rate)
  const data = buffer.getChannelData(0)
  const line = new Float32Array(n + 1)
  let smooth = 0
  for (let i = 0; i < n; i++) {
    smooth = smooth * 0.5 + (Math.random() * 2 - 1) * 0.5
    line[i] = smooth
  }
  const mean = line.reduce((a, b) => a + b, 0) / n
  for (let i = 0; i < n; i++) line[i] -= mean
  const decay = 0.001 ** (1 / (freq * 4.5))
  const at = (i: number) => (i < 0 ? 0 : i < n ? line[i] : data[i - n])
  let peak = 0
  for (let i = 0; i < length; i++) {
    // `data` is the string output; the delay line is its own recent history.
    const a = at(i)
    const b = at(i - 1)
    const c = at(i - 2)
    const now = a * (1 - frac) + b * frac
    const before = b * (1 - frac) + c * frac
    data[i] = decay * 0.5 * (now + before)
    peak = Math.max(peak, Math.abs(data[i]))
  }
  for (let i = 0; i < length; i++) data[i] *= 0.8 / peak
  strings.set(midi, buffer)
  return buffer
}

function pluck(ac: AudioContext, dest: AudioNode, e: NoteEvent, at: number, secs: number) {
  const src = ac.createBufferSource()
  src.buffer = pluckedString(ac, e.midi)
  const rate = src.playbackRate
  const ratio = (semis: number) => 2 ** (semis / 12)
  rate.setValueAtTime(1, at)
  if (e.slideFrom !== undefined) {
    rate.setValueAtTime(ratio(e.slideFrom - e.midi), at)
    rate.linearRampToValueAtTime(1, at + Math.min(0.09, secs * 0.4))
  }
  if (e.bend) {
    const rise = Math.min(0.16, secs * 0.4)
    rate.setValueAtTime(1, at + 0.02)
    rate.linearRampToValueAtTime(ratio(e.bend), at + 0.02 + rise)
    if (e.release) {
      rate.setValueAtTime(ratio(e.bend), at + secs * 0.6)
      rate.linearRampToValueAtTime(1, at + secs * 0.85)
    }
  }
  if (e.vibrato) {
    const lfo = ac.createOscillator()
    const depth = ac.createGain()
    lfo.frequency.value = 5.5
    depth.gain.setValueAtTime(0, at)
    depth.gain.linearRampToValueAtTime(0.011, at + Math.min(0.45, secs * 0.6))
    lfo.connect(depth).connect(rate)
    lfo.start(at)
    lfo.stop(at + secs + 0.15)
  }
  const gain = ac.createGain()
  const level = (e.gain ?? 0.7) * (e.soft ? 0.75 : 1)
  gain.gain.setValueAtTime(0, at)
  gain.gain.linearRampToValueAtTime(level, at + (e.soft ? 0.012 : 0.002))
  if (e.muted) gain.gain.exponentialRampToValueAtTime(0.002, at + Math.min(0.16, secs))
  else {
    gain.gain.setValueAtTime(level, at + secs)
    gain.gain.linearRampToValueAtTime(0, at + secs + 0.06)
  }
  src.connect(gain).connect(dest)
  src.start(at)
  src.stop(at + secs + 0.1)
}

/** A soft string-section chord tone. */
function pad(ac: AudioContext, dest: AudioNode, e: NoteEvent, at: number, secs: number) {
  const filter = ac.createBiquadFilter()
  filter.type = 'lowpass'
  filter.frequency.value = 1500
  const gain = ac.createGain()
  const level = (e.gain ?? 0.5) * 0.12
  gain.gain.setValueAtTime(0, at)
  gain.gain.linearRampToValueAtTime(level, at + Math.min(0.12, secs / 2))
  gain.gain.setValueAtTime(level, at + secs)
  gain.gain.linearRampToValueAtTime(0, at + secs + 0.2)
  filter.connect(gain).connect(dest)
  for (const detune of [-6, 6]) {
    const osc = ac.createOscillator()
    osc.type = 'sawtooth'
    osc.frequency.value = hz(e.midi)
    osc.detune.value = detune
    osc.connect(filter)
    osc.start(at)
    osc.stop(at + secs + 0.22)
  }
}

/** Amplifier: gain into soft clipping, then a speaker-like filter. */
function amp(ac: AudioContext, dest: AudioNode, drive: number, level: number): AudioNode {
  const input = ac.createGain()
  input.gain.value = drive
  const clip = ac.createWaveShaper()
  clip.curve = Float32Array.from({ length: 1025 }, (_, i) => Math.tanh((i / 512 - 1) * 3))
  clip.oversample = '4x'
  const low = ac.createBiquadFilter()
  low.type = 'highpass'
  low.frequency.value = 85
  const cab = ac.createBiquadFilter()
  cab.type = 'lowpass'
  cab.frequency.value = 3600
  const output = ac.createGain()
  output.gain.value = level
  input.connect(clip).connect(low).connect(cab).connect(output).connect(dest)
  return input
}

function tick(ac: AudioContext, dest: AudioNode, at: number, accent: boolean) {
  const osc = ac.createOscillator()
  const gain = ac.createGain()
  osc.type = 'triangle'
  osc.frequency.value = accent ? 1760 : 1175
  gain.gain.setValueAtTime(accent ? 0.5 : 0.3, at)
  gain.gain.exponentialRampToValueAtTime(0.001, at + 0.05)
  osc.connect(gain).connect(dest)
  osc.start(at)
  osc.stop(at + 0.06)
}

class Player {
  playing = false
  private options: PlayOptions = { tempo: 90, click: true, countIn: true, loop: true }
  private bus?: GainNode
  private amps!: { lead: AudioNode; rhythm: AudioNode }
  private timer = 0
  /** Everything before this beat has already been handed to the audio clock. */
  private cursor = 0
  private anchorTime = 0
  private anchorBeat = 0
  private listeners = new Set<() => void>()

  subscribe = (fn: () => void) => {
    this.listeners.add(fn)
    return () => void this.listeners.delete(fn)
  }
  isPlaying = () => this.playing

  start(options: PlayOptions) {
    this.stop()
    const ac = audio()
    this.options = options
    this.bus = ac.createGain()
    this.bus.connect(out)
    this.amps = { lead: amp(ac, this.bus, 2.2, 0.4), rhythm: amp(ac, this.bus, 2.6, 0.14) }
    this.cursor = this.anchorBeat = options.countIn ? -4 : 0
    this.anchorTime = ac.currentTime + 0.1
    this.playing = true
    this.timer = window.setInterval(this.pump, 25)
    this.pump()
    this.emit()
  }

  /** Applies new notes or settings without stopping. */
  update(options: Partial<PlayOptions>) {
    if (!this.playing) return
    if (options.tempo && options.tempo !== this.options.tempo) {
      this.anchorTime = this.timeAt(this.cursor)
      this.anchorBeat = this.cursor
    }
    this.options = { ...this.options, ...options }
  }

  stop = () => {
    if (!this.playing || !ctx || !this.bus) return
    clearInterval(this.timer)
    const bus = this.bus
    bus.gain.setValueAtTime(1, ctx.currentTime)
    bus.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.04)
    setTimeout(() => bus.disconnect(), 120)
    this.playing = false
    this.emit()
  }

  /** The beat being heard right now; negative during the count-in. */
  beat(): number {
    if (!this.playing || !ctx) return -Infinity
    const heard = ctx.currentTime - (ctx.outputLatency || 0)
    return this.anchorBeat + ((heard - this.anchorTime) * this.options.tempo) / 60
  }

  private sound(ac: AudioContext, e: NoteEvent, at: number, secs: number) {
    if (e.voice === 'drum') drum(ac, this.bus!, e.midi, at, e.gain ?? 0.7)
    else if (e.voice === 'pad') pad(ac, this.bus!, e, at, secs)
    else pluck(ac, e.voice === 'lead' ? this.amps.lead : e.voice === 'rhythm' ? this.amps.rhythm : this.bus!, e, at, secs)
  }

  private emit() { this.listeners.forEach((fn) => fn()) }
  private timeAt(beat: number) { return this.anchorTime + ((beat - this.anchorBeat) * 60) / this.options.tempo }

  private pump = () => {
    const ac = ctx!
    const { tempo, melody, backing, click, loop } = this.options
    const end = melody && !loop ? melody.beats : Infinity
    // Browsers slow timers in hidden tabs, so schedule further ahead there.
    const ahead = document.hidden ? 1.6 : 0.12
    const horizon = this.anchorBeat + ((ac.currentTime + ahead - this.anchorTime) * tempo) / 60
    const to = Math.min(horizon, end)
    if (to > this.cursor) {
      for (let b = Math.ceil(this.cursor - 1e-9); b < to - 1e-9; b++)
        if (b < 0 || click) tick(ac, this.bus!, this.timeAt(b), ((b % 4) + 4) % 4 === 0)
      for (const layer of [melody, backing]) {
        if (!layer || layer.beats <= 0) continue
        const first = Math.max(0, Math.floor(this.cursor / layer.beats))
        for (let k = first; k * layer.beats < to; k++)
          for (const e of layer.events) {
            const b = k * layer.beats + e.beat
            if (b >= this.cursor - 1e-9 && b < to - 1e-9)
              this.sound(ac, e, Math.max(this.timeAt(b), ac.currentTime), (e.beats * 60) / tempo)
          }
      }
      this.cursor = to
    }
    if (this.beat() >= end) this.stop()
  }
}

export const player = new Player()

/** Plays notes straight away, one after another or (gap 0) strummed together. */
export function playNow(midis: number[], gap = 0) {
  const ac = audio()
  midis.forEach((midi, i) =>
    pluck(ac, out, { beat: 0, beats: 1, midi, gain: gap ? 0.7 : 0.45 }, ac.currentTime + 0.02 + i * (gap || 0.018), gap ? 0.9 : 1.8))
}
