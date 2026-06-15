# Tử Vi Đẩu Số — Xem Lá Số Tử Vi

A complete Vietnamese horoscope (Tử Vi Đẩu Số) website that calculates and interprets anyone's chart using their birth date, time, and gender.

## Run & Operate

- `pnpm --filter @workspace/tu-vi run dev` — run the Tử Vi web app (port varies)
- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React 18 + Vite + TailwindCSS
- Animation: Framer Motion
- Horoscope calculation: `iztro` + `lunar-javascript`
- Routing: wouter

## Where things live

- `artifacts/tu-vi/` — the Tử Vi horoscope web app
- `artifacts/tu-vi/src/lib/ziwei/` — core algorithm files (types, constants, algorithm)
  - `algorithm.ts` — chart generation using iztro
  - `constants.ts` — Chinese/Vietnamese translations for stars, palaces, si-hua
  - `types.ts` — TypeScript types for the chart
- `artifacts/tu-vi/src/pages/` — app pages (landing + results)
- `artifacts/tu-vi/src/components/` — shared components

## Architecture decisions

- Frontend-only: all chart calculations run client-side via `iztro` — no backend needed
- Vietnamese translations are in `constants.ts` — the algorithm uses Chinese internally (iztro standard) and the UI maps to Vietnamese at render time
- The chart uses a 4×4 CSS grid: 12 palace cells around the border, 2×2 center info area
- State passed from form to results via React context/localStorage

## Product

- Landing page with intro to Tử Vi and a birth form
- Results page showing the full 12-palace Tử Vi chart with all stars
- Si-hua (四化 Tứ Hóa) markers: Hóa Lộc, Hóa Quyền, Hóa Khoa, Hóa Kỵ
- Da Xian (大限 Đại Hạn) — current decade highlighting
- Star interpretation tabs: Tổng quan, Tình duyên, Sự nghiệp, Tài lộc, Sức khỏe
- Full Vietnamese language interface

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- The `iztro` library uses Chinese internally; always translate to Vietnamese at render time using STAR_NAMES_VN and PALACE_NAMES_VN from constants.ts
- The hour (giờ) input is 0-11 (branch index), not clock hours
- After any change to the algorithm files, typecheck with `pnpm --filter @workspace/tu-vi run typecheck`

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
