# Tomatoes & Transistors

**Live Site:** [tomatoesandtransistors.com](https://tomatoesandtransistors.com/)

Welcome to the source code for **Tomatoes & Transistors**—the personal workshop, networking lab showcase, and zero-framework web dashboard of **Paul Keys**.

I started tinkering with computers back in the 1980s (soldering a keyboard onto a Sinclair ZX81, writing GW-BASIC and Pascal), worked on fighter jet avionics in the early '90s, spent 15 years turning wrenches as a diesel mechanic, and repaired hardware at Zebra Technologies before returning to college full-time for Networking at Dyersburg State Community College. This site brings my hardware, networking, web development, digital art, and indoor gardening worlds together under one roof.

## What's Under the Hood
Zero frameworks and zero build steps—built cleanly in vanilla HTML, CSS, and JavaScript:

- **3-Band Hardware-Bench Layout:** Full-bleed sticky command bar, fixed bottom YouTube audio dock, dark/light themes, crisp `IBM Plex Sans` / `IBM Plex Mono` / `Teko` typography, and unified sharp rectangular hardware controls.
- **Live Ambient Feed:** Dedicated looping 4-node workshop CRT video bay with direct `01–04` node switching and swipe/modal inspection.
- **Projects, Home Net Lab & Capabilities:** Case study gallery for the dashboard, interactive managed-switch/VLAN home lab specs modal, printable privacy-safe web resume (`resume.html`), and a concise Networking/Hardware/Web capability overview.
- **Live GitHub & Network Telemetry:** Real-time GitHub commit/language telemetry via the GitHub REST API alongside an on-demand visitor WAN IP lookup, live Cloudflare Edge latency sparkline, and download throughput tester.
- **PATCH Edge AI Drawer:** Side-docked workshop assistant combining instant local gardening & networking notes with a serverless Cloudflare Worker (`patch-agent`).
- **Archives & Reading Hub:** 4-tab switcher featuring 28 archived early-2000s Terragen/Bryce/Apophysis renders, Cleveland Museum of Art CC0 Open Access pieces, and live Grow & Tech RSS feeds.

## Project Structure
```text
├── index.html                           # Main page, semantic bands, PATCH drawer & modals
├── resume.html                          # Printable, privacy-safe public web resume
├── css/
│   └── style.css                        # Design tokens, dark/light themes & responsive grid
├── js/
│   └── main.js                          # Telemetry APIs, PATCH client, audio deck & UI state
├── media/                               # 4 ambient workshop loop MP4 videos
├── images/
│   ├── site/                            # Hero banner, bio portraits & PATCH avatar
│   ├── projects/                        # Workbench case-study & DevTools screenshots
│   ├── feeds/                           # Fallback artwork for Grow & Tech RSS cards
│   └── art/                             # 28 archived Terragen / Bryce / Apophysis pieces
├── CNAME                                # Custom domain for GitHub Pages
├── site.webmanifest + favicons          # Root browser/PWA icons
├── AGENTS.md                            # Antigravity workspace preferences & guardrails
└── Tomatoes-and-Transistors.code-workspace
```

---
*Built by Paul Keys — Open to IT, Networking, Hardware Support, and Technical QA roles.*
