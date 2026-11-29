<div align="center">
# 🌫️ AirAware 3D
 
### Breathe smarter. See your city's air in three dimensions.
 
**A location-aware, GenAI-powered air-quality and winter-smog assistant with a live 3D city simulation.**
 
[![Live Demo](https://img.shields.io/badge/🚀_Live_Demo-Open_App-00c2a8?style=for-the-badge)](https://urban-air-quality-assist-9rfnui.freebuff.site/)
 
![Live data](https://img.shields.io/badge/Data-100%25_Live-2ea44f?style=flat-square)
![No mock data](https://img.shields.io/badge/Demo_Mode-None-critical?style=flat-square)
![AI](https://img.shields.io/badge/AI-Gemini-4285F4?style=flat-square)
![Runtime](https://img.shields.io/badge/Runtime-Bun_+_Vite-f9a825?style=flat-square)
![Edge](https://img.shields.io/badge/Deploy-Cloudflare_Worker-f38020?style=flat-square)
![Theme](https://img.shields.io/badge/Theme-Light_·_Dark_·_System-8e44ad?style=flat-square)
 
**🔗 Live deployment → [urban-air-quality-assist-9rfnui.freebuff.site](https://urban-air-quality-assist-9rfnui.freebuff.site/)**
 
</div>
--

## 🌍 About the Project

**AirAware 3D** is a location-aware, GenAI-powered environmental assistant designed to help families and communities navigate winter smog and urban air pollution.

Instead of asking users to manually enter their location, the application requests browser location permission, identifies the area, and retrieves available real-time environmental information. Its interactive 3D city visualization, air-quality dashboard, AI guidance, eco-route planning and sustainability challenges bring environmental data and practical everyday actions together.

> **No demo data or mock fallback is used.** If a reading or service is unavailable, the application reports that it is unavailable instead of inventing a value.

## ✨ Key Features

### 🏙️ Interactive 3D City
- Animated 3D cityscape with buildings, roads, vehicles, trees and atmospheric effects.
- Smog visualization responds to the available AQI data.
- Interactive camera controls for exploring the city.
- An illustrative cleaner-view mode to visualize environmental progress.
- The 3D scene is a visualization—not satellite imagery or a measurement of street-level pollution.

### 📍 Automatic Location Detection
- Uses the browser's Geolocation permission.
- Reverse-geocodes the detected coordinates into a place name when possible.
- Displays location permission and detection errors clearly.
- Does not silently substitute a different location if location access fails.

### 🌡️ Live Air Quality & Weather
- AQI and available pollutant measurements.
- PM2.5, PM10 and other available pollutants.
- Weather and forecast information.
- Source observation timestamps and stale-data indicators.
- Missing readings are displayed as **Data unavailable**.

### 🤖 GenAI Air Quality Assistant
- AI chat powered by Gemini.
- Recommendations grounded in available live environmental readings and household preferences.
- Daily guidance for pollution-aware routines, outdoor activities and sustainable choices.
- Explains why recommendations matter.
- Does not simulate an AI answer when the Gemini configuration is unavailable.

### 🚲 Eco Routes
- Destination search.
- Walking, cycling and driving route options.
- Public transport routes where the service supports them.
- Route distances and durations are provider-sourced.
- No fabricated routes or straight-line distance substitutes.

### 🌱 Green Challenges
- Daily actions informed by available AQI, PM2.5, wind and weather conditions.
- User-controlled completion tracking.
- Progress is personal and stored locally.

### 📊 Impact Dashboard
- Tracks recorded sustainable activities.
- Estimates emissions associated with logged trips using published average factors.
- Weekly progress view.
- Estimated emissions are clearly distinguished from measured pollution reductions.

### 🌓 Dark, Light & System Themes
- Dark mode, light mode and system preference.
- Theme preference persists locally.
- Interface surfaces, charts and navigation adapt to the selected theme.

---

## 🧭 Application Pages

| Page | Description |
|---|---|
| **Overview (`/`)** | Automatically detected location, live AQI gauge, pollutants, 3D city, weather, hourly trend, Gemini daily plan and activity tracker. |
| **Air Quality (`/air-quality`)** | Available pollutant readings, source timestamps, hourly forecast, weekly trend, health guidance and AQI scale. |
| **AI Assistant (`/assistant`)** | Gemini chat grounded in available live readings and household profile. |
| **Eco Routes (`/eco-routes`)** | Destination search and real walking, cycling, driving and supported public transport routes. |
| **Challenges (`/challenges`)** | Daily sustainable actions and personal completion tracking. |
| **Impact (`/impact`)** | Activity ledger, estimated emissions and weekly progress. |
| **Settings (`/settings`)** | Location and permission help, theme, household preferences, alerts, sources and local data clearing. |

> Smart Home functionality has intentionally been removed.

---

## 🖼️ Experience & Design

AirAware 3D combines a modern environmental dashboard with an interactive 3D simulation.

- Futuristic dashboard interface.
- Interactive animated city scene.
- Environmental data cards and charts.
- Responsive layout.
- Dark, light and system themes.
- Accessible error, loading and unavailable-data states.

---

## 🛠️ Tech Stack

| Technology / Service | Role |
|---|---|
| **React** | Application UI |
| **Vite** | Development and build tooling |
| **TypeScript** | Type-safe development |
| **Tailwind CSS** | Styling and layout |
| **Three.js** | 3D rendering |
| **React Three Fiber** | Three.js integration with React |
| **Framer Motion** | UI animation |
| **Cloudflare Workers** | Server-side API execution and deployment architecture |
| **Gemini API** | GenAI chat and daily recommendations |
| **Open-Meteo** | Air-quality and weather/forecast data |
| **BigDataCloud** | Reverse geocoding |
| **OSRM** | Route services for supported modes |
| **Transitous / MOTIS** | Public transport route planning |
| **OpenStreetMap ecosystem** | Routing-related infrastructure |
| **localStorage** | Local theme, household/profile and activity preferences |

---

## 🔄 How It Works

```mermaid
flowchart TD
    A[Browser requests location permission] --> B[Geolocation coordinates]
    B --> C[Reverse geocoding]
    C --> D[Live air-quality and weather services]
    D --> E[AirAware dashboard and 3D visualization]
    E --> F[Gemini AI recommendations]
    E --> G[Eco-route planning]
    E --> H[Daily challenges and activity tracking]
    H --> I[Impact estimates and progress]
```

---

## 🌐 Data Sources & Transparency

AirAware 3D retrieves information from external services. Availability, coverage and freshness depend on the providers and location.

| Data | Service |
|---|---|
| Reverse geocoding | [BigDataCloud](https://www.bigdatacloud.com/) |
| Air quality and forecast data | [Open-Meteo](https://open-meteo.com/) |
| Walking, cycling and driving routes | OSRM routing services |
| Public transport routes | [Transitous](https://transitous.org/) / MOTIS |
| AI recommendations | [Google Gemini](https://ai.google.dev/) |

### Data Integrity Principles
- No demo or mock readings are used.
- Missing measurements remain unavailable; they are not invented.
- Source timestamps and data freshness are shown where available.
- Route distance and duration are provider values.
- Emissions figures are estimates based on published factors—not direct measurements.
- The 3D city is an environmental visualization, not a real-time street image.
- Air quality guidance is general information and not medical advice.

---

## 🔐 Privacy & Security

- Location access is requested through the browser permission system.
- Location is used to retrieve relevant local information.
- Household, profile and activity data are stored in the browser's `localStorage`; no user accounts or server-side activity database are used in the described application.
- Only the profile details needed for an AI request are sent with that request.
- Gemini is called from the server-side API.
- API credentials must be stored as server-side secrets—not exposed in frontend code or public repositories.

Please review the deployment environment, provider privacy policies and API-secret configuration before using the application with sensitive information.

---

## 🚀 Run Locally

### Prerequisites
- [Bun](https://bun.sh/) installed.
- A Gemini API key for AI chat and daily recommendations.

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd <your-project-directory>
```

### 2. Install dependencies

```bash
bun install
```

### 3. Configure Gemini

Create a Gemini API key through [Google AI Studio](https://aistudio.google.com/apikey).

Configure it as a **server-side secret**. For local development, you can use `.dev.vars` or pass the environment variable through your shell, depending on your setup.

Example `.dev.vars` file:

```dotenv
GEMINI_API_KEY=your_actual_key_here
# Optional:
GEMINI_MODEL=gemini-2.5-flash
APP_CONTACT=your_contact_or_project_url
```

- Do not commit `.dev.vars`.
- Never expose the key through client-side code or Vite client variables.
- `.dev.vars.example` is provided as a template; use your own secret value locally.

### 4. Start the development server

```bash
bun run dev
```

The README's configured local default is `http://localhost:5352`. Your tooling may choose or override a port.

### 5. Type-check

```bash
bun run typecheck
```

### 6. Build

```bash
bun run build
```

The build output is generated for the configured Cloudflare/Vite architecture.

---

## 🔌 API Endpoints

| Endpoint | Method | Purpose |
|---|---|---|
| `/api/health` | `GET` | Reports AI configuration and provider information. |
| `/api/reverse-geocode?lat&lon` | `GET` | Reverse geocodes coordinates; cached response. |
| `/api/geocode?q=` | `GET` | Destination search using geocoding service. |
| `/api/air-quality?lat&lon&name` | `GET` | Available air-quality and weather readings, timestamps and freshness. |
| `/api/routes` | `POST` | Requests supported route options. |
| `/api/ai/chat` | `POST` | Gemini chat endpoint. |
| `/api/ai/brief` | `POST` | Gemini-generated daily suggestions. |

API requests may return validation errors, upstream errors or configuration errors when services are unavailable.

---

## 🌱 Emissions Estimation

The Impact Dashboard uses estimates for recorded trips where a real distance is available.

The documented average factors include:
- Solo petrol car: **0.17 kg CO₂e/km**
- Average local bus: **0.103 kg CO₂e/passenger-km**
- Carpool estimates: car emissions divided by the number of occupants

These values are estimates based on average factors. They are not measured emissions from an individual vehicle or proof of a city-wide air-pollution reduction.

---

## 📌 Limitations

- Data availability and resolution vary by location and provider.
- The application requires browser location permission for automatic location-based functionality.
- AI features require a valid Gemini API configuration.
- Route coverage varies by provider and region.
- Emissions calculations are estimates.
- The 3D city is a visualization and should not be interpreted as measured street-level pollution.
- Guidance is informational and is not a substitute for official health or emergency guidance.

---

## 🎯 Project Goal

AirAware 3D aims to make air-quality information easier to understand and turn it into practical daily decisions through real data, personalized AI guidance and an interactive 3D city experience.

**From pollution data to everyday action.**

---

## 🔗 Live Demo

**Try AirAware 3D:** https://urban-air-quality-assist-9rfnui.freebuff.site/

---

<p align="center">
  <strong>🌿 Breathe smarter. Move sustainably. Stay informed.</strong>
</p>
