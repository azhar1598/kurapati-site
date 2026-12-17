# Kurapati Children’s Hospital — website concept

A bilingual concept site for **Kurapati Children’s & Multispeciality Hospital**, Wyra Road, Khammam. Colours follow the logo on the hospital’s department posters: purple `#6C30CC` and pink `#CC68A4`. The parent-and-child mark is traced from the hospital’s logo file. The wordmark beside it still needs their master file. The older pinwheel is not used. It is a walkthrough for the hospital, not a replacement for [kurapatihospital.com](https://kurapatihospital.com/) until they ask for that switch.

The public pages are what a parent would use: casualty, the doctors, four night-time notes, and a visit request that does not take payment. **How we would build this** (`/proposal`) is the page to open in the meeting.

## Run it

```bash
npm install
npm run dev
```

The dev server listens on `127.0.0.1:3947`.

```bash
npm run build
npm start
```

The site is a private preview. Set `ACCESS_PASSWORD` to a code of your choice and open `/open/<that code>` once; every other entry shows the locked screen.

```bash
ACCESS_PASSWORD=choose-a-code npm run dev
# then open http://127.0.0.1:3947/open/choose-a-code
```

## Motion and illustrations

The scenes (the bear with balloons, the night house, the church-and-hospital map, the community heart, the monitor, the calendar) are inline SVG in `components/illustrations.tsx`, drawn in the logo colours. Motion is CSS only, in `app/globals.css`: there is no animation library. `components/motion.tsx` holds the three small helpers that need script: scroll reveals, counting figures, and the pointer sheen on cards.

Everything is visible without script, and `prefers-reduced-motion` turns the movement off.

## What is deliberately unfinished

Doctor headshots are cropped from the hospital’s department posters. Sunday hours, the gate PIN, Dr Ravindar’s full name, and a WhatsApp number the desk actually reads are still open. The wordmark still needs the master file. The proposal page lists those questions. The visit form keeps nothing: it shows the request on screen, and WhatsApp opens only if someone chooses it.

Clinical facts are taken from the hospital’s own site, The Hans India (26 July 2026), Capital Information (2 February 2026), Skedoc, and a 2022 public profile. Parent notes are general guidance, not a diagnosis.
