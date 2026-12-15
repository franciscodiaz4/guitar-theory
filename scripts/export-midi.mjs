// Writes a backing track and a full version of every solo to public/midi. Run with `pnpm midi`.
import { mkdirSync, writeFileSync } from 'node:fs'
import { createServer } from 'vite'

// No config and no dependency cache, so this never disturbs a running `pnpm dev`.
const server = await createServer({
  configFile: false, cacheDir: 'node_modules/.vite-midi', optimizeDeps: { noDiscovery: true },
  server: { middlewareMode: true, ws: false, watch: null }, appType: 'custom', logLevel: 'error',
})
const { SOLOS } = await server.ssrLoadModule('/src/data/solos/index.ts')
const { soloMidi } = await server.ssrLoadModule('/src/midi/solo.ts')
mkdirSync('public/midi', { recursive: true })
for (const solo of SOLOS)
  for (const lead of [false, true]) {
    const name = `public/midi/${solo.id}-${lead ? 'with-lead' : 'backing'}.mid`
    writeFileSync(name, soloMidi(solo, lead))
    console.log(name)
  }
await server.close()
