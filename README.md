# Golf Irrigation JSON Builder

Static React app that builds and edits irrigation controller backup JSON for golf courses.

## What it does

- Supports **New from scratch** mode:
  - enter hole count
  - zones per tee, fairway, and green
  - grouping mode: `byHole`, `byArea`, `byHoleAndArea`
- Supports **Load existing backup** mode:
  - imports a controller backup JSON file
  - edits only `we::stationGroup`, `we::pipe`, `io`, `lu`, `we::station`
  - preserves all non-editable data on export
- Uses schema-driven editing from each section's `fields` array.

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Deploy

Any static host works (Netlify, GitHub Pages, Vercel static export, etc.). Deploy the build output from `dist/`.
