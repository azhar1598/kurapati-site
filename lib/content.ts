export type Lang = "en" | "te"
export type Copy = Record<Lang, string>

export const phones = {
  emergency: { tel: "+919291416573", display: "+91 92914 16573" },
  desk: { tel: "+917330979392", display: "+91 73309 79392" },
  landline: { tel: "+918742295445", display: "08742 295445" },
}

export const hospital = {
  email: "drpradip82@gmail.com",
  instagram: "https://www.instagram.com/pradeepkurapati29/",
  instagramHandle: "@pradeepkurapati29",
  facebook: "https://www.facebook.com/936049752933395",
  maps: "https://www.google.com/maps/search/?api=1&query=Kurapati+Children%27s+and+Multispeciality+Hospital+opposite+RCM+Church+Wyra+Road+Khammam",
}

export const nav: { href: string; label: Copy }[] = [
  { href: "/care", label: { en: "Care", te: "సేవలు" } },
  { href: "/doctors", label: { en: "Doctors", te: "వైద్యులు" } },
  { href: "/parents", label: { en: "For parents", te: "తల్లిదండ్రులకు" } },
  { href: "/community", label: { en: "Community", te: "సమాజం" } },
  { href: "/visit", label: { en: "Visit", te: "రండి" } },
]

export const ui = {
  concept: {
    en: "Concept for review. Not the live site.",
    te: "సమీక్ష నమూనా. ఇది ప్రస్తుత సైట్ కాదు.",
  },
  walkthrough: { en: "Open the walkthrough", te: "వివరణ తెరవండి" },
  call: { en: "Call casualty", te: "క్యాజువాలిటీకి కాల్" },
  book: { en: "Ask for a visit", te: "సందర్శన అడగండి" },
  menu: { en: "Menu", te: "మెనూ" },
  close: { en: "Close", te: "మూసివేయి" },
  language: { en: "తెలుగు", te: "English" },
  languageName: { en: "Switch to Telugu", te: "Switch to English" },
  skip: { en: "Skip to content", te: "విషయానికి వెళ్లండి" },
  hours: {
    en: "OPD Monday–Saturday, 10:00 am–7:30 pm. Casualty is open all night.",
    te: "ఓపీడీ సోమవారం–శనివారం, ఉదయం 10:00–సాయంత్రం 7:30. క్యాజువాలిటీ రాత్రంతా తెరిచి ఉంటుంది.",
  },
  addressShort: {
    en: "Old Abhaya building, opposite RCM Church, Wyra Road, Khammam",
    te: "పాత అభయ భవనం, ఆర్‌సీఎం చర్చి ఎదురు, వైరా రోడ్, ఖమ్మం",
  },
  published: {
    en: "Figures the hospital already publishes.",
    te: "ఆసుపత్రి ఇప్పటికే ప్రచురించిన సంఖ్యలు.",
  },
  portraits: {
    en: "Initials stand in for portraits. We will photograph the doctors at the hospital, and we will not use stock faces.",
    te: "ఫోటోల స్థానంలో ఆద్యక్షరాలు ఉన్నాయి. వైద్యులను ఆసుపత్రిలోనే ఫోటో తీస్తాం. స్టాక్ ముఖాలు పెట్టం.",
  },
}

