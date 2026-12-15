"use client"

import Link from "next/link"
import { useLang } from "@/lib/language"

const asks = [
  {
    en: "Which year on the door: 2012, as your site says, or 2011, as The Hans India and a 2022 profile say?",
    te: "తలుపు మీద ఏ సంవత్సరం: మీ సైట్ చెప్పే 2012ా, లేక ది హన్స్ ఇండియా మరియు 2022 రచన చెప్పే 2011ా?",
  },
  {
    en: "Sunday: closed for OPD, or open in the morning? Your site says casualty only. Google says Sunday morning.",
    te: "ఆదివారం: ఓపీడీ మూసేనా, ఉదయం తెరుస్తారా? మీ సైట్ క్యాజువాలిటీ మాత్రమే అంటుంది. గూగుల్ ఆదివారం ఉదయం అంటుంది.",
  },
  {
    en: "Does OPD end at 7:30 pm, as your site prints, or later, as some listings say?",
    te: "ఓపీడీ సాయంత్రం 7:30కి ముగుస్తుందా, మీ సైట్ ముద్రించినట్లు, లేక కొన్ని లిస్టులు చెప్పినట్లు ఆలస్యంగానా?",
  },
  {
    en: "Which mobile is on WhatsApp, and who reads it during OPD?",
    te: "ఏ మొబైల్ వాట్సాప్‌లో ఉంది, ఓపీడీ సమయంలో ఎవరు చదువుతారు?",
  },
  {
    en: "The PIN on the gate: 507001 or 507111?",
    te: "గేటు మీద పిన్: 507001ా లేక 507111ా?",
  },
  {
    en: "Dr Ravindar’s full name, and a check that every degree line matches the certificates. The lines on the doctor pages come from your posters.",
    te: "డా. రవీందర్ పూర్తి పేరు, మరియు ప్రతి డిగ్రీ పంక్తి సర్టిఫికెట్‌తో సరిపోతుందా అనే చూపు. వైద్యుల పేజీల డిగ్రీలు మీ పోస్టర్ల నుంచి.",
  },
  {
    en: "Is a consultation still waived for children with thalassemia? A 2022 profile said so. We have not printed it as current policy.",
    te: "థలసీమియా పిల్లలకు కన్సల్టేషన్ ఇప్పుడూ మాఫీనా? 2022 రచన అలా చెప్పింది. ప్రస్తుత విధానంగా మేము ముద్రించలేదు.",
  },
  {
    en: "SRIKA or SHRIKA, as the letterhead spells it.",
    te: "లెటర్‌హెడ్ ఎలా ఉంటే అలా: SRIKAా లేక SHRIKAా.",
  },
  {
    en: "A morning for photographs: the gate, OPD, the NICU door without patients’ faces, the pharmacy, and the doctors.",
    te: "ఫోటోలకు ఒక ఉదయం: గేటు, ఓపీడీ, రోగుల ముఖాలు లేకుండా ఎన్‌ఐసీయూ తలుపు, ఫార్మసీ, వైద్యులు.",
  },
  {
    en: "Who calls a parent back, and within how many hours.",
    te: "తల్లిదండ్రులకు ఎవరు తిరిగి కాల్ చేస్తారు, ఎన్ని గంటల్లో.",
  },
]

