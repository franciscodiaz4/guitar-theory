# Metal Guitar

A local app for learning heavy metal and neoclassical soloing, with the scales, chords and theory behind it.

## Start

```sh
pnpm install   # first time only
pnpm dev       # opens the app in your browser
```

Press Ctrl+C in the terminal to stop it. After the first install it works offline.

Space starts and stops playback, unless a button or control has focus.

## MIDI files

Backing tracks for every practice solo are in `public/midi/`, with and without lead guitar. They open in any music software. Load your own under Solos, Your MIDI files.

## Change things

- **Solos:** `src/data/solos/`. Run `pnpm midi` after editing to rebuild the MIDI files.
- **Three-notes-per-string solos:** `src/data/drills.ts`, written as finger patterns that fit any key and scale.
- **Songs to aim for:** `src/data/songs.ts`
- **Licks:** `src/data/licks/`, one file per scale, always written with the root on A. The tab shorthand is explained in `src/theory/lick.ts`.
- **Backing progressions:** `src/data/progressions.ts`
- **Lessons:** `src/lessons/`

Run `pnpm test` after editing. It checks that every lick stays in its scale, fills whole bars and fits the neck in all 12 keys.
