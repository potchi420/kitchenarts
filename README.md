# KitchenArts — Industrial Kitchen Planner

Two pages: a showcase landing (`/`) and a 3D kitchen builder (`/builder`).

## Stack

React + Vite + Tailwind v4 + Three.js (`@react-three/fiber`, `@react-three/drei`), `zustand` for state, `react-router-dom` for routes.

## Run

```sh
npm install
npm run dev      # http://localhost:5173
npm run build    # production bundle in dist/
npm run preview  # serve the bundle locally
```

## Builder

- 8 procedural stainless models (no external assets): work table, sink table, upright freezer, gas range, convection oven, canopy hood, shelf rack, cold prep counter.
- Default 6 × 6 m room, adjustable 3–10 m per axis. 0.5 m planning grid.
- Click catalog card (or the unit) to add/select. Drag on the floor to move, slider or ±15/45/90° buttons to rotate, arrow pad for 10 cm nudges. Delete key or Remove button deletes.
- Overlap pairs get a red ring + label. Layout persists to `localStorage`.
- Export PNG (top or 3D view), copy parts list with line total to clipboard.

## Notes

- Equipment data lives in `src/data/equipment.js` (dims in meters, prices).
- 3D models in `src/components/three/EquipmentModel.jsx` are procedural PBR — swap `ModelForType` for GLB imports later without touching the builder logic.
- The 3D bundle is lazy-split off the landing route.
