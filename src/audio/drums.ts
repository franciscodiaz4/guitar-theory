let noise: AudioBuffer | undefined

function hiss(ac: AudioContext, dest: AudioNode, at: number, secs: number, level: number, type: BiquadFilterType, freq: number) {
  if (!noise) {
    noise = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate)
    const d = noise.getChannelData(0)
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1
  }
  const src = ac.createBufferSource()
  src.buffer = noise
  const filter = ac.createBiquadFilter()
  filter.type = type
  filter.frequency.value = freq
  const gain = ac.createGain()
  gain.gain.setValueAtTime(level, at)
  gain.gain.exponentialRampToValueAtTime(0.001, at + secs)
  src.connect(filter).connect(gain).connect(dest)
  src.start(at, Math.random() * 0.4)
  src.stop(at + secs)
}

function thump(ac: AudioContext, dest: AudioNode, at: number, secs: number, level: number, from: number, to: number) {
  const osc = ac.createOscillator()
  const gain = ac.createGain()
  osc.frequency.setValueAtTime(from, at)
  osc.frequency.exponentialRampToValueAtTime(to, at + secs * 0.4)
  gain.gain.setValueAtTime(level, at)
  gain.gain.exponentialRampToValueAtTime(0.001, at + secs)
  osc.connect(gain).connect(dest)
  osc.start(at)
  osc.stop(at + secs)
}

/** Plays a General MIDI drum number. */
export function drum(ac: AudioContext, dest: AudioNode, n: number, at: number, vel: number) {
  if (n === 35 || n === 36) {
    thump(ac, dest, at, 0.22, vel, 150, 46)
    hiss(ac, dest, at, 0.012, vel * 0.4, 'highpass', 2500)
  } else if (n >= 37 && n <= 40) {
    hiss(ac, dest, at, 0.17, vel * 0.55, 'highpass', 1400)
    thump(ac, dest, at, 0.11, vel * 0.5, 260, 175)
  } else if (n === 42 || n === 44) hiss(ac, dest, at, 0.045, vel * 0.3, 'highpass', 7500)
  else if (n === 46) hiss(ac, dest, at, 0.28, vel * 0.28, 'highpass', 7000)
  else if ([49, 52, 55, 57].includes(n)) hiss(ac, dest, at, 1.4, vel * 0.35, 'highpass', 4500)
  else if ([51, 53, 59].includes(n)) hiss(ac, dest, at, 0.3, vel * 0.2, 'bandpass', 8000)
  else if (n >= 41 && n <= 50) thump(ac, dest, at, 0.28, vel * 0.8, 70 + (n - 40) * 17, 50 + (n - 40) * 11)
  else hiss(ac, dest, at, 0.06, vel * 0.2, 'bandpass', 3000)
}