export const home = {
  kicker: { en: "Khammam · Since 2012", te: "ఖమ్మం · 2012 నుండి" },
  title: {
    en: "A place where care becomes a family.",
    te: "శ్రద్ధ కుటుంబమయ్యే చోటు.",
  },
  lede: {
    en: "Kurapati Children’s & Multispeciality Hospital, on Wyra Road. Neonatology, a casualty that does not close, and the doctors Khammam families already ask for by name.",
    te: "వైరా రోడ్డులో కురపాటి చిల్డ్రన్స్ & మల్టీస్పెషాలిటీ హాస్పిటల్. నవజాత శిశు సంరక్షణ, రాత్రంతా తెరిచి ఉండే క్యాజువాలిటీ, ఖమ్మం కుటుంబాలు పేరు చెప్పి అడిగే వైద్యులు.",
  },
  news: {
    en: "In February 2026, Agriculture Minister Tummala Nageswara Rao inaugurated the multispeciality campus.",
    te: "ఫిబ్రవరి 2026లో వ్యవసాయ శాఖ మంత్రి తుమ్మల నాగేశ్వరరావు మల్టీస్పెషాలిటీ క్యాంపస్‌ను ప్రారంభించారు.",
  },
  opdOpen: {
    en: "OPD is open now. If your child is struggling to breathe, skip the queue and come to casualty.",
    te: "ఓపీడీ ఇప్పుడు తెరిచి ఉంది. పిల్లవాడు శ్వాసకు ఇబ్బంది పడుతుంటే క్యూలో నిలబడకండి. క్యాజువాలిటీకి రండి.",
  },
  opdClosed: {
    en: "OPD is closed. Casualty is open. Call, then come.",
    te: "ఓపీడీ మూసి ఉంది. క్యాజువాలిటీ తెరిచి ఉంది. కాల్ చేసి రండి.",
  },
  opdWaiting: {
    en: "Casualty never closes. OPD hours show as soon as this page knows the time in Khammam.",
    te: "క్యాజువాలిటీ ఎప్పుడూ మూసుకోదు. ఖమ్మం సమయం తెలిసిన వెంటనే ఓపీడీ గంటలు కనిపిస్తాయి.",
  },
  tonight: { en: "Tonight on Wyra Road", te: "ఈ రాత్రి వైరా రోడ్డులో" },
  ist: { en: "IST", te: "ఐఎస్టీ" },
  stats: [
    { value: "2012", label: { en: "Caring for this district", te: "ఈ జిల్లా పిల్లల కోసం" } },
    { value: "15+", label: { en: "Years in pediatric practice", te: "ఏళ్ల పిల్లల వైద్యం" } },
    { value: "50,000+", label: { en: "Families, as the hospital counts them", te: "కుటుంబాలు, ఆసుపత్రి లెక్క" } },
    { value: "24h", label: { en: "Casualty, NICU, and pharmacy", te: "క్యాజువాలిటీ, ఎన్‌ఐసీయూ, ఫార్మసీ" } },
  ],
  wingsTitle: { en: "The hospital, wing by wing", te: "విభాగం వారీగా ఆసుపత్రి" },
  wingsLede: {
    en: "Pediatrics is still the heart of the place. The new campus puts adult medicine, surgery, and a laboratory beside it.",
    te: "పిల్లల వైద్యమే ఇక్కడ గుండెకాయ. కొత్త క్యాంపస్‌లో పెద్దల వైద్యం, శస్త్రచికిత్స, ల్యాబ్ దాని పక్కనే ఉన్నాయి.",
  },
  founderKicker: { en: "The founder", te: "వ్యవస్థాపకులు" },
  founderTitle: {
    en: "He finished his MD, then came home.",
    te: "ఎండీ పూర్తయిన తర్వాత ఆయన ఖమ్మం వచ్చారు.",
  },
  founderLede: {
    en: "Dr Kurapati Pradeep Kumar trained in Karnataka and at Kolar, taught at Mamata Medical College, and opened this hospital so the district’s children could be looked after here.",
    te: "డా. కురపాటి ప్రదీప్ కుమార్ కర్ణాటకలో, కోలార్‌లో చదివి, మమత మెడికల్ కాలేజీలో బోధించి, జిల్లా పిల్లలు ఇక్కడే చూసుకోవాలని ఈ ఆసుపత్రిని తెరిచారు.",
  },
  founderLink: { en: "Read his story", te: "ఆయన కథ చదవండి" },
  doctorsTitle: { en: "Who you can ask for", te: "మీరు అడగగల వైద్యులు" },
  doctorsLink: { en: "All doctors", te: "వైద్యులందరూ" },
  guidesTitle: { en: "Before you leave the house", te: "ఇంటి నుంచి బయలుదేరే ముందు" },
  guidesLede: {
    en: "Four short notes for the hour when a parent is deciding whether to wait until morning.",
    te: "ఉదయం వరకు ఆగాలా అని తల్లిదండ్రులు ఆలోచించే గంటకు నాలుగు చిన్న సూచనలు.",
  },
  communityTitle: { en: "The work outside the ward", te: "వార్డు బయట పని" },
  communityLede: {
    en: "YUVAM, SRIKA, and regular blood donation. The hospital treats this as part of the job, not a footer.",
    te: "యువం, శ్రీక, నిత్యం రక్తదానం. ఆసుపత్రి దీన్ని పనిలో భాగంగా చూస్తుంది.",
  },
  communityLink: { en: "See the community work", te: "సామాజిక పని చూడండి" },
  visitTitle: { en: "Come to the old Abhaya building", te: "పాత అభయ భవనానికి రండి" },
  visitLede: {
    en: "Opposite RCM Church, Wyra Road. Older listings still say beside Babu Rao petrol bunk. That is not the gate to aim for.",
    te: "ఆర్‌సీఎం చర్చి ఎదురు, వైరా రోడ్. పాత లిస్టుల్లో బాబురావు పెట్రోల్ బంక్ పక్కన అని ఉంటుంది. అక్కడికి కాదు.",
  },
  directions: { en: "Open directions", te: "దారి చూపించు" },
}

export type Service = {
  id: string
  title: Copy
  summary: Copy
  body: Copy
  span?: string
}

