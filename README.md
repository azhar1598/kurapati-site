# Kurapati Children’s Hospital — website concept

A bilingual concept site for **Kurapati Children’s & Multispeciality Hospital**, Wyra Road, Khammam. Colours follow the reception-wall lockup: raspberry wordmark, navy desk, white. The older street board is blue (`#0056B7`) with a pinwheel. It is a walkthrough for the hospital, not a replacement for [kurapatihospital.com](https://kurapatihospital.com/) until they ask for that switch.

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

Photographs, three doctors’ degrees, Sunday hours, the gate PIN, and a WhatsApp number the desk actually reads. The proposal page lists those questions. The visit form keeps nothing: it shows the request on screen, and WhatsApp opens only if someone chooses it.

Clinical facts are taken from the hospital’s own site, The Hans India (26 July 2026), Capital Information (2 February 2026), Skedoc, and a 2022 public profile. Parent notes are general guidance, not a diagnosis.
