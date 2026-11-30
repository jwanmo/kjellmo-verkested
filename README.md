# Kjellemo Bil – nettside

Built from the Claude Design handoff (`../project/Kjellemo Bil.dc.html`). Vite + React + TypeScript, plain CSS.

```bash
npm install
npm run dev      # local dev server
npm run build    # static output in dist/ (relative paths, deployable anywhere)
```

- Content lives in `src/data/` (`site.ts` = contact, perks, booking chips; `services.ts` = the nine services).
- Opening status in the top bar is computed in Europe/Oslo time and refreshes every minute.
- Booking form: set `VITE_BOOKING_ENDPOINT` to POST requests as JSON
  (`{ plate, name, phone, topics, loaner }`). Without it, the form only shows the confirmation, like the prototype.
