# AirAware 3D

A location-aware, GenAI air-quality and winter-smog assistant. The browser detects the
user's location, the server reverse-geocodes it and fetches live environmental data, and
every page works from that data. There is **no demo mode and no mock fallback**.

## Pages

| Path | What it is |
|---|---|
| `/` | Auto-detected location, live AQI gauge, pollutants, 3D city, weather, hourly trend, Gemini plan, real activity tracker |
| `/air-quality` | All pollutants, source timestamps, hourly forecast, weekly trend, health guidance, AQI scale |
| `/assistant` | Gemini chat grounded in the live readings and household profile |
| `/eco-routes` | Destination search + real walking, cycling, driving and Transitous public-transport routes |
| `/challenges` | Five actions generated from the current AQI/PM2.5/wind/weather; user-only completion |
| `/impact` | Actual local activity ledger, estimated emissions from published factors, weekly progress |
| `/settings` | Detected location and permission help, light/dark/system theme, household, alerts, sources, data clearing |

Smart Home has been removed. Navigation contains exactly the seven routes above.

## Run

```sh
bun install
bun run dev        # http://localhost:5352 (or pass --port)
bun run typecheck
bun run build      # dist/client + dist/usage_billing/index.js
```

The Cloud preview in this workspace runs the dev server on port 3000.

## How the live data works

- **Location:** browser `navigator.geolocation` → `/api/reverse-geocode` → BigDataCloud.
  If permission is denied or reverse geocoding fails, the UI explains it. Coordinates
  are shown without inventing a city name, and no other location is substituted.
- **Air + weather:** server proxies Open-Meteo's air-quality and forecast APIs. Every
  measurement is nullable. Missing values render as “Data unavailable”; the source
  observation time and staleness are shown. No demo values exist.
- **Routing:** OSM.de OSRM instances for walking/cycling/car; Transitous/MOTIS for public
  transport. Distances and durations are provider values. Missing values are shown as
  unavailable and are never replaced with straight-line estimates.
- **Emissions:** estimated only for logged trips with a real distance, using published
  average factors (solo petrol car 0.17 kg CO₂e/km; average local bus 0.103 kg
  passenger-km; carpool = car emissions ÷ occupants). They are clearly labelled estimates,
  not measured savings or city pollution changes.
- **AI:** Gemini is called server-side. The prompt uses only the supplied readings and must
  state when a value is unavailable. If `GEMINI_API_KEY` is missing, chat and the daily
  plan show a configuration error — no simulated answer is returned.

## API

| Route | Behaviour |
|---|---|
| `GET /api/health` | AI configuration + provider names |
| `GET /api/reverse-geocode?lat&lon` | BigDataCloud reverse geocoding, cached 24 h |
| `GET /api/geocode?q=` | Open-Meteo geocoding for destination search |
| `GET /api/air-quality?lat&lon&name` | Nullable live air + weather, source timestamps, staleness |
| `POST /api/routes` | Real OSRM + Transitous route plan |
| `POST /api/ai/chat` | Gemini chat (503 when no key, 502 on upstream failure) |
| `POST /api/ai/brief` | Four Gemini suggestions, no local fallback |

Rate limits are applied per client IP in the Worker isolate. Validation errors are
`400`/`422`; upstream failures are `502`; missing Gemini configuration is `503`.

## Gemini setup

1. Create a Gemini API key.
2. Store it as a **server secret** — Sites → Secrets, or `npx wrangler secret put GEMINI_API_KEY`.
3. For local development either copy `.dev.vars.example` to `.dev.vars`, or pass it through the shell:
   `GEMINI_API_KEY=… bun run dev`. `vite.config.ts` forwards `GEMINI_API_KEY`, `GEMINI_MODEL` and
   `APP_CONTACT` from the process environment into the Worker's dev bindings, so no file has to
   hold the value. `/api/health` reports `"ai": true` once the key reaches the Worker.
4. Optionally set `GEMINI_MODEL` (default `gemini-2.5-flash`) and `APP_CONTACT` for the
   routing services' User-Agent.

Never expose the key through a Vite variable or client code.

## Theme

`src/state/Theme.tsx` stores `light | dark | system` in localStorage. A first visit follows
`prefers-color-scheme`; the inline bootstrap in `index.html` applies it before paint. All
surfaces, charts and chrome use CSS tokens in `src/styles.css`, with a full light palette.

## Notes

- AQI uses the provider's US AQI value. If it is missing, it is shown as unavailable (the
  weekly chart may calculate a daily AQI from completed hourly values and labels that).
- 3D smog density responds to the reported AQI, but the city is an environmental
  visualization — not satellite/street imagery. “Cleaner view” is illustrative and does
  not claim measured pollution reduction.
- Household/profile/activity data stays in localStorage; only the profile needed for an AI
  request is sent with that request. No accounts or server activity database are used.
- Guidance is general information, not medical advice.
