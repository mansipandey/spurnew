# Spur Comment Auto-Reply (concept redesign)

A design-assignment redesign of Spur's "Comment to DM" flow. Not an official Spur product.
Data is sample content, the Shopify connection is simulated and nothing is sent.

- Design: https://www.figma.com/design/tXtVX6vvYebwTNZinK5K6g
- Stack: Next.js (static export), React, TypeScript, plain CSS, lucide-react icons

## Run

```bash
npm install
npm run dev
```

Checks: `npm test`, `npm run typecheck`, `npm run build` (output in `out/`).
For GitHub Pages, build with `BASE_PATH=/your-repo-name`.

## Layout

- `src/app/`: one route per screen (`/`, `/products`, `/pick`, `/review`, `/posts`, `/add`, `/settings`)
- `src/components/`: shared UI; `settings/` holds the four settings sections
- `src/lib/`: types, sample data, the state reducer and its tests
- `src/styles/`: design tokens and styles
- `reference/prototype.html`: the original single-file prototype

State lives in memory, so reloading the page restarts the demo.
