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
    en: "These photographs are cropped from the hospital’s own department posters. A morning at the hospital can replace them. We will not use stock faces.",
    te: "ఈ ఫోటోలు ఆసుపత్రి డిపార్ట్‌మెంట్ పోస్టర్ల నుంచి కత్తిరించినవి. ఆసుపత్రిలో ఒక ఉదయం వాటి స్థానంలో కొత్తవి రావచ్చు. స్టాక్ ముఖాలు పెట్టం.",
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
    en: "Pediatrics and neonatology are still why families come. The same building also has general medicine, surgery, endocrinology, neurology, and critical care that stays open.",
    te: "కుటుంబాలు ఇక్కడికి పిల్లల వైద్యం, నవజాత శిశు సంరక్షణ కోసమే వస్తాయి. అదే భవనంలో జనరల్ మెడిసిన్, శస్త్రచికిత్స, ఎండోక్రైనాలజీ, న్యూరాలజీ, రాత్రంతా తెరిచి ఉండే క్రిటికల్ కేర్ కూడా ఉన్నాయి.",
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
    title: { en: "Pediatrics", te: "పిల్లల వైద్యం" },
    summary: {
      en: "Infants and children. This is the practice the hospital was built around.",
      te: "పసిపిల్లలు, పిల్లలు. ఆసుపత్రి దీని చుట్టూనే నిలిచింది.",
    },
    body: {
      en: "Day-to-day illness, growth, and feeding. Dr Pradeep Kumar Kurapati, MD (Paed), leads this wing. Dr V. Brahma Kumar, MD (Paed), practises beside him.",
      te: "రోజువారీ జబ్బులు, పెరుగుదల, పాలివ్వడం. డా. ప్రదీప్ కుమార్ కురపాటి, ఎండీ (పీడ్), ఈ విభాగాన్ని నడుపుతారు. డా. వి. బ్రహ్మ కుమార్, ఎండీ (పీడ్), ఆయన పక్కనే చూస్తారు.",
    },
  },
  {
    id: "neonatology",
    title: { en: "Neonatology", te: "నవజాత శిశు సంరక్షణ" },
    summary: {
      en: "Newborn care, including the work a baby cannot wait for.",
      te: "నవజాత శిశు సంరక్షణ. శిశువు ఆగలేని పని కూడా.",
    },
    body: {
      en: "Dr Bhaskar Reddy, MD (Paed), FNNF, is the neonatologist named on the hospital’s pediatrics poster. Dr Pradeep Kumar Kurapati is listed as a neonatologist as well. A newborn who will not feed, is breathing hard, or turns yellow on the first day should come to casualty.",
      te: "ఆసుపత్రి పిల్లల పోస్టర్‌లో నవజాత శిశు వైద్యులుగా డా. భాస్కర్ రెడ్డి, ఎండీ (పీడ్), ఎఫ్‌ఎన్‌ఎన్‌ఎఫ్ పేరు ఉంది. డా. ప్రదీప్ కుమార్ కురపాటి కూడా నవజాత శిశు వైద్యులుగా ఉన్నారు. పాలు తాగని, శ్వాస కష్టంగా ఉన్న, లేక మొదటి రోజే పసుపు రంగు వచ్చిన శిశువును క్యాజువాలిటీకి తీసుకురండి.",
    },
  },
  {
    id: "intensive",
    title: { en: "Critical care, 24×7", te: "క్రిటికల్ కేర్, 24×7" },
    summary: {
      en: "NICU, PICU, and a casualty door that stays open all night.",
      te: "ఎన్‌ఐసీయూ, పీఐసీయూ, రాత్రంతా తెరిచి ఉండే క్యాజువాలిటీ.",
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
    title: { en: "General medicine", te: "జనరల్ మెడిసిన్" },
    summary: {
      en: "Adult illness, long-term conditions, and the emergency side of the same campus.",
      te: "పెద్దల జబ్బులు, దీర్ఘకాల వ్యాధులు, అదే క్యాంపస్‌లో ఎమర్జెన్సీ.",
    },
    body: {
      en: "Dr Sadhan Siddarth, MD (Gen. Med), is listed for general medicine and emergency. Call the desk and ask who is on the floor that day.",
      te: "జనరల్ మెడిసిన్ మరియు ఎమర్జెన్సీకి డా. సాధన్ సిద్ధార్థ్, ఎండీ (జనరల్ మెడిసిన్). ఆ రోజు ఎవరు ఉంటారో డెస్క్‌ను అడగండి.",
    },
  },
  {
    id: "surgery",
    title: { en: "General and laparoscopic surgery", te: "జనరల్ & లాపరోస్కోపిక్ సర్జరీ" },
    summary: {
      en: "Minimally invasive surgery and general surgical care.",
      te: "తక్కువ కోతతో శస్త్రచికిత్స, జనరల్ సర్జరీ.",
    },
    body: {
      en: "Dr N. Anil Kumar, MS (Gen. Surgery), is listed for laparoscopic and general surgery. Families coming for an operation should call and ask which surgeon is operating. This page does not invent a theatre list.",
      te: "లాపరోస్కోపిక్, జనరల్ సర్జరీకి డా. ఎన్. అనిల్ కుమార్, ఎంఎస్ (జనరల్ సర్జరీ). ఆపరేషన్ కోసం వచ్చే కుటుంబాలు ఆ రోజు ఏ సర్జన్ ఉంటారో కాల్ చేసి అడగాలి. ఈ పేజీ థియేటర్ లిస్టు కల్పించదు.",
    },
  },
  {
    id: "pediatric-surgery",
    title: { en: "Pediatric surgery", te: "పిల్లల శస్త్రచికిత్స" },
    summary: {
      en: "Operations for infants, children, and adolescents.",
      te: "శిశువులు, పిల్లలు, యుక్తవయస్కుల ఆపరేషన్లు.",
    },
    body: {
      en: "Dr Ravindar, MS, MCh, is the pediatric surgeon on the hospital’s surgery poster. His full name is not printed there. Parents booking a child’s operation should confirm the surgeon with the desk.",
      te: "ఆసుపత్రి సర్జరీ పోస్టర్‌లో పిల్లల శస్త్రచికిత్స నిపుణులుగా డా. రవీందర్, ఎంఎస్, ఎంసీహెచ్. పూర్తి పేరు అక్కడ లేదు. పిల్లల ఆపరేషన్ బుక్ చేసే తల్లిదండ్రులు సర్జన్‌ను డెస్క్‌తో ధృవీకరించుకోవాలి.",
    },
  },
  {
    id: "endocrinology",
    title: { en: "Endocrinology", te: "ఎండోక్రైనాలజీ" },
    summary: {
      en: "Hormones, diabetes, and endocrine disorders.",
      te: "హార్మోన్లు, మధుమేహం, ఎండోక్రైన్ సమస్యలు.",
    },
    body: {
      en: "Dr Muzeeb Afzal, MD, DM (Endo), is the endocrinologist named on the hospital’s poster.",
      te: "ఆసుపత్రి పోస్టర్‌లో ఎండోక్రైనాలజిస్ట్‌గా డా. ముజీబ్ అఫ్జల్, ఎండీ, డీఎం (ఎండో).",
    },
  },
  {
    id: "neurology",
    title: { en: "Neurology", te: "న్యూరాలజీ" },
    summary: {
      en: "A consultant neurophysician on the same campus.",
      te: "అదే క్యాంపస్‌లో కన్సల్టెంట్ న్యూరోఫిజీషియన్.",
    },
    body: {
      en: "Dr Katragadda Prasanthi, MD (Gen. Med), DM Neurology, is the consultant neurophysician. She is a gold medalist from Coimbatore Government Medical College. Her poster names movement disorders, and Botox and nerve blocks, as the work she specialises in. That poster’s longer condition list is not a guide for diagnosing at home.",
      te: "కన్సల్టెంట్ న్యూరోఫిజీషియన్ డా. కత్రగడ్డ ప్రశాంతి, ఎండీ (జనరల్ మెడిసిన్), డీఎం న్యూరాలజీ. కోయంబత్తూరు ప్రభుత్వ వైద్య కళాశాల గోల్డ్ మెడలిస్ట్. ఆమె పోస్టర్ మూవ్‌మెంట్ డిజార్డర్స్, బోటాక్స్ మరియు నరాల బ్లాక్స్‌ను ఆమె ప్రత్యేకతగా చెబుతుంది. ఆ పోస్టర్‌లోని పొడవైన వ్యాధుల జాబితా ఇంట్లో రోగం నిర్ధారించుకోవడానికి కాదు.",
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
  photo: string
  initials: string
  tone: "leaf" | "clay" | "ink"
  group: "children" | "adults" | "surgery"
  name: Copy
  role: Copy
  degrees: string[]
  focus: Copy
  paragraphs: Record<Lang, string[]>
}

export const doctors: Doctor[] = [
  {
    slug: "pradeep-kumar-kurapati",
    photo: "/doctors/pradeep.jpg",
    initials: "PK",
    tone: "leaf",
    group: "children",
    name: { en: "Dr Pradeep Kumar Kurapati", te: "డా. ప్రదీప్ కుమార్ కురపాటి" },
    role: {
      en: "Pediatrician and neonatologist",
      te: "పిల్లల & నవజాత శిశు వైద్యులు",
    },
    degrees: ["MD (Paed)", "LLB", "MA (Lit)"],
    focus: {
      en: "The children’s practice, and the reason the hospital is in Khammam at all.",
      te: "పిల్లల వైద్యం, ఆసుపత్రి ఖమ్మంలో ఉండటానికి కారణం.",
    },
    paragraphs: {
      en: [
        "He grew up in Khammam. His MBBS is from Rajiv Gandhi University of Health Sciences, 2007. His MD in Paediatrics is from Sri Devaraj Urs Medical College, Kolar, 2010. A hospital poster also prints LLB and MA (Lit) beside his name. Medical registration 72929.",
        "He taught at Mamata Medical College in Khammam, then left teaching to open Kurapati Children’s Hospital. The hospital’s own site says since 2012. The Hans India, writing in 2026, dates the children’s hospital to 2011. Both can be true of a first year and a public founding. The year on the door should be the one he wants printed.",
        "A child lost to thalassemia during his training set a second line of work: blood donation, and attention for children who need transfusion again and again. He presides over YUVAM and leads SRIKA, a society for the education of girls from families with little money. He is a member of the District Legal Services Authority, Khammam, and of the legal committee of IMA Telangana.",
        "In February 2026, Agriculture Minister Tummala Nageswara Rao inaugurated the multispeciality campus at the old Abhaya building. In July 2026 the Indian Medical Association gave him the Ketan Desai Young Leader Award for the pediatric work and the community work around it.",
      ],
      te: [
        "ఆయన ఖమ్మంలో పెరిగారు. ఎంబీబీఎస్ రాజీవ్ గాంధీ యూనివర్సిటీ ఆఫ్ హెల్త్ సైన్సెస్, 2007. పీడియాట్రిక్స్‌లో ఎండీ శ్రీ దేవరాజ్ అర్స్ మెడికల్ కాలేజీ, కోలార్, 2010. ఆసుపత్రి పోస్టర్ ఆయన పేరు పక్కన ఎల్‌ఎల్‌బీ, ఎంఏ (లిట్) కూడా ముద్రించింది. వైద్య నమోదు 72929.",
        "ఖమ్మం మమత మెడికల్ కాలేజీలో బోధించి, బోధన వదిలి కురపాటి చిల్డ్రన్స్ హాస్పిటల్ తెరిచారు. ఆసుపత్రి సైట్ 2012 నుండి అంటుంది. 2026లో ది హన్స్ ఇండియా 2011 అంటుంది. మొదటి సంవత్సరం, బయట చెప్పుకున్న సంవత్సరం రెండూ కావచ్చు. తలుపు మీద ఏ సంవత్సరం ఉండాలో ఆయనే చెప్పాలి.",
        "చదువులో థలసీమియాతో ఒక పిల్లవాడిని కోల్పోవడం రెండో పనికి దారి తీసింది. రక్తదానం, మళ్లీ మళ్లీ రక్తం అవసరమైన పిల్లల జాగ్రత్త. ఆయన యువం అధ్యక్షులు. తక్కువ ఆర్థిక పరిస్థితి ఉన్న అమ్మాయిల చదువు కోసం శ్రీకను నడుపుతారు. ఖమ్మం జిల్లా లీగల్ సర్వీసెస్ అథారిటీ సభ్యులు, ఐఎంఏ తెలంగాణ లీగల్ కమిటీ సభ్యులు.",
        "ఫిబ్రవరి 2026లో వ్యవసాయ శాఖ మంత్రి తుమ్మల నాగేశ్వరరావు పాత అభయ భవనంలో మల్టీస్పెషాలిటీ క్యాంపస్‌ను ప్రారంభించారు. జూలై 2026లో ఇండియన్ మెడికల్ అసోసియేషన్ పిల్లల వైద్యానికి, దాని చుట్టూ ఉన్న సామాజిక పనికి కేతన్ దేశాయ్ యంగ్ లీడర్ అవార్డు ఇచ్చింది.",
      ],
    },
  },
  {
    slug: "brahma-kumar",
    photo: "/doctors/brahma.jpg",
    initials: "BK",
    tone: "clay",
    group: "children",
    name: { en: "Dr V. Brahma Kumar", te: "డా. వి. బ్రహ్మ కుమార్" },
    role: { en: "Pediatrician", te: "పిల్లల వైద్యులు" },
    degrees: ["MD (Paed)"],
    focus: {
      en: "Newborn intensive care and the everyday health of infants and children.",
      te: "నవజాత శిశు ఇంటెన్సివ్ కేర్, పసిపిల్లలు మరియు పిల్లల రోజువారీ ఆరోగ్యం.",
    },
    paragraphs: {
      en: [
        "The hospital’s pediatrics poster lists Dr V. Brahma Kumar, MD (Paed), as a pediatrician. This page stops there. A longer biography should come from him, in his own words, before launch.",
      ],
      te: [
        "ఆసుపత్రి పిల్లల పోస్టర్ డా. వి. బ్రహ్మ కుమార్, ఎండీ (పీడ్)ను పిల్లల వైద్యులుగా చూపిస్తుంది. ఈ పేజీ అక్కడితో ఆగుతుంది. పెద్ద పరిచయం ఆయన మాటల్లోనే, ప్రారంభానికి ముందు రావాలి.",
      ],
    },
  },
  {
    slug: "bhaskar-reddy",
    photo: "/doctors/bhaskar.jpg",
    initials: "BR",
    tone: "ink",
    group: "children",
    name: { en: "Dr Bhaskar Reddy", te: "డా. భాస్కర్ రెడ్డి" },
    role: { en: "Neonatologist", te: "నవజాత శిశు వైద్యులు" },
    degrees: ["MD (Paed)", "FNNF"],
    focus: {
      en: "Newborn care.",
      te: "నవజాత శిశు సంరక్షణ.",
    },
    paragraphs: {
      en: [
        "The hospital’s pediatrics poster lists Dr Bhaskar Reddy as a neonatologist, MD (Paed), FNNF. A longer biography should come from him before launch.",
      ],
      te: [
        "ఆసుపత్రి పిల్లల పోస్టర్ డా. భాస్కర్ రెడ్డిని నవజాత శిశు వైద్యులుగా, ఎండీ (పీడ్), ఎఫ్‌ఎన్‌ఎన్‌ఎఫ్‌గా చూపిస్తుంది. పెద్ద పరిచయం ఆయన నుంచి, ప్రారంభానికి ముందు రావాలి.",
      ],
    },
  },
  {
    slug: "anil-kumar",
    photo: "/doctors/anil.jpg",
    initials: "AK",
    tone: "ink",
    group: "surgery",
    name: { en: "Dr N. Anil Kumar", te: "డా. ఎన్. అనిల్ కుమార్" },
    role: { en: "General and laparoscopic surgeon", te: "జనరల్ & లాపరోస్కోపిక్ సర్జన్" },
    degrees: ["MS (Gen. Surgery)"],
    focus: {
      en: "Minimally invasive surgery and general surgical care.",
      te: "తక్కువ కోతతో శస్త్రచికిత్స, జనరల్ సర్జరీ.",
    },
    paragraphs: {
      en: [
        "The hospital’s surgery poster lists Dr N. Anil Kumar, MS (Gen. Surgery), for general and laparoscopic surgery. Families coming for an operation should call the desk and ask which surgeon is operating that day. This page does not invent a theatre list.",
      ],
      te: [
        "ఆసుపత్రి సర్జరీ పోస్టర్ డా. ఎన్. అనిల్ కుమార్, ఎంఎస్ (జనరల్ సర్జరీ)ను జనరల్ మరియు లాపరోస్కోపిక్ సర్జరీకి చూపిస్తుంది. ఆపరేషన్ కోసం వచ్చే కుటుంబాలు డెస్క్‌కు కాల్ చేసి ఆ రోజు ఏ సర్జన్ ఉంటారో అడగాలి. ఈ పేజీ థియేటర్ లిస్టు కల్పించదు.",
      ],
    },
  },
  {
    slug: "sadhan-siddarth",
    photo: "/doctors/sadhan.jpg",
    initials: "SS",
    tone: "leaf",
    group: "adults",
    name: { en: "Dr Sadhan Siddarth", te: "డా. సాధన్ సిద్ధార్థ్" },
    role: { en: "General medicine and emergency", te: "జనరల్ మెడిసిన్ & ఎమర్జెన్సీ" },
    degrees: ["MD (Gen. Med)"],
    focus: {
      en: "Adult medicine and the emergency side of the hospital.",
      te: "పెద్దల వైద్యం, ఆసుపత్రి ఎమర్జెన్సీ వైపు.",
    },
    paragraphs: {
      en: [
        "The hospital’s poster lists Dr Sadhan Siddarth, MD (Gen. Med), for general medicine and emergency. A longer biography should come from him before launch.",
      ],
      te: [
        "ఆసుపత్రి పోస్టర్ డా. సాధన్ సిద్ధార్థ్, ఎండీ (జనరల్ మెడిసిన్)ను జనరల్ మెడిసిన్ మరియు ఎమర్జెన్సీకి చూపిస్తుంది. పెద్ద పరిచయం ఆయన నుంచి, ప్రారంభానికి ముందు రావాలి.",
      ],
    },
  },
  {
    slug: "muzeeb-afzal",
    photo: "/doctors/muzeeb.jpg",
    initials: "MA",
    tone: "clay",
    group: "adults",
    name: { en: "Dr Muzeeb Afzal", te: "డా. ముజీబ్ అఫ్జల్" },
    role: { en: "Endocrinologist", te: "ఎండోక్రైనాలజిస్ట్" },
    degrees: ["MD", "DM (Endo)"],
    focus: {
      en: "Hormones, diabetes, and endocrine disorders.",
      te: "హార్మోన్లు, మధుమేహం, ఎండోక్రైన్ సమస్యలు.",
    },
    paragraphs: {
      en: [
        "The hospital’s endocrinology poster lists Dr Muzeeb Afzal, MD, DM (Endo). A longer biography should come from him before launch.",
      ],
      te: [
        "ఆసుపత్రి ఎండోక్రైనాలజీ పోస్టర్ డా. ముజీబ్ అఫ్జల్, ఎండీ, డీఎం (ఎండో)ను చూపిస్తుంది. పెద్ద పరిచయం ఆయన నుంచి, ప్రారంభానికి ముందు రావాలి.",
      ],
    },
  },
  {
    slug: "ravindar",
    photo: "/doctors/ravindar.jpg",
    initials: "R",
    tone: "ink",
    group: "surgery",
    name: { en: "Dr Ravindar", te: "డా. రవీందర్" },
    role: { en: "Pediatric surgeon", te: "పిల్లల శస్త్రచికిత్స నిపుణులు" },
    degrees: ["MS", "MCh"],
    focus: {
      en: "Operations for infants, children, and adolescents.",
      te: "శిశువులు, పిల్లలు, యుక్తవయస్కుల ఆపరేషన్లు.",
    },
    paragraphs: {
      en: [
        "The hospital’s surgery poster lists Dr Ravindar, MS, MCh, as the pediatric surgeon. His full name is not printed on that poster. Parents booking a child’s operation should confirm the surgeon with the desk.",
      ],
      te: [
        "ఆసుపత్రి సర్జరీ పోస్టర్ డా. రవీందర్, ఎంఎస్, ఎంసీహెచ్‌ను పిల్లల శస్త్రచికిత్స నిపుణులుగా చూపిస్తుంది. పూర్తి పేరు ఆ పోస్టర్‌లో లేదు. పిల్లల ఆపరేషన్ బుక్ చేసే తల్లిదండ్రులు సర్జన్‌ను డెస్క్‌తో ధృవీకరించుకోవాలి.",
      ],
    },
  },
  {
    slug: "katragadda-prasanthi",
    photo: "/doctors/prasanthi.jpg",
    initials: "KP",
    tone: "clay",
    group: "adults",
    name: { en: "Dr Katragadda Prasanthi", te: "డా. కత్రగడ్డ ప్రశాంతి" },
    role: { en: "Consultant neurophysician", te: "కన్సల్టెంట్ న్యూరోఫిజీషియన్" },
    degrees: ["MD (Gen. Med)", "DM (Neurology)"],
    focus: {
      en: "Movement disorders, Botox, and nerve blocks.",
      te: "మూవ్‌మెంట్ డిజార్డర్స్, బోటాక్స్, నరాల బ్లాక్స్.",
    },
    paragraphs: {
      en: [
        "The hospital’s neurology poster lists Dr Katragadda Prasanthi, MD (General Medicine), DM Neurology, as consultant neurophysician. She is a gold medalist from Coimbatore Government Medical College. The poster names movement disorders, and Botox and nerve blocks, as her specialist work.",
        "The same poster prints a long list of conditions. This page does not repeat that list. It is not a way to decide, at home, what a symptom is.",
      ],
      te: [
        "ఆసుపత్రి న్యూరాలజీ పోస్టర్ డా. కత్రగడ్డ ప్రశాంతి, ఎండీ (జనరల్ మెడిసిన్), డీఎం న్యూరాలజీని కన్సల్టెంట్ న్యూరోఫిజీషియన్‌గా చూపిస్తుంది. కోయంబత్తూరు ప్రభుత్వ వైద్య కళాశాల గోల్డ్ మెడలిస్ట్. పోస్టర్ మూవ్‌మెంట్ డిజార్డర్స్, బోటాక్స్ మరియు నరాల బ్లాక్స్‌ను ఆమె ప్రత్యేకతగా చెబుతుంది.",
        "అదే పోస్టర్‌లో వ్యాధుల పొడవైన జాబితా ఉంది. ఈ పేజీ దాన్ని మళ్లీ రాయదు. ఇంట్లో లక్షణం ఏమిటో నిర్ణయించుకోవడానికి అది కాదు.",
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
