# Kjellemo Bil – nettside

Built from the Claude Design handoff (`../project/Kjellemo Bil.dc.html`). Vite + React + TypeScript, plain CSS.

```bash
npm install
npm run dev      # local dev server
npm run build    # static output in dist/ (relative paths, deployable anywhere)
```

- Content lives in `src/data/` (`site.ts` = contact, perks, booking chips; `services.ts` = the nine services).
- Opening status in the top bar is computed in Europe/Oslo time and refreshes every minute.
- UI only, no backend: the booking form validates and shows the confirmation locally; nothing is sent.
- `npm run build:single` makes one self-contained `dist-single/index.html` (images inlined) that can be opened directly or sent to the client.- Service photos: put an image named after the service's `slug` in `src/assets/tjenester/`
  (`service`, `eu-kontroll`, `reparasjon`, `feilsoking`, `klimaanlegg`, `hjulstilling`, `dekk`, `montering`, `bilpleie`;
  `.jpg`, `.png` or `.webp`). It appears at the top of that service when opened. Services without a photo show none.
