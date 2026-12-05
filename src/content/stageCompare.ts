/** "Right way / wrong way" summary for each guide stage. Drawn from that stage's own checks and mistakes. */
type T = { en: string; hi: string };
export type SketchKind = "plinth" | "foundation" | "cover" | "joints" | "terrace" | "pipe" | "tile";
export interface Pair {
  right: T;
  wrong: T;
}
export interface StageCompare {
  sketch?: SketchKind;
  pairs: Pair[];
}

import { STRUCT } from "./structureGuide";

export const STAGE_COMPARE: Record<string, StageCompare> = {
  ...Object.fromEntries(STRUCT.map((x) => [x.slug, { pairs: x.pairs }])),
  "construction-budget": {
    pairs: [
      { right: { en: "Budget for land papers, approvals, furnishing and a spare amount", hi: "बजट में प्लॉट के कागज़, अप्रूवल, फ़र्निशिंग और अलग से रिज़र्व रकम रखें" }, wrong: { en: "Budget only for rate × area", hi: "सिर्फ़ रेट × एरिया का बजट बनाना" } },
      { right: { en: "Compare two or three quotes item by item", hi: "दो-तीन कोटेशन हर आइटम के हिसाब से मिलाएं" }, wrong: { en: "Fix one contractor on a lump-sum talk", hi: "एक ठेकेदार को सिर्फ़ मुंह-ज़बानी रकम पर फ़ाइनल करना" } },
      { right: { en: "Know your EMI and loan terms before work starts", hi: "काम शुरू करने से पहले EMI और लोन की शर्तें जान लें" }, wrong: { en: "Start first, arrange money later", hi: "पहले काम शुरू, पैसे का इंतज़ाम बाद में" } },
    ],
  },
  "land-documents": {
    pairs: [
      { right: { en: "Check that the papers are in the seller's name and match the plot", hi: "देखें कि कागज़ बेचने वाले के नाम हैं और प्लॉट से मेल खाते हैं" }, wrong: { en: "Trust a photocopy or the seller's word", hi: "फ़ोटोकॉपी या बेचने वाले की बात पर भरोसा" } },
      { right: { en: "Take an encumbrance certificate to see there is no loan or dispute", hi: "एन्कम्ब्रेंस सर्टिफ़िकेट लें, ताकि पता चले कोई लोन या विवाद नहीं है" }, wrong: { en: "Skip it because the plot looks clean", hi: "प्लॉट साफ़ दिखता है, इसलिए छोड़ देना" } },
      { right: { en: "Measure the plot on the ground against the papers", hi: "प्लॉट को ज़मीन पर नापकर कागज़ से मिलाएं" }, wrong: { en: "Assume the written area is the real area", hi: "मान लेना कि कागज़ का एरिया ही असली है" } },
    ],
  },
  "building-approvals": {
    pairs: [
      { right: { en: "Start work after the map is sanctioned; keep the approved copy on site", hi: "नक्शा मंज़ूर होने के बाद काम शुरू करें; मंज़ूर कॉपी साइट पर रखें" }, wrong: { en: "Start on a promise that the file is in process", hi: "फ़ाइल प्रोसेस में है, इस वादे पर काम शुरू करना" } },
      { right: { en: "Build within the sanctioned setbacks and floors", hi: "मंज़ूर सेटबैक और मंज़िलों के अंदर ही बनाएं" }, wrong: { en: "Add a room or floor beyond the map", hi: "नक्शे से बाहर एक कमरा या मंज़िल बढ़ा देना" } },
      { right: { en: "Pay fees against an official receipt", hi: "फ़ीस आधिकारिक रसीद के साथ भरें" }, wrong: { en: "Hand cash to a middleman with no receipt", hi: "बिना रसीद बिचौलिए को नकद देना" } },
    ],
  },
  "house-planning": {
    pairs: [
      { right: { en: "Get a plan with dimensions, plus structural, electrical and plumbing drawings", hi: "नाप वाला नक्शा लें, साथ में स्ट्रक्चरल, इलेक्ट्रिकल और प्लंबिंग ड्रॉइंग" }, wrong: { en: "Start from one rough sketch", hi: "एक कच्चे स्केच से काम शुरू करना" } },
      { right: { en: "Check room sizes, doors and windows on paper first", hi: "पहले कागज़ पर कमरों के साइज़, दरवाज़े और खिड़कियां जांचें" }, wrong: { en: "Change room sizes on site after columns are cast", hi: "कॉलम ढलने के बाद साइट पर कमरों के साइज़ बदलना" } },
      { right: { en: "Walk through the plan with your family: furniture, light, air", hi: "परिवार के साथ नक्शा देखें: फ़र्नीचर, रोशनी, हवा" }, wrong: { en: "Copy a neighbour's plan made for a different plot", hi: "दूसरे प्लॉट के लिए बना पड़ोसी का नक्शा कॉपी करना" } },
    ],
  },
  "contractor-agreement": {
    pairs: [
      { right: { en: "Written agreement: scope, rate, stage-wise payment, timeline", hi: "लिखित एग्रीमेंट: काम, रेट, चरण के हिसाब से भुगतान, समय-सीमा" }, wrong: { en: "A verbal deal", hi: "सिर्फ़ मुंह-ज़बानी सौदा" } },
      { right: { en: "Pay after each stage is checked", hi: "हर चरण जांचने के बाद भुगतान करें" }, wrong: { en: "Pay a large advance before work starts", hi: "काम शुरू होने से पहले बड़ी एडवांस रकम देना" } },
      { right: { en: "Write down material brand and who buys it", hi: "मटीरियल का ब्रांड और कौन खरीदेगा, लिखें" }, wrong: { en: "Leave materials as per site need", hi: "मटीरियल को साइट की ज़रूरत पर छोड़ देना" } },
    ],
  },
  "house-construction-site-preparation": {
    sketch: "plinth",
    pairs: [
      { right: { en: "Mark from the approved map and check that both diagonals are equal", hi: "मंज़ूर नक्शे से मार्किंग करें और दोनों विकर्ण बराबर जांचें" }, wrong: { en: "Mark by the mason's eye", hi: "राजमिस्त्री की नज़र से मार्किंग" } },
      { right: { en: "Fix a benchmark and note the plinth level against the road", hi: "बेंचमार्क तय करें और सड़क से प्लिंथ का लेवल लिखें" }, wrong: { en: "No reference level, so the plinth is argued about later", hi: "कोई रेफ़रेंस लेवल नहीं, बाद में प्लिंथ पर बहस" } },
      { right: { en: "Keep cement in a dry shed, raised off the ground", hi: "सीमेंट सूखे शेड में, ज़मीन से ऊपर रखें" }, wrong: { en: "Cement bags on bare ground in the open", hi: "सीमेंट की बोरियां खुली ज़मीन पर" } },
    ],
  },
  "house-foundation-construction-steps": {
    sketch: "foundation",
    pairs: [
      { right: { en: "Depth and type follow the soil test and the drawing", hi: "गहराई और नींव का प्रकार मिट्टी की जांच और ड्रॉइंग के हिसाब से" }, wrong: { en: "Digging less than drawn to save time", hi: "समय बचाने के लिए ड्रॉइंग से कम खुदाई" } },
      { right: { en: "PCC bed first, then steel with cover blocks", hi: "पहले PCC बेड, फिर कवर ब्लॉक के साथ सरिया" }, wrong: { en: "Steel resting directly on soil", hi: "सरिया सीधे मिट्टी पर" } },
      { right: { en: "Cure for at least 7 days", hi: "कम से कम 7 दिन तराई (क्योरिंग)" }, wrong: { en: "No curing, or a day or two", hi: "तराई नहीं, या सिर्फ़ एक-दो दिन" } },
    ],
  },
  "rcc-column-beam-slab-construction-steps": {
    sketch: "cover",
    pairs: [
      { right: { en: "Bars as drawn: diameter, number, spacing, with cover blocks", hi: "सरिया ड्रॉइंग के अनुसार: मोटाई, संख्या, दूरी, कवर ब्लॉक के साथ" }, wrong: { en: "A thinner bar swapped in to save steel", hi: "सरिया बचाने के लिए पतला सरिया लगाना" } },
      { right: { en: "Fix sleeves and conduits before the pour", hi: "ढलाई से पहले स्लीव और कंड्यूट लगाएं" }, wrong: { en: "Drill through the beam later", hi: "बाद में बीम में ड्रिल करना" } },
      { right: { en: "Keep props until the engineer says they can go", hi: "इंजीनियर कहे तब तक प्रॉप्स रखें" }, wrong: { en: "Remove props early to reuse them", hi: "दोबारा इस्तेमाल के लिए प्रॉप्स जल्दी हटाना" } },
    ],
  },
  "brick-wall-construction-checklist": {
    sketch: "joints",
    pairs: [
      { right: { en: "Soaked bricks, full and even joints", hi: "भीगी हुई ईंटें, भरे हुए और बराबर जोड़" }, wrong: { en: "Dry bricks that pull water out of the mortar", hi: "सूखी ईंटें जो मसाले का पानी खींच लेती हैं" } },
      { right: { en: "Check the wall with a plumb bob and spirit level", hi: "साहुल और लेवल से दीवार जांचें" }, wrong: { en: "Thick joints to hide a crooked wall", hi: "टेढ़ी दीवार छिपाने के लिए मोटे जोड़" } },
      { right: { en: "Lintel rests at least 150 mm on each side", hi: "लिंटल हर तरफ़ कम से कम 150 mm टिका हो" }, wrong: { en: "Too little bearing, or no lintel", hi: "बहुत कम टिकाव, या लिंटल ही नहीं" } },
    ],
  },
  "terrace-waterproofing-roof-slab-steps": {
    sketch: "terrace",
    pairs: [
      { right: { en: "Clean, dry slab; slope towards every outlet", hi: "साफ़, सूखा स्लैब; हर आउटलेट की तरफ़ ढलान" }, wrong: { en: "Coating on a dirty or damp slab, with no slope", hi: "गंदे या गीले स्लैब पर कोटिंग, ढलान नहीं" } },
      { right: { en: "48-hour water test before tiles", hi: "टाइल से पहले 48 घंटे का पानी टेस्ट" }, wrong: { en: "Tiles laid before the test", hi: "टेस्ट से पहले टाइल लगा देना" } },
      { right: { en: "Written warranty and material bills", hi: "लिखित वारंटी और मटीरियल के बिल" }, wrong: { en: "A one-line verbal promise", hi: "एक लाइन का मुंह-ज़बानी वादा" } },
    ],
  },
  "house-electrical-plumbing-checklist-before-plaster": {
    sketch: "pipe",
    pairs: [
      { right: { en: "Point positions signed off room by room before chasing", hi: "चेज़िंग से पहले कमरे-दर-कमरे पॉइंट की जगह तय" }, wrong: { en: "Deciding points after the chasing is done", hi: "चेज़िंग होने के बाद पॉइंट तय करना" } },
      { right: { en: "ISI-marked wire and pipe, earthing done", hi: "ISI वाला तार और पाइप, अर्थिंग की हुई" }, wrong: { en: "Thin non-ISI wire, no earthing", hi: "पतला बिना ISI तार, अर्थिंग नहीं" } },
      { right: { en: "Water lines pressure-tested for 24 hours", hi: "पानी की लाइनों का 24 घंटे प्रेशर टेस्ट" }, wrong: { en: "Burying pipes untested", hi: "बिना टेस्ट पाइप दबा देना" } },
    ],
  },
  "plaster-flooring-tiles-doors-windows-checklist": {
    sketch: "tile",
    pairs: [
      { right: { en: "Tiles with full contact; tap test finds no hollow", hi: "टाइल पूरी चिपकी हुई; ठोकने पर खोखली आवाज़ नहीं" }, wrong: { en: "Tiles on dabs of mortar, leaving hollow spots", hi: "मसाले के गुच्छों पर टाइल, बीच में खोखली जगह" } },
      { right: { en: "Bathroom floor slopes to the drain, waterproofing tested first", hi: "बाथरूम का फ़र्श नाली की तरफ़ ढलान पर, पहले वॉटरप्रूफिंग टेस्ट" }, wrong: { en: "Flat floor, water stands", hi: "सपाट फ़र्श, पानी रुकता है" } },
      { right: { en: "Plaster cured about 7 days", hi: "प्लास्टर की लगभग 7 दिन तराई" }, wrong: { en: "Plaster on a dusty wall, never cured", hi: "धूल भरी दीवार पर प्लास्टर, तराई नहीं" } },
    ],
  },
  "house-painting-finishing-steps": {
    pairs: [
      { right: { en: "Dry wall, two coats of putty, primer, then paint", hi: "सूखी दीवार, दो कोट पुट्टी, प्राइमर, फिर पेंट" }, wrong: { en: "Painting over damp or dusty plaster", hi: "गीले या धूल भरे प्लास्टर पर पेंट" } },
      { right: { en: "Sealed tins of the agreed brand, opened on site", hi: "तय ब्रांड के सीलबंद डिब्बे, साइट पर खुलें" }, wrong: { en: "Paint thinned with water to make it last", hi: "पेंट ज़्यादा चलाने के लिए पानी मिलाना" } },
      { right: { en: "Fix switch plates after painting", hi: "पेंट के बाद स्विच प्लेट लगाएं" }, wrong: { en: "Fix fittings first and paint around them", hi: "पहले फ़िटिंग लगाकर उनके आसपास पेंट करना" } },
    ],
  },
  "house-handover-completion-certificate-checklist": {
    pairs: [
      { right: { en: "Signed snag list, then final payment", hi: "साइन की हुई स्नैग लिस्ट, फिर आख़िरी भुगतान" }, wrong: { en: "Pay the full bill before the snag list is cleared", hi: "स्नैग लिस्ट पूरी होने से पहले पूरा बिल देना" } },
      { right: { en: "Completion certificate first, then move in", hi: "पहले कम्प्लीशन सर्टिफ़िकेट, फिर गृह प्रवेश" }, wrong: { en: "Move in first and face a bank or sale problem", hi: "पहले रहना शुरू, बाद में बैंक या बिक्री की दिक्कत" } },
      { right: { en: "Keep drawings, warranties and photos in one file", hi: "ड्रॉइंग, वारंटी और फ़ोटो एक फ़ाइल में रखें" }, wrong: { en: "Leave without them, so repairs are guesswork", hi: "इनके बिना लौटना, फिर मरम्मत अंदाज़े से" } },
    ],
  },
};
