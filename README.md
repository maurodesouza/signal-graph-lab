# Signal Graph Lab (experimental)

A personal laboratory exploring how to make components communicate with each other through events **without either side knowing about the other**. The idea is validated through a widget dashboard where you can create, configure, and wire components together via signal channels.

## Overview

This repository is a personal laboratory to experiment with decoupled, event-driven component communication. The core question it tries to answer is:

> How can component A send a message to component B when neither knows the other exists?

To answer that, the project introduces a **signal graph** — a dashboard where widgets emit and receive typed signals through named channels. Widgets never import or reference each other; they only declare what they `emits` and what they `receives`, and the graph routes payloads between them at runtime.

Under the hood, all application actions flow through a centralized, framework-agnostic command system so that components stay fully decoupled. That system is developed and documented in a separate lab: [**commands-lab**](https://github.com/maurodesouza/commands-lab). This repo focuses on the component-communication experiment itself, not the command API.

This is not a package or product. It's a playground to evaluate API designs, ergonomics, and pitfalls.

## The simulation

The lab is demonstrated through a dashboard built from composable **widgets**. Each widget is self-contained and declares its contract:

- `emits` — the signals it can send, each with an optional config schema (e.g. an `increment` widget emits an `increment: number` signal with a `step` config).
- `receives` — the signals it can listen to, each with an optional config schema (e.g. a `counter` widget receives `increment` with a `multiplier` config).
- `on` — one typed handler per received signal, operating only on the widget's own `state` and the per-binding `config`.

Widgets never reference each other. Instead, the user wires them together by opening **channels**: when a widget enables an emitter, a channel is created for `widgetId:signal`; other widgets can then subscribe to that channel. When a signal is dispatched, the graph forwards the payload to every subscribed target, invoking each target's handler with its own receive config.

```
[Increment] --increment--> channel(increment) --+--> [Counter]  (multiplier: 2)
                                                +--> [Chart]    (renders the value)
```

Built-in widgets include `counter`, `increment`, `decrement`, `multiply`, `divide`, `round`, and `chart` — enough to assemble small data-flow graphs and observe how a value produced in one place propagates to completely decoupled consumers.

## Architecture

### Widgets (`src/components/widgets/`)

Each widget is a folder with a `*-definition.tsx` (its typed contract + handlers) and a render component. Definitions use module augmentation to register their signals on the global `Signals` interface, so the payload type of a signal is declared exactly once by the emitter and inferred for free on the receiver side.

### Signal graph store (`src/stores/signal-graph-store.ts`)

A MobX store holding the widget instances, the channel map, and the active widget. Widgets reactively read their own slice; the graph mutates channels and forwards payloads between emitters and receivers.

### Handles (`src/components/handles/`)

Thin adapters that connect the command system to the application logic. `SignalGraphHandle` owns the graph behavior (adding widgets, toggling emitters/channels, updating configs, routing signals), while `DrawerHandle` owns the side drawer. UI rendering stays out of handles — they only react to dispatched actions and update the store.

### Command system

The underlying command/dispatch layer that keeps components decoupled is developed and documented in [**commands-lab**](https://github.com/maurodesouza/commands-lab). See that repo for the API design, transitions, instance registry, and rationale.

## Getting started

```bash
pnpm install
pnpm dev
```

Then open the printed local URL. Add widgets from the form, enable an emitter on one, subscribe a receiver to its channel, and trigger the emitter to watch the payload propagate through the graph.

## Scripts

```bash
pnpm dev       # start the dev server (port 3000)
pnpm build     # production build (SPA mode + postbuild for GitHub Pages)
pnpm preview   # preview the production build
pnpm lint      # lint with Biome
pnpm format    # format with Biome
pnpm check     # lint + format check
```

## Deployment (GitHub Pages)

The app is configured for static hosting on GitHub Pages at
`https://maurodesouza.github.io/signal-graph-lab/`.

- **SPA mode**: `vite.config.ts` enables TanStack Start's SPA mode
  (`spa: { enabled: true }`), which builds a static `_shell.html` instead of an
  SSR server.
- **Base path**: `base: '/signal-graph-lab/'` prefixes all asset URLs, and
  `router: { basepath: '/signal-graph-lab' }` sets `TSS_ROUTER_BASEPATH` so the
  router knows it's mounted at a subpath.
- **Postbuild**: `scripts/prepare-pages.mjs` copies `_shell.html` to
  `index.html` (GitHub Pages entry point) and `404.html` (SPA fallback for
  direct access / refresh on client-side routes).
- **CI/CD**: `.github/workflows/deploy.yml` builds and deploys automatically on
  every push to `main`.

### One-time setup

Before the first deployment, enable Pages in the repo settings:

1. Go to **Settings → Pages**.
2. Under **Build and deployment → Source**, select **GitHub Actions**.

No further configuration is needed — the workflow handles the rest.

## Tech stack

- [TanStack Start](https://tanstack.com/start) + [TanStack Router](https://tanstack.com/router) (file-based routing)
- [React 19](https://react.dev)
- [MobX](https://mobx.js.org) for observable state
- [Tailwind CSS v4](https://tailwindcss.com) for styling
- [Biome](https://biomejs.dev) for linting and formatting
- [RJSF](https://rjsf-team.github.io/react-jsonschema-form/) for schema-driven widget config forms
- [ECharts](https://echarts.apache.org) for the chart widget

## Status

This is not a package or product. It's a playground to evaluate API designs, ergonomics, and pitfalls around event-driven component communication.
