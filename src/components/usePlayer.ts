import { useCallback, useEffect, useState, useSyncExternalStore } from 'react'
import { player } from '../audio/engine'
import { swingTick } from '../audio/layers'
import { TICKS, type LickNote } from '../theory/lick'

export const usePlaying = () => useSyncExternalStore(player.subscribe, player.isPlaying)

/**
 * Follows playback on the audio clock. `pick` turns the current beat into a small value
 * (such as a note index), so the screen redraws only when that value changes.
 */
export function usePlayhead<T extends string | number>(pick: (beat: number) => T, idle: T): T {
  const playing = usePlaying()
  const [value, setValue] = useState(idle)
  useEffect(() => {
    if (!playing) return
    let frame = 0
    const loop = () => {
      const beat = player.beat()
      setValue(beat < 0 ? idle : pick(beat))
      frame = requestAnimationFrame(loop)
    }
    loop()
    return () => cancelAnimationFrame(frame)
  }, [playing, pick, idle])
  return playing ? value : idle
}

/** The start tick of the lick note sounding now, or -1. */
export function useActiveTick(notes: LickNote[], ticks: number, swing?: boolean): number {
  const pick = useCallback((beat: number) => {
    const now = (beat % (ticks / TICKS)) * TICKS + 1e-3
    const n = notes.findLast((x) => swingTick(x.tick, swing) <= now)
    return n && swingTick(n.tick + n.ticks, swing) > now ? n.tick : -1
  }, [notes, ticks, swing])
  return usePlayhead(pick, -1)
}
