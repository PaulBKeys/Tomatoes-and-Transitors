# Tomatoes & Transistors — Workspace Setup

This file keeps project preferences and workspace context ready for future Antigravity sessions.

## Project Identity & Endpoints
- **Site Name:** Tomatoes & Transistors (`https://tomatoesandtransistors.com/`)
- **Owner:** Paul Keys (`PaulBKeys`)
- **GitHub Repository:** `https://github.com/PaulBKeys/Tomatoes-and-Transistors` (GitHub Pages from `main` branch)
- **Cloudflare Worker (PATCH AI):** `patch-agent` (`https://patch-agent.ashtreyhead.workers.dev/`)
- **Direct Contact Email:** `ashtreyhead@gmail.com` (keep as-is — OG 2006 email!)

## Design System & UX Guardrails
- **Core Stack:** Zero-framework static site (`index.html`, `css/style.css`, `js/main.js`). Keep dependencies at zero.
- **Typography:** `Teko` (hero display), `IBM Plex Sans` (UI/body), `IBM Plex Mono` (telemetry/headers/buttons). Avoid sub-10px mono labels so Windows rendering stays crisp.
- **Button Language:** Globalized razor-sharp hardware rectangles (`--radius-btn: 2px`) with `1px` machined hairline borders across all surfaces, drawers, and modals. No rounded pill buttons.
- **Layout Structure:**
  - Full-bleed sticky top command bar + fixed bottom YouTube audio dock.
  - Band 1: Pure Hero banner (no extra CTA buttons over hero artwork; static non-clickable identity strip since `FULL BIO ↗` lives on Capabilities) + dedicated Live Ambient Feed window.
  - Band 2: 3-column portfolio row (`WORKBENCH // FEATURED`, standalone `NET LAB // TOPOLOGY`, `CAPABILITIES`).
  - Band 3: Live Git & Network Telemetry + 4-tab Archives/Culture Hub (`ART`, `CMA`, `GROW`, `TECH`).
  - Single closing `OPEN TO WORK` contact bar above the bottom dock (avoid redundant contact buttons).

## Local Live Preview
- Node.js and Python are not required; use a lightweight local PowerShell `HttpListener` live-reload server on `http://localhost:8080/` (localhost-only, read-only `GET`/`HEAD`, blocking dotfiles like `.git`) when previewing edits live.
- Useful tabs to open side-by-side in Antigravity:
  1. Live preview: `http://localhost:8080/`
  2. GitHub repo: `https://github.com/PaulBKeys/Tomatoes-and-Transistors`
  3. Cloudflare Workers dashboard: `https://dash.cloudflare.com/` (`patch-agent`)

## Google Drive Backups
- **Active repo stays local** (`c:\Users\ashtr\Desktop\Project\Tomatoes-And-Transistors`) so `.git` never hits cloud-sync conflicts; old unused local assets live in `c:\Users\ashtr\Desktop\Project\Tomatoes-And-Transistors-Archive`.
- **Drive Backup Folder:** `Tomatoes & Transistors Backups` (Folder ID: `1uRsGZb39BDPrKpzwUOhyJrYheLDXKLwW`) on `ashtreyhead@gmail.com`.
- **Backup Workflow:** After major edits or on request ("back it up to Drive"), zip the entire project excluding `.git` as `Tomatoes-and-Transistors_V<version>_<YYYY-MM-DD>.zip` in scratch and upload via `gdrive mutate upload <zip> --parent 1uRsGZb39BDPrKpzwUOhyJrYheLDXKLwW`.