export const services: Service[] = [
  {
    id: "pediatrics",
    title: { en: "Pediatrics & neonatology", te: "పిల్లలు & నవజాత శిశువులు" },
    summary: {
      en: "Newborns, infants, and children. This is the practice the hospital was built around.",
      te: "నవజాత శిశువులు, పసిపిల్లలు, పిల్లలు. ఆసుపత్రి దీని చుట్టూనే నిలిచింది.",
    },
    body: {
      en: "Day-to-day illness, growth, feeding, and the newborn work that needs a pediatrician in the room. Dr Pradeep Kumar Kurapati leads this wing. Dr V. Brahma Kumar, MD (Paediatrics), practises pediatrics and neonatology beside him.",
      te: "రోజువారీ జబ్బులు, పెరుగుదల, పాలివ్వడం, నవజాత శిశువుకు వైద్యుడు అవసరమైన పని. డా. ప్రదీప్ కుమార్ కురపాటి ఈ విభాగాన్ని నడుపుతారు. డా. వి. బ్రహ్మ కుమార్, ఎండీ (పీడియాట్రిక్స్), పిల్లలు మరియు నవజాత శిశు సంరక్షణ చూస్తారు.",
    },
  },
  {
    id: "intensive",
    title: { en: "NICU, PICU, and casualty", te: "ఎన్‌ఐసీయూ, పీఐసీయూ, క్యాజువాలిటీ" },
    summary: {
      en: "Critical care for newborns and children, and a casualty door that stays open.",
      te: "నవజాత శిశువులకు, పిల్లలకు క్రిటికల్ కేర్. క్యాజువాలిటీ తలుపు తెరిచే ఉంటుంది.",
    },
    body: {
      en: "The Hans India describes the hospital’s NICU and PICU as part of how the children’s hospital grew. Casualty is published as open 24 hours. If a child cannot wait for OPD, this is the door, not the appointment form.",
      te: "పిల్లల ఆసుపత్రి ఎలా పెరిగిందో చెబుతూ ది హన్స్ ఇండియా ఎన్‌ఐసీయూ, పీఐసీయూ గురించి రాసింది. క్యాజువాలిటీ 24 గంటలు తెరిచి ఉంటుందని ఆసుపత్రి చెబుతోంది. ఓపీడీ వరకు ఆగలేని పిల్లవాడికి ఇదే తలుపు. అపాయింట్‌మెంట్ ఫారం కాదు.",
    },
  },
  {
    id: "vaccines",
    title: { en: "Vaccination", te: "టీకాలు" },
    summary: {
      en: "The public listing is a children’s hospital and a vaccination centre. Bring the card.",
      te: "బయటి లిస్టుల్లో ఇది పిల్లల ఆసుపత్రి, టీకాల కేంద్రం. కార్డు తీసుకురండి.",
    },
    body: {
      en: "India’s immunisation schedule is the backbone. The pediatrician confirms what is due, including any dose added for this district, and missed doses can be caught up. The parent guide on this site walks through the usual ages without pretending to replace the card.",
      te: "భారత టీకా షెడ్యూలే ఆధారం. ఈ జిల్లాకు అదనపు డోసు ఉంటే సహా, ఏది రావాలో పిల్లల వైద్యుడు చెబుతారు. తప్పిన డోసులు తర్వాత ఇవ్వొచ్చు. ఈ సైట్‌లోని గైడ్ సాధారణ వయసులను చెబుతుంది. కార్డు స్థానం అది కాదు.",
    },
  },
  {
    id: "medicine",
    title: { en: "Medicine", te: "మెడిసిన్" },
    summary: {
      en: "Adult care on the same campus: common illness, long-term conditions, prevention.",
      te: "అదే క్యాంపస్‌లో పెద్దల సంరక్షణ: సాధారణ జబ్బులు, దీర్ఘకాల వ్యాధులు, నివారణ.",
    },
    body: {
      en: "Dr Sadhan Siddarth is listed for adult medicine. Dr Muzeeb Afzal is listed for hormones, diabetes, and endocrine disorders. Their degree lines are not on the hospital site yet. This concept leaves them blank until the doctors confirm them.",
      te: "పెద్దల వైద్యానికి డా. సాధన్ సిద్ధార్థ్ పేరు ఉంది. హార్మోన్లు, మధుమేహం, ఎండోక్రైన్ సమస్యలకు డా. ముజీబ్ అఫ్జల్ పేరు ఉంది. డిగ్రీలు ఆసుపత్రి సైట్‌లో ఇంకా లేవు. వైద్యులు ధృవీకరించే వరకు ఈ నమూనాలో ఖాళీగా ఉంచాం.",
    },
  },
  {
    id: "surgery",
    title: { en: "Surgery", te: "శస్త్రచికిత్స" },
    summary: {
      en: "Laparoscopic and general surgery, and surgery for infants and children.",
      te: "లాపరోస్కోపిక్, జనరల్ సర్జరీ, శిశువులు మరియు పిల్లల శస్త్రచికిత్స.",
    },
    body: {
      en: "Dr N. Anil Kumar, MS (General Surgery), is listed for laparoscopic and general surgery. Dr Ravindar is listed for operations on infants, children, and adolescents. Dr Ravindar’s degree line is still to be confirmed.",
      te: "లాపరోస్కోపిక్, జనరల్ సర్జరీకి డా. ఎన్. అనిల్ కుమార్, ఎంఎస్ (జనరల్ సర్జరీ). శిశువులు, పిల్లలు, యుక్తవయస్కుల ఆపరేషన్లకు డా. రవీందర్. ఆయన డిగ్రీ ఇంకా ధృవీకరణ కోసం ఉంది.",
    },
  },
  {
    id: "diagnostics",
    title: { en: "Laboratory and pharmacy", te: "ల్యాబ్, ఫార్మసీ" },
    summary: {
      en: "A diagnostic laboratory and a pharmacy the hospital says are open all night.",
      te: "డయాగ్నస్టిక్ ల్యాబ్, రాత్రంతా తెరిచి ఉంటుందని ఆసుపత్రి చెప్పే ఫార్మసీ.",
    },
    body: {
      en: "Families who write about the hospital often mention the pharmacy and the lab in the same breath as the doctor. Blood donation sits beside this work. A public directory also lists a blood bank. Whether that counter is inside this building is one of the questions for the meeting.",
      te: "ఆసుపత్రి గురించి రాసే కుటుంబాలు వైద్యుడితో పాటు ఫార్మసీ, ల్యాబ్‌ను కూడా చెబుతాయి. రక్తదానం ఈ పని పక్కనే ఉంటుంది. ఒక డైరెక్టరీలో బ్లడ్ బ్యాంక్ కూడా ఉంది. అది ఈ భవనంలోనే ఉందా అనేది సమావేశంలో అడగాల్సిన ప్రశ్న.",
    },
  },
]

