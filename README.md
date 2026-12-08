# Aurora Sight 2.0

Can you see the aurora from the UK tonight? Aurora Sight shows the current aurora alert level from [AuroraWatch UK](https://aurorawatch.lancs.ac.uk/) in plain English, with where in the UK it might be visible, recent geomagnetic activity, and a guide for beginners and keen sky watchers.

This is a ground-up redesign of the original MERN-stack Aurora Sight.

## Screens

| Screen       | What it does                                                                                               |
| ------------ | ---------------------------------------------------------------------------------------------------------- |
| **Tonight**  | One clear verdict, region guidance by eye and by camera, recent activity, and a warning if data is delayed |
| **Activity** | An accessible chart of hourly readings, with simple and detailed views                                     |
| **Stations** | The magnetometer networks behind the data                                                                  |
| **Guide**    | What the colours mean, how to see the aurora, a glossary and FAQ, plus settings and credits                |

Settings include light/dark/system appearance, larger text and a red night-vision palette.

## Data

Data comes from the AuroraWatch UK API. The app proxies it through its own route handlers (`/api/status`, `/api/activity`, `/api/status-descriptions`, `/api/stations`), which parse the XML to JSON and cache it.

- API 0.2 provides the live status and activity.
- API 0.3.0 is a frozen snapshot with static data (status descriptions, networks and stations). It has no live endpoints.

The live status is a single magnetometer reading (Sumburgh Head, Shetland), not a nationwide measurement. This app is independent and not affiliated with AuroraWatch UK or Lancaster University.

## Tech

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, TanStack Query, Radix primitives, Lucide icons, Vitest.

## Getting started

```bash
npm install
cp .env.example .env   # optional, every variable has a default
npm run dev
```

| Script                   | Purpose                                                  |
| ------------------------ | -------------------------------------------------------- |
| `npm run dev`            | Start the dev server (`/design` shows the design system) |
| `npm run build`          | Production build                                         |
| `npm run checks`         | Format check, lint, type-check and tests                 |
| `npm run check-contrast` | Audit colour contrast for light, dark and night modes    |

## Licence

MIT. See [LICENSE](LICENSE).
