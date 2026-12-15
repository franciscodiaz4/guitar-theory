import type { Solo } from '.'

/** Simplified metal arrangements of melodies that are in the public domain. */
export const CLASSICS: Solo[] = [
  {
    id: 'ode-to-joy', title: 'Ode to Joy', by: 'Ludwig van Beethoven', kind: 'classic', difficulty: 'Easy',
    key: 'D', scale: 'major', tempo: 100, feel: 'double',
    about: 'Your first full metal melody. It is nearly all quarter notes and stays in one hand position, so you can think about tone and timing.',
    chords: '1:maj 5:maj 1:maj 1:maj+5:maj 1:maj 5:maj 1:maj 5:maj+1:maj 5:maj+1:maj 5:maj+1:maj 5:maj+1:maj 1:maj+5:maj 1:maj 5:maj 1:maj 5:maj+1:maj',
    phrases: [
      { name: 'The question', tip: 'One finger per fret from fret 7. Pick every note with the same strength.',
        tab: '2/7:4 2/7:4 2/8:4 2/10:4 | 2/10:4 2/8:4 2/7:4 3/9:4 | 3/7:4 3/7:4 3/9:4 2/7:4 | 2/7:4. 3/9:8 3/9~:2' },
      { name: 'The answer', tip: 'The same three bars, but the ending falls to the root. Add vibrato to the last note.',
        tab: '2/7:4 2/7:4 2/8:4 2/10:4 | 2/10:4 2/8:4 2/7:4 3/9:4 | 3/7:4 3/7:4 3/9:4 2/7:4 | 3/9:4. 3/7:8 3/7~:2' },
      { name: 'The middle', tip: 'Two quick eighth notes in bars 2 and 3. Pick them down, up.',
        tab: '3/9:4 3/9:4 2/7:4 3/7:4 | 3/9:4 2/7:8 2/8:8 2/7:4 3/7:4 | 3/9:4 2/7:8 2/8:8 2/7:4 3/9:4 | 3/7:4 3/9:4 4/7~:2' },
      { name: 'Home again', tip: 'The answer phrase once more. Try it with heavier picking and wide vibrato.',
        tab: '2/7:4 2/7:4 2/8:4 2/10:4 | 2/10:4 2/8:4 2/7:4 3/9:4 | 3/7:4 3/7:4 3/9:4 2/7:4 | 3/9:4. 3/7:8 3/7~:2' },
    ],
  },
  {
    id: 'mountain-king', title: 'In the Hall of the Mountain King', by: 'Edvard Grieg', kind: 'classic', difficulty: 'Easy',
    key: 'B', scale: 'minor', tempo: 80, feel: 'gallop',
    about: 'A riff that was metal before metal existed. Learn it slowly, then use the speed trainer to push it, just as the original keeps accelerating.',
    chords: '1:min 1:min 1:min b3:maj 1:min 1:min 1:min b3:maj',
    phrases: [
      { name: 'Creeping in', tip: 'Alternate pick everything, starting down. The violet notes are outside the scale and give it the sneaky sound.',
        tab: '6/7:8 6/9:8 5/5:8 5/7:8 5/9:8 5/5:8 5/9:4 | 5/8x:8 6/9:8 5/8x:4 5/7:8 6/8x:8 5/7:4' },
      { name: 'Creeping further', tip: 'Same start, then it climbs to the octave. Palm mute lightly.',
        tab: '6/7:8 6/9:8 5/5:8 5/7:8 5/9:8 5/5:8 5/9:8 4/9:8 | 4/7:8 5/9:8 5/5:8 5/9:8 4/7:2' },
      { name: 'One octave up', tip: 'The same tune higher up. Learn this fingering as a new shape.',
        tab: '4/9:8 3/6:8 3/7:8 3/9:8 2/7:8 3/7:8 2/7:4 | 2/6x:8 3/6:8 2/6x:4 3/9:8 3/5x:8 3/9:4' },
      { name: 'The charge', tip: 'Let the last note ring with vibrato, then loop the whole piece a little faster.',
        tab: '4/9:8 3/6:8 3/7:8 3/9:8 2/7:8 3/7:8 2/7:8 1/7:8 | 2/10:8 2/7:8 3/7:8 2/7:8 2/10~:2' },
    ],
  },
  {
    id: 'canon', title: 'Canon in D', by: 'Johann Pachelbel', kind: 'classic', difficulty: 'Easy',
    key: 'D', scale: 'major', tempo: 76, feel: 'ballad',
    about: 'A favourite of neoclassical guitarists. The long notes are the exercise: make each one sing with vibrato and no gaps.',
    chords: ['', '', ''].map(() => '1:maj+5:maj 6:min+3:min 4:maj+1:maj 4:maj+5:maj').join(' '),
    phrases: [
      { name: 'Long descent', tip: 'Two notes per bar. Hold each for its full length and add slow, even vibrato.',
        tab: '2/7~:2 3/9~:2 | 3/7~:2 3/6~:2 | 4/9~:2 4/7~:2 | 4/9~:2 3/6~:2' },
      { name: 'The second voice', tip: 'This line sits a third below the first. Record one and play the other over it.',
        tab: '3/7~:2 3/6~:2 | 4/9~:2 4/7~:2 | 5/10~:2 5/9~:2 | 5/10~:2 5/7~:2' },
      { name: 'Walking chord tones', tip: 'Now quarter notes. Each pair belongs to the chord underneath, so you are outlining the harmony.',
        tab: '3/7:4 2/7:4 2/10:4 2/8:4 | 2/7:4 3/7:4 2/7:4 3/9:4 | 3/7:4 4/9:4 3/7:4 2/10:4 | 2/8:4 1/7:4 2/10:4 2/8:4' },
    ],
  },
  {
    id: 'bourree', title: 'Bourrée in E minor', by: 'Johann Sebastian Bach', kind: 'classic', difficulty: 'Medium',
    key: 'E', scale: 'harmonicMinor', tempo: 84, feel: 'rock',
    about: 'The top line of a lute piece from BWV 996. Its rhythm, one long and two short, and its raised 7 are the source of much of the neoclassical sound.',
    chords: '1:min 1:min+5:maj 5:maj+1:min 1:min+5:maj 5:maj+1:min',
    phrases: [
      { name: 'Pickup and climb', tip: 'The melody starts on beat 4. Count 1, 2, 3 and come in. D♯, the raised 7, leads your ear back to E.',
        tab: 'r:2. 2/5:8 2/7:8 | 2/8:4 2/7:8 2/5:8 3/8:4 2/5:8 2/7:8 | 3/4:4 3/6x:8 3/8:8 2/5:4 3/7x:8 3/5:8' },
      { name: 'The way down', tip: 'A falling scale that lands on the low root. Keep the quarter notes long and the eighths light.',
        tab: '3/4:4 4/7:8 4/5:8 4/4:4 4/5:8 4/7:8 | 3/4:8 4/7:8 4/5:8 4/4:8 5/7~:2' },
    ],
  },
]