export function ProposalView() {
  const { lang } = useLang()
  const te = lang === "te"

  return (
    <div className="pb-20">
      <header className="mx-auto max-w-3xl px-5 pt-14">
        <p className="text-xs font-medium tracking-[0.2em] text-clay uppercase">
          {te ? "ఆసుపత్రి కోసం" : "For the hospital"}
        </p>
        <h1 className="mt-3 font-heading text-5xl leading-[1.02] tracking-tight sm:text-6xl">
          {te ? "ఈ సైట్‌ను ఎలా కడతాం." : "How we would build this."}
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
          {te
            ? "మీరు ఇప్పుడు చూస్తున్నది కురపాటి చిల్డ్రన్స్ & మల్టీస్పెషాలిటీ హాస్పిటల్ కోసం నమూనా. ఇది kurapatihospital.com కాదు. వాక్యాలు మీ సైట్, ది హన్స్ ఇండియా, క్యాపిటల్ ఇన్ఫర్మేషన్, స్కెడాక్, మరియు 2022 బహిరంగ రచన నుంచి. కల్పించిన రోగి మాటలు లేవు."
            : "What you are walking through is a concept for Kurapati Children’s & Multispeciality Hospital. It is not kurapatihospital.com. The sentences come from your site, The Hans India, Capital Information, Skedoc, and a 2022 public profile. There are no invented patient quotes."}
        </p>
      </header>

      <div className="mx-auto mt-10 max-w-3xl space-y-12 px-5">
        <section id="tour">
          <h2 className="font-heading text-3xl tracking-tight">{te ? "ఏడు నిమిషాల నడక" : "A seven-minute walk"}</h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 leading-relaxed">
            <li>
              <Link className="underline decoration-clay underline-offset-4" href="/">
                {te ? "మొదటి పేజీ" : "The first page"}
              </Link>
              . {te ? "రాత్రి ఒంటి గంటకు తల్లి చూసే తెర ఇది. ఒక నంబర్ పెద్దగా ఉంది." : "This is the screen a parent sees at 1 am. One number, large."}
            </li>
            <li>
              {te ? "పైన తెలుగు నొక్కండి. ఖమ్మం ఆసుపత్రిని కేవలం ఇంగ్లీషులో చదవదు." : "Tap Telugu in the header. Khammam does not read its hospital in English alone."}
            </li>
            <li>
              <Link className="underline decoration-clay underline-offset-4" href="/doctors">
                {te ? "వైద్యులు" : "Doctors"}
              </Link>
              .{" "}
              {te
                ? "తల్లిదండ్రులకు ఎవరు ఉన్నారు, ఈ రోజు ఎవరిని అడగాలి. ఫోటోలు ఎక్కడి నుంచి వచ్చాయో ఆ పేజీ చెప్పదు. అది కింద ఉంది."
                : "Parents see who is here, and who to ask for today. That page does not say where the photographs came from. That note is below."}
            </li>
            <li>
              <Link className="underline decoration-clay underline-offset-4" href="/parents/tonight">
                {te ? "ఈ రాత్రి ఎప్పుడు రావాలి" : "When to come in tonight"}
              </Link>
              . {te ? "మంచం అవసరమయ్యే ముందు సైట్ ఉపయోగపడాలి." : "The site should help before anyone needs a bed."}
            </li>
            <li>
              <Link className="underline decoration-clay underline-offset-4" href="/visit">
                {te ? "చిరునామా" : "The address"}
              </Link>
              . {te ? "రెండు చిరునామాలు బయట తిరుగుతున్నాయి. కొత్త గేటు దగ్గర పిన్ పడే వరకు మ్యాప్ లేదు." : "Two addresses are still in the wild. There is no map pin until someone drops one at the new gate."}
            </li>
            <li>
              <Link className="underline decoration-clay underline-offset-4" href="/appointment">
                {te ? "సందర్శన అభ్యర్థన" : "The visit request"}
              </Link>
              . {te ? "డబ్బు లేదు. పంపడం లేదు, మీరు వాట్సాప్ ఎంచుకునే వరకు." : "No payment. Nothing is sent unless you choose WhatsApp."}
            </li>
          </ol>
        </section>

        <section id="colors">
          <h2 className="font-heading text-3xl tracking-tight">{te ? "రంగులు" : "Their colours"}</h2>
          <p className="mt-4 leading-relaxed">
            {te
              ? "పేజీ రంగులు డిపార్ట్‌మెంట్ పోస్టర్ల నుంచి: ఊదా #6C30CC, గులాబి #CC68A4. హెడర్, ఫుటర్‌లోని తల్లి-బిడ్డ గుర్తు మీరు పంపిన ఫైల్ నుంచి, ఆ ఫైల్ ఊదా #6237C9, గులాబి #B768A2. దాని పక్కనున్న పదం మాత్రమే మాస్టర్ ఫైల్ కోసం వేచి ఉంది. పాత పిన్‌వీల్ లోగో వాడలేదు."
              : "The page colours follow the department posters: purple #6C30CC and pink #CC68A4. The parent-and-child mark in the header and footer is traced from the logo file you sent, in that file’s purple #6237C9 and pink #B768A2. Only the wordmark beside it still needs your master file. The older pinwheel logo is not used."}
          </p>
        </section>

        <section id="photographs">
          <h2 className="font-heading text-3xl tracking-tight">{te ? "ఫోటోలు" : "Photographs"}</h2>
          <div className="mt-4 space-y-4 leading-relaxed">
            <p>
              {te
                ? "వైద్యుల ఫోటోలు మీ డిపార్ట్‌మెంట్ పోస్టర్ల నుంచి కత్తిరించినవి. ఆసుపత్రిలో ఒక ఉదయం వాటి స్థానంలో కొత్తవి రావచ్చు. స్టాక్ ముఖాలు పెట్టం. సమాజం పేజీలోని థలసీమియా దినోత్సవ ఫోటోలో పిల్లల ముఖాలు గోప్యత కోసం మసకబార్చాము."
                : "The doctor photographs are cropped from your department posters. A morning at the hospital can replace them. We will not use stock faces, and on the Community page the children’s faces in the Thalassemia Day photograph are blurred for privacy."}
            </p>
            <p>
              {te
                ? "తల్లిదండ్రుల పేజీలు పోస్టర్, ప్రారంభం, సమావేశం అని మాట్లాడవు. పొడవైన పరిచయాలు వైద్యుల మాటల్లోనే, ప్రారంభానికి ముందు రావాలి. న్యూరాలజీ పోస్టర్‌లోని పొడవైన వ్యాధుల జాబితా సైట్‌లో లేదు. ఒక డైరెక్టరీలో బ్లడ్ బ్యాంక్ ఉంది. అది ఈ భవనంలోనే ఉందా అనేది ఇంకా తెరిచి ఉంది. 2011 లేక 2012, పిన్, శ్రీక స్పెల్లింగ్, థలసీమియా కన్సల్టేషన్ ఈ గదిలోని ప్రశ్నల్లో ఉన్నాయి."
                : "The parent pages do not talk about posters, launch, or this meeting. Longer biographies should come from the doctors, in their own words, before launch. The neurology poster’s long condition list is not on the site. A public directory lists a blood bank, and whether that counter is in this building is still open. The year 2011 or 2012, the PIN, the SRIKA spelling, and the thalassemia consultation are in the questions for this room."}
            </p>
          </div>
        </section>

        <section id="kept">
          <h2 className="font-heading text-3xl tracking-tight">{te ? "మీ సైట్ ఇప్పటికే చెప్పేది" : "What your site already says"}</h2>
          <p className="mt-4 leading-relaxed">
            {te
              ? "“శ్రద్ధ కుటుంబమయ్యే చోటు.” ఐదు విభాగాలు. వైద్యుల పేర్లు. యువం, రక్తదానం. వైరా రోడ్, పాత అభయ భవనం, ఆర్‌సీఎం చర్చి ఎదురు. ఫోన్ నంబర్లు. వాటిని ఉంచాం. కొత్తగా చెప్పింది ఫిబ్రవరి 2026 ప్రారంభోత్సవం, జూలై 2026 ఐఎంఏ అవార్డు, తెలుగు, మరియు రాత్రి తల్లిదండ్రులకు పనికొచ్చే పేజీలు."
              : "“A place where care becomes a family.” The five wings. The doctors’ names. YUVAM and blood donation. Wyra Road, the old Abhaya building, opposite RCM Church. The phone numbers. We kept those. What this adds is the February 2026 inauguration, the July 2026 IMA award, Telugu, and pages a parent can use at night."}
          </p>
        </section>

        <section id="friction">
          <h2 className="font-heading text-3xl tracking-tight">{te ? "కుటుంబాలు ఎక్కడ తికమక పడతాయి" : "Where families get lost"}</h2>
          <div className="mt-4 space-y-4 leading-relaxed">
            <p>
              {te
                ? "మీ సైట్ సరైన మాటలు చెబుతుంది, కానీ అదే బ్లాకులు రెండుసార్లు వస్తాయి, సెర్చ్‌లో ఫోన్ నంబర్లు ఒకదానితో ఒకటి అతుక్కుంటాయి. ఫిబ్రవరి 2026లో మంత్రి తుమ్మల నాగేశ్వరరావు ప్రారంభించిన కొత్త క్యాంపస్ మొదటి వాక్యం కావాలి."
                : "Your site says the right things, then repeats blocks, and in search the phone numbers run together. The campus Minister Tummala Nageswara Rao opened in February 2026 should be the first sentence, not a footnote."}
            </p>
            <p>
              {te
                ? "పాత లిస్టులు ఇంకా ఎన్‌ఎస్‌పీ క్వార్టర్స్, బాబురావు పెట్రోల్ బంక్ పక్కన అంటున్నాయి. కొత్త గేటు పాత అభయ భవనం. తప్పు గేటుకు వెళ్లిన తల్లిదండ్రులు ఆసుపత్రిని మూసి ఉందని అనుకుంటారు."
                : "Older listings still say NSP Quarters, beside Babu Rao petrol bunk. The new gate is the old Abhaya building. A parent who reaches the wrong gate thinks the hospital is shut."}
            </p>
            <p>
              {te
                ? "బహిరంగ రేటింగ్ సుమారు 3.1–3.4, దాదాపు వంద సమీక్షలు. పొగడ్త డా. ప్రదీప్ పిల్లవాడికి ఇచ్చే సమయం, ఫార్మసీ, ల్యాబ్. ఫిర్యాదు వేచి ఉండటం, డెస్క్ మాట. సైట్ క్యూను సరిచేయదు. గంటలు నిజం చెప్పగలదు, అత్యవసరాన్ని ఓపీడీ క్యూకు దూరంగా పంపగలదు."
                : "Public ratings sit around 3.1 to 3.4 from about a hundred reviews. The praise is for the time Dr Pradeep spends with the child, the pharmacy, and the lab. The complaints are waiting, and the way the desk speaks. A website cannot fix a queue. It can tell the truth about hours, and send a real emergency away from the OPD line."}
            </p>
            <p>
              {te
                ? "కొందరు తల్లిదండ్రులు బుకింగ్ యాప్ డబ్బు తీసుకుని కాల్ చేయలేదని రాశారు. ఈ నమూనాలో పేజీ మీద చెల్లింపు లేదు. అనారోగ్యంతో ఉన్న పిల్లవాడికి ఫారం కాదు, ఫోన్."
                : "Some parents wrote that a booking app took a fee and never called back. This concept takes no payment on the page. A sick child gets the phone, not a form."}
            </p>
          </div>
        </section>

        <section id="build">
          <h2 className="font-heading text-3xl tracking-tight">{te ? "నిర్మాణం" : "The build"}</h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 leading-relaxed">
            <li>{te ? "ఫోన్ ముందు. ఖమ్మం తల్లిదండ్రులు కారులో ఫోన్ తెరుస్తారు." : "Phone first. Parents in Khammam will open this in a car."}</li>
            <li>{te ? "ఇంగ్లీష్, తెలుగు ఒకే మూలం నుంచి, తేడా పడకుండా." : "English and Telugu from one source, so they cannot drift apart."}</li>
            <li>{te ? "ఫోన్ నంబర్ మార్పు ఒక చోట. మొత్తం సైట్ మారుతుంది." : "A phone-number change is one edit. The whole site follows."}</li>
            <li>{te ? "సందర్శన అభ్యర్థన డెస్క్ చూసే వాట్సాప్‌కు. ముందు డబ్బు లేదు, ముందు కాల్ లేకుండా." : "The visit request goes to a WhatsApp the desk actually watches. No fee before a human calls."}</li>
            <li>{te ? "ప్రారంభ రోజున గూగుల్ ప్రొఫైల్: ఒక చిరునామా, కొత్త గేటు దగ్గర పిన్, గంటలు, ఫోటోలు." : "On launch day, the Google profile: one address, a pin taken at the new gate, the hours, the photographs."}</li>
            <li>{te ? "ప్రస్తుత సైట్ కొత్తది సిద్ధమయ్యే వరకు ఉంటుంది. డొమైన్ మీదే." : "The current site stays up until the new one is ready. The domain stays yours."}</li>
            <li>{te ? "తర్వాత నెలకు ఒక చిన్న తల్లిదండ్రుల నోట్, ఇప్పటికే ఉన్న ఇన్‌స్టాగ్రామ్‌కు." : "After that, one short parent note a month, shared to the Instagram you already run."}</li>
          </ol>
        </section>

        <section id="asks">
          <h2 className="font-heading text-3xl tracking-tight">{te ? "ఈ గదిలో కావలసినవి" : "What we need in the room"}</h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 leading-relaxed">
            {asks.map((ask) => (
              <li key={ask.en}>{ask[lang]}</li>
            ))}
          </ol>
        </section>

        <section id="refuse">
          <h2 className="font-heading text-3xl tracking-tight">{te ? "మేము చేయనివి" : "What we will not do"}</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed">
            <li>{te ? "కల్పించిన రోగి సమీక్షలు." : "Invented patient reviews."}</li>
            <li>{te ? "మీ వార్డులుగా చూపించే పిల్లల స్టాక్ ఫోటోలు." : "Stock photographs of children presented as your wards."}</li>
            <li>{te ? "మనిషి కాల్ చేసే ముందు డబ్బు తీసుకునే పోర్టల్." : "A portal that charges before a person calls."}</li>
            <li>{te ? "మెనూలో దాచిన క్యాజువాలిటీ నంబర్." : "A casualty number buried in a menu."}</li>
            <li>{te ? "చూపించని డిగ్రీలు." : "Degrees we have not been shown."}</li>
          </ul>
        </section>

        <section>
          <h2 className="font-heading text-3xl tracking-tight">{te ? "మూలాలు" : "Sources"}</h2>
          <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted-foreground">
            <li>kurapatihospital.com — wings, doctors, phones, hours, Wyra Road address, published figures.</li>
            <li>The Hans India, 26 July 2026 — Ketan Desai Young Leader Award, NICU and PICU, SRIKA, earlier honours.</li>
            <li>Capital Information, 2 February 2026 — inauguration by Minister Tummala Nageswara Rao.</li>
            <li>Skedoc — MBBS 2007, MD Kolar 2010, Mamata Medical College, registration 72929, older Wyra Road address.</li>
            <li>Public listings — phones, drpradip82@gmail.com, Sunday hours that disagree, ratings around 3.1–3.4.</li>
          </ul>
        </section>
      </div>
    </div>
  )
}