export type Doctor = {
  slug: string
  initials: string
  tone: "leaf" | "clay" | "ink"
  group: "children" | "adults" | "surgery"
  name: Copy
  role: Copy
  degrees: string[]
  pending: boolean
  focus: Copy
  paragraphs: Record<Lang, string[]>
}

export const doctors: Doctor[] = [
  {
    slug: "pradeep-kumar-kurapati",
    initials: "PK",
    tone: "leaf",
    group: "children",
    name: { en: "Dr Kurapati Pradeep Kumar", te: "డా. కురపాటి ప్రదీప్ కుమార్" },
    role: {
      en: "Founder, pediatrician and neonatologist",
      te: "వ్యవస్థాపకులు, పిల్లల & నవజాత శిశు వైద్యులు",
    },
    degrees: ["MBBS", "MD (Paediatrics)", "LLB"],
    pending: false,
    focus: {
      en: "The children’s practice, and the reason the hospital is in Khammam at all.",
      te: "పిల్లల వైద్యం, ఆసుపత్రి ఖమ్మంలో ఉండటానికి కారణం.",
    },
    paragraphs: {
      en: [
        "He grew up in Khammam. His MBBS is from Rajiv Gandhi University of Health Sciences, 2007. His MD in Paediatrics is from Sri Devaraj Urs Medical College, Kolar, 2010. He also holds an LLB, and medical registration 72929.",
        "He taught at Mamata Medical College in Khammam, then left teaching to open Kurapati Children’s Hospital. The hospital’s own site says since 2012. The Hans India, writing in 2026, dates the children’s hospital to 2011. Both can be true of a first year and a public founding. The year on the door should be the one he wants printed.",
        "A child lost to thalassemia during his training set a second line of work: blood donation, and attention for children who need transfusion again and again. He presides over YUVAM and leads SRIKA, a society for the education of girls from families with little money. He is a member of the District Legal Services Authority, Khammam, and of the legal committee of IMA Telangana.",
        "In February 2026, Agriculture Minister Tummala Nageswara Rao inaugurated the multispeciality campus at the old Abhaya building. In July 2026 the Indian Medical Association gave him the Ketan Desai Young Leader Award for the pediatric work and the community work around it.",
      ],
      te: [
        "ఆయన ఖమ్మంలో పెరిగారు. ఎంబీబీఎస్ రాజీవ్ గాంధీ యూనివర్సిటీ ఆఫ్ హెల్త్ సైన్సెస్, 2007. పీడియాట్రిక్స్‌లో ఎండీ శ్రీ దేవరాజ్ అర్స్ మెడికల్ కాలేజీ, కోలార్, 2010. ఎల్‌ఎల్‌బీ కూడా ఉంది. వైద్య నమోదు 72929.",
        "ఖమ్మం మమత మెడికల్ కాలేజీలో బోధించి, బోధన వదిలి కురపాటి చిల్డ్రన్స్ హాస్పిటల్ తెరిచారు. ఆసుపత్రి సైట్ 2012 నుండి అంటుంది. 2026లో ది హన్స్ ఇండియా 2011 అంటుంది. మొదటి సంవత్సరం, బయట చెప్పుకున్న సంవత్సరం రెండూ కావచ్చు. తలుపు మీద ఏ సంవత్సరం ఉండాలో ఆయనే చెప్పాలి.",
        "చదువులో థలసీమియాతో ఒక పిల్లవాడిని కోల్పోవడం రెండో పనికి దారి తీసింది. రక్తదానం, మళ్లీ మళ్లీ రక్తం అవసరమైన పిల్లల జాగ్రత్త. ఆయన యువం అధ్యక్షులు. తక్కువ ఆర్థిక పరిస్థితి ఉన్న అమ్మాయిల చదువు కోసం శ్రీకను నడుపుతారు. ఖమ్మం జిల్లా లీగల్ సర్వీసెస్ అథారిటీ సభ్యులు, ఐఎంఏ తెలంగాణ లీగల్ కమిటీ సభ్యులు.",
        "ఫిబ్రవరి 2026లో వ్యవసాయ శాఖ మంత్రి తుమ్మల నాగేశ్వరరావు పాత అభయ భవనంలో మల్టీస్పెషాలిటీ క్యాంపస్‌ను ప్రారంభించారు. జూలై 2026లో ఇండియన్ మెడికల్ అసోసియేషన్ పిల్లల వైద్యానికి, దాని చుట్టూ ఉన్న సామాజిక పనికి కేతన్ దేశాయ్ యంగ్ లీడర్ అవార్డు ఇచ్చింది.",
      ],
    },
  },
  {
    slug: "brahma-kumar",
    initials: "BK",
    tone: "clay",
    group: "children",
    name: { en: "Dr V. Brahma Kumar", te: "డా. వి. బ్రహ్మ కుమార్" },
    role: { en: "Pediatrician and neonatologist", te: "పిల్లల & నవజాత శిశు వైద్యులు" },
    degrees: ["MD (Paediatrics)"],
    pending: false,
    focus: {
      en: "Newborn intensive care and the everyday health of infants and children.",
      te: "నవజాత శిశు ఇంటెన్సివ్ కేర్, పసిపిల్లలు మరియు పిల్లల రోజువారీ ఆరోగ్యం.",
    },
    paragraphs: {
      en: [
        "The hospital lists Dr V. Brahma Kumar as a pediatrician and neonatologist, MD (Paediatrics), for neonatal intensive care and children’s health. This page stops there. A longer biography should come from him, in his own words, before launch.",
      ],
      te: [
        "నవజాత శిశు ఇంటెన్సివ్ కేర్, పిల్లల ఆరోగ్యానికి ఆసుపత్రి డా. వి. బ్రహ్మ కుమార్‌ను పిల్లల & నవజాత శిశు వైద్యులుగా, ఎండీ (పీడియాట్రిక్స్)గా చూపిస్తుంది. ఈ పేజీ అక్కడితో ఆగుతుంది. పెద్ద పరిచయం ఆయన మాటల్లోనే, ప్రారంభానికి ముందు రావాలి.",
      ],
    },
  },
  {
    slug: "anil-kumar",
    initials: "AK",
    tone: "ink",
    group: "surgery",
    name: { en: "Dr N. Anil Kumar", te: "డా. ఎన్. అనిల్ కుమార్" },
    role: { en: "General and laparoscopic surgeon", te: "జనరల్ & లాపరోస్కోపిక్ సర్జన్" },
    degrees: ["MS (General Surgery)"],
    pending: false,
    focus: {
      en: "Minimally invasive surgery and general surgical care.",
      te: "తక్కువ కోతతో శస్త్రచికిత్స, జనరల్ సర్జరీ.",
    },
    paragraphs: {
      en: [
        "The hospital lists Dr N. Anil Kumar, MS (General Surgery), for laparoscopic procedures and general surgery. Families coming for an operation should call the desk and ask which surgeon is operating that day. This page does not invent a theatre list.",
      ],
      te: [
        "లాపరోస్కోపిక్ పద్ధతులు, జనరల్ సర్జరీకి ఆసుపత్రి డా. ఎన్. అనిల్ కుమార్, ఎంఎస్ (జనరల్ సర్జరీ)ను చూపిస్తుంది. ఆపరేషన్ కోసం వచ్చే కుటుంబాలు డెస్క్‌కు కాల్ చేసి ఆ రోజు ఏ సర్జన్ ఉంటారో అడగాలి. ఈ పేజీ థియేటర్ లిస్టు కల్పించదు.",
      ],
    },
  },
  {
    slug: "sadhan-siddarth",
    initials: "SS",
    tone: "leaf",
    group: "adults",
    name: { en: "Dr Sadhan Siddarth", te: "డా. సాధన్ సిద్ధార్థ్" },
    role: { en: "Physician", te: "ఫిజీషియన్" },
    degrees: [],
    pending: true,
    focus: {
      en: "Adult medicine, long-term illness, and prevention.",
      te: "పెద్దల వైద్యం, దీర్ఘకాల వ్యాధులు, నివారణ.",
    },
    paragraphs: {
      en: [
        "The hospital describes Dr Sadhan Siddarth’s work as care for common adult illness, chronic disease, and prevention. A degree has not been published on the hospital site. It will be added from his certificates, not guessed.",
      ],
      te: [
        "సాధారణ పెద్దల జబ్బులు, దీర్ఘకాల వ్యాధులు, నివారణ అని ఆసుపత్రి డా. సాధన్ సిద్ధార్థ్ పనిని వర్ణిస్తుంది. డిగ్రీ ఆసుపత్రి సైట్‌లో ప్రచురించలేదు. సర్టిఫికెట్ల నుంచి చేర్చుతాం. ఊహించం.",
      ],
    },
  },
  {
    slug: "muzeeb-afzal",
    initials: "MA",
    tone: "clay",
    group: "adults",
    name: { en: "Dr Muzeeb Afzal", te: "డా. ముజీబ్ అఫ్జల్" },
    role: { en: "Endocrinology", te: "ఎండోక్రైనాలజీ" },
    degrees: [],
    pending: true,
    focus: {
      en: "Hormones, diabetes, and endocrine disorders.",
      te: "హార్మోన్లు, మధుమేహం, ఎండోక్రైన్ సమస్యలు.",
    },
    paragraphs: {
      en: [
        "The hospital lists Dr Muzeeb Afzal for hormonal conditions, diabetes, and endocrine disorders. His qualifications are not printed on the current site. This concept refuses to supply an MD he has not been shown with.",
      ],
      te: [
        "హార్మోన్ సమస్యలు, మధుమేహం, ఎండోక్రైన్ రుగ్మతలకు ఆసుపత్రి డా. ముజీబ్ అఫ్జల్‌ను చూపిస్తుంది. అర్హతలు ప్రస్తుత సైట్‌లో లేవు. ఆయనతో చూపించని ఎండీని ఈ నమూనా రాయదు.",
      ],
    },
  },
  {
    slug: "ravindar",
    initials: "R",
    tone: "ink",
    group: "surgery",
    name: { en: "Dr Ravindar", te: "డా. రవీందర్" },
    role: { en: "Pediatric surgeon", te: "పిల్లల శస్త్రచికిత్స నిపుణులు" },
    degrees: [],
    pending: true,
    focus: {
      en: "Operations for infants, children, and adolescents.",
      te: "శిశువులు, పిల్లలు, యుక్తవయస్కుల ఆపరేషన్లు.",
    },
    paragraphs: {
      en: [
        "The hospital describes Dr Ravindar as the surgeon for infants, children, and adolescents. A full name, initials, and degree are still to come from the hospital. Parents booking a child’s operation should confirm the surgeon with the desk.",
      ],
      te: [
        "శిశువులు, పిల్లలు, యుక్తవయస్కుల సర్జన్‌గా ఆసుపత్రి డా. రవీందర్‌ను వర్ణిస్తుంది. పూర్తి పేరు, ఇనీషియల్స్, డిగ్రీ ఆసుపత్రి నుంచి రావాలి. పిల్లల ఆపరేషన్ బుక్ చేసే తల్లిదండ్రులు సర్జన్‌ను డెస్క్‌తో ధృవీకరించుకోవాలి.",
      ],
    },
  },
]

