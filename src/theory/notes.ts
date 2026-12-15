/** Pitch classes are 0-11 with C = 0. Degrees are written like '1', 'b3', '#4'. */
const LETTERS = ['C', 'D', 'E', 'F', 'G', 'A', 'B']
const LETTER_PC = [0, 2, 4, 5, 7, 9, 11]

export const mod = (n: number, m: number) => ((n % m) + m) % m

/** The more common name is listed first; it wins when both are equally simple. */
const ROOT_NAMES: string[][] = [
  ['C'], ['Db', 'C#'], ['D'], ['Eb', 'D#'], ['E'], ['F'],
  ['F#', 'Gb'], ['G'], ['Ab', 'G#'], ['A'], ['Bb', 'A#'], ['B'],
]

export function pitchClass(name: string): number {
  let pc = LETTER_PC[LETTERS.indexOf(name[0])]
  for (const c of name.slice(1)) pc += c === '#' ? 1 : -1
  return mod(pc, 12)
}

export function parseDegree(degree: string): { number: number; semitones: number } {
  const number = Number(degree.replace(/[b#]/g, ''))
  let semitones = LETTER_PC[(number - 1) % 7] + 12 * Math.floor((number - 1) / 7)
  for (const c of degree) semitones += c === '#' ? 1 : c === 'b' ? -1 : 0
  return { number, semitones }
}

export const degreeSemitones = (degree: string) => parseDegree(degree).semitones

/** Names a degree above a root using the right letter, e.g. ('F#', '7') -> 'E#'. */
export function spell(root: string, degree: string): string {
  const { number, semitones } = parseDegree(degree)
  const letter = (LETTERS.indexOf(root[0]) + number - 1) % 7
  const target = mod(pitchClass(root) + semitones, 12)
  const diff = mod(target - LETTER_PC[letter] + 6, 12) - 6
  return LETTERS[letter] + (diff > 0 ? '#'.repeat(diff) : 'b'.repeat(-diff))
}

/** Chooses C# or Db (etc.) by whichever spells the scale with fewer sharps and flats. */
export function rootName(pc: number, degrees: string[]): string {
  const cost = (root: string) =>
    degrees.reduce((sum, d) => sum + (spell(root, d).length - 1), 0)
  return ROOT_NAMES[pc].reduce((best, n) => (cost(n) < cost(best) ? n : best))
}

/** Typographic accidentals for display. */
export const pretty = (s: string) => s.replace(/#/g, '♯').replace(/b/g, '♭')

const SHARP = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']
export const simpleName = (pc: number) => SHARP[mod(pc, 12)]
