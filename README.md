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

## What is deliberately unfinished

Doctor headshots are cropped from the hospital’s department posters. Sunday hours, the gate PIN, Dr Ravindar’s full name, and a WhatsApp number the desk actually reads are still open. The wordmark still needs the master file. The proposal page lists those questions. The visit form keeps nothing: it shows the request on screen, and WhatsApp opens only if someone chooses it.

Clinical facts are taken from the hospital’s own site, The Hans India (26 July 2026), Capital Information (2 February 2026), Skedoc, and a 2022 public profile. Parent notes are general guidance, not a diagnosis.