export const awards: { name: string; note: Copy }[] = [
  {
    name: "Ketan Desai Young Leader Award",
    note: { en: "Indian Medical Association, 2026", te: "ఇండియన్ మెడికల్ అసోసియేషన్, 2026" },
  },
  {
    name: "Telangana Vaidya Ratna",
    note: { en: "Named by The Hans India among his honours", te: "ఆయన సన్మానాల్లో ది హన్స్ ఇండియా పేర్కొంది" },
  },
  {
    name: "Balabandhu Award",
    note: { en: "For work with children", te: "పిల్లల పనికి" },
  },
  {
    name: "Seva Ratna",
    note: { en: "Public service", te: "ప్రజా సేవ" },
  },
  {
    name: "Vishishta Seva Puraskar",
    note: { en: "Public service", te: "ప్రజా సేవ" },
  },
  {
    name: "Icon of India",
    note: { en: "Healthcare and social service, 2022", te: "ఆరోగ్యం, సామాజిక సేవ, 2022" },
  },
]

export type Guide = {
  slug: string
  index: string
  title: Copy
  lede: Copy
  sections: { heading: Copy; paragraphs: Copy[] }[]
}

const disclaimer: Copy = {
  en: "This is general guidance for parents, not a diagnosis and not a prescription. If you are worried, call the hospital. A doctor should decide.",
  te: "ఇది తల్లిదండ్రుల కోసం సాధారణ సమాచారం. రోగ నిర్ధారణ కాదు, మందు ఆదేశం కాదు. భయంగా ఉంటే ఆసుపత్రికి కాల్ చేయండి. నిర్ణయం వైద్యుడిది.",
}

