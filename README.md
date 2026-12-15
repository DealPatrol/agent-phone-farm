# Agent Phone Farm

Open-source, agent-automated cloud phone farm. Self-hosted Redroid + Hydra backend with MCP for full AI agent control of isolated Android devices, proxies, warm-up, and posting.

Free alternative to commercial device farms like GeeLark and DeviceFarm.

## Quick Start (Tonight)

1. Deploy this dashboard (Vercel button or `npm run dev`)
2. Use the dashboard immediately with mock devices
3. Connect a real backend later (Redroid/Hydra or GeeLark API)

## Features
- Device grid with status, proxy, uptime
- One-click start/stop
- Proxy assignment
- AI automation / warm-up panel
- Agent-ready (MCP hooks)

## Stack
- Next.js 15 + React 19 + Tailwind
- Ready for Redroid + Hydra or any ADB/MCP backend

## Self-Hosted Backend (Optional)
See docs/ for Redroid + Hydra setup. The dashboard works standalone tonight.
