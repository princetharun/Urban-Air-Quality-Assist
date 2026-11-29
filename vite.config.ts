import { cloudflare } from '@cloudflare/vite-plugin'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

/*
  The Worker reads its credentials from its own server environment (`c.env`).
  In development that environment comes from wrangler `vars`, `.dev.vars` and —
  only when handed over explicitly — the shell environment. Forwarding the names
  below lets `GEMINI_API_KEY=… bun run dev` enable the real Gemini endpoints on
  the AI Assistant page without the key ever being written into a file or the
  client bundle. Production reads the same names from the platform secret store.
*/
const forwarded = ['GEMINI_API_KEY', 'GEMINI_MODEL', 'APP_CONTACT'] as const

const shellVars: Record<string, string> = {}
const shellEnv = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env ?? {}
for (const name of forwarded) {
  const value = shellEnv[name]?.trim()
  if (value) shellVars[name] = value
}

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    cloudflare({
      config: (config) => ({ vars: { ...(config.vars ?? {}), ...shellVars } }),
    }),
  ],
  server: { port: 5352, strictPort: false },
})