export const guides: Guide[] = [
  {
    slug: "tonight",
    index: "01",
    title: { en: "When to come in tonight", te: "ఈ రాత్రి ఎప్పుడు రావాలి" },
    lede: {
      en: "Some nights can wait until OPD. Some cannot. This is the short list for the second kind.",
      te: "కొన్ని రాత్రులు ఓపీడీ వరకు ఆగొచ్చు. కొన్ని ఆగవు. రెండో రకానికి ఈ చిన్న జాబితా.",
    },
    sections: [
      {
        heading: { en: "Come now", te: "ఇప్పుడే రండి" },
        paragraphs: [
          {
            en: "A baby under three months with fever. Breathing that is fast, a chest that pulls in, or lips that look blue. A child who will not wake, is limp, or has had a seizure. A rash with fever that does not fade when you press a glass on it. Vomiting that will not stop, or no urine for many hours. A pain in the neck with fever. Your own sense that this is not the usual illness.",
            te: "మూడు నెలల లోపు శిశువుకు జ్వరం. వేగంగా శ్వాస, ఛాతీ లోపలికి లాగడం, పెదవులు నీలంగా కనిపించడం. మేల్కొనని పిల్లవాడు, వదులుగా ఉండటం, ఫిట్స్. జ్వరంతో దద్దుర్లు, గ్లాసు నొక్కినా వెళ్లిపోకపోవడం. ఆగని వాంతులు, చాలా గంటలుగా మూత్రం లేకపోవడం. జ్వరంతో మెడ నొప్పి. ఇది సాధారణ జబ్బు కాదనే మీ అనుభూతి.",
          },
        ],
      },
      {
        heading: { en: "Do not use the form", te: "ఫారం వాడకండి" },
        paragraphs: [
          {
            en: "The visit request on this site is for OPD. It does not page a doctor. If the child is in the list above, call +91 92914 16573 and come to casualty.",
            te: "ఈ సైట్‌లోని సందర్శన అభ్యర్థన ఓపీడీ కోసం. అది వైద్యుడికి పేజ్ చేయదు. పైనున్న జాబితాలో ఉంటే +91 92914 16573కు కాల్ చేసి క్యాజువాలిటీకి రండి.",
          },
          disclaimer,
        ],
      },
    ],
  },
  {
    slug: "fever",
    index: "02",
    title: { en: "A fever at home", te: "ఇంట్లో జ్వరం" },
    lede: {
      en: "Most childhood fevers are watched at home. A few are a reason to leave now. The difference is the child, not the number alone.",
      te: "చాలా పిల్లల జ్వరాలు ఇంట్లోనే చూసుకుంటారు. కొన్ని ఇప్పుడే బయలుదేరాల్సినవి. తేడా కేవలం సంఖ్య కాదు, పిల్లవాడు.",
    },
    sections: [
      {
        heading: { en: "What usually helps", te: "సాధారణంగా పనికొచ్చేవి" },
        paragraphs: [
          {
            en: "Fluids, light clothes, and the paracetamol dose already written for this child’s weight. If you do not have that dose, call before you split an adult tablet. A child who drinks, wakes, and looks like themselves between the spikes is often safe to watch.",
            te: "ద్రవాలు, తేలిక బట్టలు, ఈ పిల్లవాడి బరువుకు ఇప్పటికే రాసి ఇచ్చిన పారాసిటమాల్ మోతాదు. ఆ మోతాదు లేకపోతే పెద్దల మాత్రను విరగగొట్టే ముందు కాల్ చేయండి. నీళ్లు తాగి, మెలకువగా ఉండి, జ్వరం మధ్యలో తనలాగే ఉన్న పిల్లవాడిని చాలా సార్లు ఇంట్లో చూడొచ్చు.",
          },
        ],
      },
      {
        heading: { en: "What to leave alone", te: "ముట్టుకోకండి" },
        paragraphs: [
          {
            en: "Do not give aspirin to a child. Do not start a leftover antibiotic. Do not stack two fever medicines because the first one has not yet had time to work. Come in if the child is under three months, is hard to wake, is breathing fast, has a seizure, or has a rash that does not blanch.",
            te: "పిల్లలకు ఆస్పిరిన్ ఇవ్వకండి. మిగిలిన యాంటీబయాటిక్ మొదలుపెట్టకండి. మొదటి జ్వర మందు పని చేయడానికి సమయం లేకుండానే రెండోది కలపకండి. మూడు నెలల లోపు అయితే, మేల్కొనడం కష్టమైతే, శ్వాస వేగంగా ఉంటే, ఫిట్స్ వస్తే, నొక్కినా పోని దద్దుర్లు ఉంటే రండి.",
          },
          disclaimer,
        ],
      },
    ],
  },
  {
    slug: "vaccines",
    index: "03",
    title: { en: "Vaccines, in plain language", te: "టీకాలు, సులభంగా" },
    lede: {
      en: "This follows India’s Universal Immunisation Programme. The pediatrician confirms what is due for your child.",
      te: "ఇది భారత సార్వత్రిక టీకా కార్యక్రమం ప్రకారం. మీ పిల్లవాడికి ఏది రావాలో పిల్లల వైద్యుడు చెబుతారు.",
    },
    sections: [
      {
        heading: { en: "The usual ages", te: "సాధారణ వయసులు" },
        paragraphs: [
          {
            en: "At birth: BCG, polio drops, and the hepatitis B birth dose. At six, ten, and fourteen weeks: the pentavalent injections, polio drops, and rotavirus, with pneumonia and injectable polio doses on the six- and fourteen-week visits. Around nine months: measles-rubella, and a pneumonia booster. In the second year: measles-rubella again, and the DPT and polio boosters. Further boosters come around five to six years, and tetanus-diphtheria in the school years.",
            te: "పుట్టినప్పుడు: బీసీజీ, పోలియో చుక్కలు, హెపటైటిస్ బీ జనన డోసు. ఆరు, పది, పద్నాలుగు వారాలకు: పెంటావాలెంట్ ఇంజెక్షన్లు, పోలియో చుక్కలు, రోటావైరస్. ఆరు మరియు పద్నాలుగు వారాలకు న్యుమోనియా, ఇంజెక్టబుల్ పోలియో డోసులు. తొమ్మిది నెలల దాకా: మీజిల్స్-రుబెల్లా, న్యుమోనియా బూస్టర్. రెండో ఏడాది: మళ్లీ మీజిల్స్-రుబెల్లా, డీపీటీ మరియు పోలియో బూస్టర్లు. ఐదు-ఆరు ఏళ్లకు మరిన్ని బూస్టర్లు. స్కూల్ ఏళ్లలో టెటనస్-డిఫ్తీరియా.",
          },
          {
            en: "Some districts add Japanese encephalitis. Ask at vaccination whether Khammam’s schedule includes it. Missed doses can be caught up. Bring the card every time, even if you think nothing is due.",
            te: "కొన్ని జిల్లాల్లో జపనీస్ ఎన్‌సెఫలైటిస్ జోడిస్తారు. ఖమ్మం షెడ్యూల్‌లో ఉందా అని టీకా సమయంలో అడగండి. తప్పిన డోసులు తర్వాత ఇవ్వొచ్చు. ఏమీ రాదనుకున్నా ప్రతిసారీ కార్డు తీసుకురండి.",
          },
          disclaimer,
        ],
      },
    ],
  },
  {
    slug: "newborn",
    index: "04",
    title: { en: "The first 28 days", te: "మొదటి 28 రోజులు" },
    lede: {
      en: "A newborn who is feeding and waking to feed is doing the main job. A few signs should not wait until the next OPD morning.",
      te: "పాలు తాగి, పాలకు మేల్కొనే నవజాత శిశువు ముఖ్యమైన పని చేస్తున్నాడు. కొన్ని సంకేతాలు మరుసటి ఓపీడీ ఉదయం వరకు ఆగకూడదు.",
    },
    sections: [
      {
        heading: { en: "Call and come", te: "కాల్ చేసి రండి" },
        paragraphs: [
          {
            en: "Fever, or a body that feels unusually cold. Breathing that pauses, grunts, or looks hard. Yellow colour in the first day of life, or yellow that reaches the palms and soles. A cord that is red and spreading. A baby who will not feed, or who has far fewer wet nappies than the day before. A seizure, even a short one.",
            te: "జ్వరం, లేదా శరీరం అసాధారణంగా చల్లగా ఉండటం. శ్వాస ఆగిపోవడం, గుర్రుమనడం, కష్టంగా కనిపించడం. పుట్టిన మొదటి రోజే పసుపు రంగు, లేదా అరచేతులు మరియు అరికాలి వరకు పసుపు. నాభి ఎర్రగా వ్యాపించడం. పాలు తాగని శిశువు, నిన్నటి కంటే తడి డైపర్లు చాలా తక్కువ. చిన్న ఫిట్ అయినా.",
          },
          disclaimer,
        ],
      },
    ],
  },
]

export const groups: { id: "all" | Doctor["group"]; label: Copy }[] = [
  { id: "all", label: { en: "Everyone", te: "అందరూ" } },
  { id: "children", label: { en: "Children", te: "పిల్లలు" } },
  { id: "adults", label: { en: "Adults", te: "పెద్దలు" } },
  { id: "surgery", label: { en: "Surgery", te: "శస్త్రచికిత్స" } },
]

export function getDoctor(slug: string) {
  return doctors.find((doctor) => doctor.slug === slug)
}

export function getGuide(slug: string) {
  return guides.find((guide) => guide.slug === slug)
}

export const ages: Copy[] = [
  { en: "Under 1 month", te: "ఒక నెల లోపు" },
  { en: "1–12 months", te: "1–12 నెలలు" },
  { en: "1–5 years", te: "1–5 ఏళ్లు" },
  { en: "5–12 years", te: "5–12 ఏళ్లు" },
  { en: "12–18 years", te: "12–18 ఏళ్లు" },
  { en: "Adult", te: "పెద్దవారు" },
]
