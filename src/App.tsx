import { useCallback, useMemo, useState } from 'react'
import { KeyScalePicker } from './components/KeyScalePicker'
import { Chords } from './screens/Chords'
import { Learn } from './screens/Learn'
import { Licks } from './screens/Licks'
import { Solos } from './screens/Solos'
import { Scales } from './screens/Scales'
import { AppContext, DEFAULTS, type Screen, type Settings } from './state'
import { player } from './audio/engine'
import { progressionsFor } from './data/progressions'

const TABS: [Screen, string][] = [['solos', 'Solos'], ['scales', 'Scales'], ['licks', 'Licks'], ['chords', 'Chords'], ['learn', 'Learn']]

export function App() {
  const [screen, setScreen] = useState<Screen>('solos')
  const [settings, setSettings] = useState<Settings>(DEFAULTS)
  const set = useCallback((patch: Partial<Settings>) => setSettings((s) => {
    const next = { ...s, ...patch }
    // Keep the backing only while it suits the scale.
    if (next.backing && !progressionsFor(next.scaleId).some((p) => p.id === next.backing)) next.backing = ''
    return next
  }), [])
  const go = useCallback((to: Screen) => {
    player.stop()
    setScreen(to)
    window.scrollTo(0, 0)
  }, [])
  const app = useMemo(() => ({ settings, set, go }), [settings, set, go])

  return (
    <AppContext value={app}>
      <header className="top">
        <div className="top-row">
          <h1>Metal Guitar</h1>
          <nav aria-label="Main">
            {TABS.map(([id, name]) => (
              <button key={id} aria-current={screen === id ? 'page' : undefined} onClick={() => go(id)}>{name}</button>
            ))}
          </nav>
        </div>
        {screen !== 'learn' && screen !== 'solos' && <KeyScalePicker />}
      </header>
      <main>
        {screen === 'solos' && <Solos />}
        {screen === 'scales' && <Scales />}
        {screen === 'licks' && <Licks />}
        {screen === 'chords' && <Chords />}
        {screen === 'learn' && <Learn />}
      </main>
    </AppContext>
  )
}
