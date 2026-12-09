/**
 * "Structure rules" pages: material tests, steel, cover blocks, slab steel, shuttering, concrete, curing and masonry.
 * Values are the usual IS-code / site-practice figures for a small house (IS 456, IS 1786, IS 1077, IS 2250).
 * The structural drawing and the engineer on site always decide; every page says so.
 */
export type T = { en: string; hi: string };
export interface Faq {
  q: T;
  a: T;
}
export interface Pair {
  right: T;
  wrong: T;
}
export interface StructPage {
  slug: string;
  short: T;
  title: T;
  metaTitle: T;
  description: T;
  lead: T;
  know: T[];
  values: { label: T; value: T }[];
  check: T[];
  mistakes: T[];
  pairs: Pair[];
  /** Caption for the 3D right/wrong picture at /home/structure/<slug>.webp (shown only once the file exists). */
  rw: { alt: T; wrong: T; right: T };
  faqs: Faq[];
  yt: string;
}

const t = (en: string, hi: string): T => ({ en, hi });
const pair = (rEn: string, rHi: string, wEn: string, wHi: string): Pair => ({ right: t(rEn, rHi), wrong: t(wEn, wHi) });

export const STRUCT_NOTE: T = t(
  "Figures here are typical IS-code and site-practice values for a small house. The structural drawing and your engineer's instruction always come first.",
  "यहाँ के आंकड़े छोटे घर के लिए आम IS-कोड और साइट-प्रैक्टिस वाले हैं। स्ट्रक्चरल ड्रॉइंग और आपके इंजीनियर का निर्देश हमेशा पहले आता है।",
);

export const STRUCT: StructPage[] = [
  {
    slug: "construction-material-tests-at-site",
    short: t("Material tests at site", "साइट पर सामान की जाँच"),
    title: t("Material tests at site: cement, sand, bricks, steel and concrete", "साइट पर सामान की जाँच: सीमेंट, रेत, ईंट, सरिया और कंक्रीट"),
    metaTitle: t("Material Tests at Construction Site: Cement, Sand, Brick, Steel, Cube Test", "साइट पर मटीरियल टेस्ट: सीमेंट, रेत, ईंट, सरिया, क्यूब टेस्ट"),
    description: t(
      "Simple tests an owner can do at the site for cement, sand, bricks, TMT steel and concrete, with the IS-code limits, slump test and cube test frequency.",
      "सीमेंट, रेत, ईंट, TMT सरिया और कंक्रीट की साइट पर करने लायक आसान जाँच, IS-कोड की सीमा, स्लंप टेस्ट और क्यूब टेस्ट की गिनती के साथ।",
    ),
    lead: t(
      "Weak material cannot be fixed later. Check it when it arrives, before it goes into the work. Most of these checks take ten minutes.",
      "कमज़ोर सामान बाद में ठीक नहीं होता। सामान आते ही, काम में लगने से पहले जाँचें। ज़्यादातर जाँच दस मिनट की हैं।",
    ),
    know: [
      t("Cement: look at the bag for grade, batch date and an unbroken seal. Cement older than about three months loses strength. Store bags on a raised wooden platform, away from walls, in stacks of at most ten bags, and use the oldest first.", "सीमेंट: बोरी पर ग्रेड, बैच की तारीख़ और बंद सील देखें। लगभग तीन महीने से पुराना सीमेंट कमज़ोर हो जाता है। बोरियाँ दीवार से दूर, ऊँचे लकड़ी के प्लेटफ़ॉर्म पर, ज़्यादा से ज़्यादा दस की ढेरी में रखें और पुरानी पहले इस्तेमाल करें।"),
      t("Sand: it must be clean and sharp. Fill a glass jar one-third with sand, add water, shake and leave for an hour. A thick muddy layer on top means the sand has too much silt: wash it or send it back. The lab limit comes from IS 383, so ask your engineer when in doubt.", "रेत: साफ़ और दानेदार होनी चाहिए। काँच के जार में एक-तिहाई रेत भरें, पानी डालें, हिलाएं और एक घंटा रखें। ऊपर मोटी मिट्टी की परत हो तो रेत में सिल्ट ज़्यादा है: उसे धोएं या वापस करें। लैब की सीमा IS 383 से आती है, शक हो तो इंजीनियर से पूछें।"),
      t("Bricks: a good brick gives a ringing sound when two are struck together, has sharp edges and an even red colour. Drop one from about one metre (some sites use up to 1.5 m) onto hard ground: it should not break into pieces. Soak one for 24 hours: it should not gain more than about a fifth of its weight. White powder on the wall later (efflorescence) comes from poor bricks or salty water.", "ईंट: अच्छी ईंट दो को टकराने पर घंटी जैसी आवाज़ देती है, किनारे तीखे और रंग एक-सा लाल होता है। एक ईंट को लगभग एक मीटर (कुछ साइट पर 1.5 m तक) ऊँचाई से सख़्त ज़मीन पर गिराएं: वह टुकड़ों में न टूटे। 24 घंटे भिगोने पर वज़न लगभग पाँचवें हिस्से से ज़्यादा न बढ़े। दीवार पर बाद में सफ़ेद पाउडर (efflorescence) ख़राब ईंट या खारे पानी से आता है।"),
      t("Steel: buy ISI-marked TMT bars of the grade on the drawing (usually Fe 500 or Fe 500D). Check the rolled mark on the bar. Weigh a one-metre piece: the weight should be close to diameter squared divided by 162. Light surface rust is fine; loose, flaky rust must be brushed off. Bend one bar and straighten it: it must not crack.", "सरिया: ड्रॉइंग वाले ग्रेड (आमतौर पर Fe 500 या Fe 500D) का ISI-मार्क TMT लें। सरिये पर उभरा निशान देखें। एक मीटर टुकड़ा तौलें: वज़न व्यास² ÷ 162 के आसपास हो। हल्की ऊपरी जंग ठीक है, पर परतदार जंग ब्रश से हटानी चाहिए। एक सरिया मोड़कर सीधा करें: उसमें दरार न आए।"),
      t("Concrete: for each pour the slump test shows if the mix is too wet or too dry, and cubes show the real strength after 7 and 28 days. For ready-mix, insist on the delivery slip with grade, time and quantity.", "कंक्रीट: हर ढलाई में स्लंप टेस्ट बताता है कि मिक्स ज़्यादा गीला है या सूखा, और क्यूब 7 और 28 दिन बाद असली मज़बूती दिखाते हैं। रेडी-मिक्स में ग्रेड, समय और मात्रा वाली डिलीवरी पर्ची ज़रूर लें।"),
    ],
    values: [
      { label: t("Steel weight per metre (d²/162)", "सरिये का वज़न प्रति मीटर (d²/162)"), value: t("8 mm 0.395 kg, 10 mm 0.617, 12 mm 0.888, 16 mm 1.58, 20 mm 2.47", "8 mm 0.395 kg, 10 mm 0.617, 12 mm 0.888, 16 mm 1.58, 20 mm 2.47") },
      { label: t("Allowed weight difference (IS 1786, batch)", "वज़न में छूट (IS 1786, पूरी खेप)"), value: t("About ±7% up to 10 mm, ±5% for 12 to 16 mm, ±3% above 16 mm", "लगभग ±7% (10 mm तक), ±5% (12 से 16 mm), ±3% (16 mm से ऊपर)") },
      { label: t("Brick strength and water uptake (IS 1077)", "ईंट की मज़बूती और पानी सोखना (IS 1077)"), value: t("At least 3.5 N/mm², water uptake not above 20%", "कम से कम 3.5 N/mm², पानी सोखना 20% से ज़्यादा नहीं") },
      { label: t("Sand jar test (silt layer)", "रेत का जार टेस्ट (सिल्ट की परत)"), value: t("About 8% of the sand height or less; lab limit is in IS 383", "रेत की ऊँचाई का लगभग 8% या कम; लैब की सीमा IS 383 में है") },
      { label: t("Concrete cube", "कंक्रीट क्यूब"), value: t("150 mm cube, 3 cubes per sample, tested at 7 and 28 days", "150 mm का क्यूब, हर सैंपल के 3 क्यूब, 7 और 28 दिन पर टेस्ट") },
      { label: t("Cube samples (IS 456)", "क्यूब सैंपल (IS 456)"), value: t("1 to 5 m³: 1 sample; 6 to 15: 2; 16 to 30: 3; 31 to 50: 4; above 50: 4 plus 1 for each extra 50 m³", "1 से 5 m³: 1 सैंपल; 6 से 15: 2; 16 से 30: 3; 31 से 50: 4; 50 से ऊपर: 4 और हर अतिरिक्त 50 m³ पर 1") },
      { label: t("Slump (IS 456)", "स्लंप (IS 456)"), value: t("About 75 to 100 mm for ordinary house RCC with a plasticiser (IS 456 lists 25 to 75 mm for lightly and 50 to 100 mm for heavily reinforced sections); pumped concrete a little higher", "साधारण घर के RCC में प्लास्टिसाइज़र के साथ लगभग 75 से 100 mm (IS 456 में हल्के सरिये के लिए 25 से 75 mm और भारी सरिये के लिए 50 से 100 mm है); पंप वाला कंक्रीट थोड़ा ज़्यादा") },
    ],
    check: [
      t("Cement bags are sealed, dated and stored off the floor", "सीमेंट की बोरियाँ सील वाली, तारीख़ वाली और ज़मीन से ऊपर रखी हैं"),
      t("Sand jar test shows only a thin silt layer", "रेत के जार टेस्ट में सिल्ट की पतली परत ही दिखी"),
      t("Bricks ring when struck, pass the drop test and are not over-burnt or cracked", "ईंटें टकराने पर बजती हैं, ड्रॉप टेस्ट में पास हैं और जली या चटकी नहीं हैं"),
      t("Steel carries the ISI mark, the grade on the drawing, and the one-metre weight is close to d²/162", "सरिये पर ISI मार्क और ड्रॉइंग वाला ग्रेड है, और एक मीटर का वज़न d²/162 के पास है"),
      t("Slump is taken at every pour and cubes are made, marked with date and location, and cured in water", "हर ढलाई में स्लंप लिया गया, क्यूब बने, तारीख़ और जगह के साथ निशान लगे और पानी में क्योर हुए"),
    ],
    mistakes: [
      t("Accepting steel without weighing it, or mixed brands on one drawing", "बिना तौले सरिया लेना, या एक ड्रॉइंग में अलग-अलग ब्रांड मिलाना"),
      t("Using lumpy or wet cement because it was already bought", "गांठ वाला या गीला सीमेंट इसलिए लगाना कि ख़रीदा जा चुका है"),
      t("Taking cubes only when the engineer visits, not at every pour", "क्यूब सिर्फ़ तब बनाना जब इंजीनियर आए, हर ढलाई में नहीं"),
      t("Adding water at site to make concrete flow, then taking the cube from a different batch", "कंक्रीट बहाने के लिए साइट पर पानी मिलाना, और क्यूब किसी और बैच से लेना"),
    ],
    pairs: [
      pair("Weigh a one-metre bar and check the ISI mark", "एक मीटर सरिया तौलें और ISI मार्क देखें", "Accept steel by looks and the dealer's word", "सरिया दिखावट और दुकानदार की बात पर लेना"),
      pair("Keep cement on a raised platform, oldest first", "सीमेंट ऊँचे प्लेटफ़ॉर्म पर रखें, पुरानी पहले", "Stack bags on bare, damp floor for weeks", "बोरियाँ हफ़्तों तक गीली नंगी ज़मीन पर रखना"),
      pair("Cubes made at every pour, cured in water", "हर ढलाई में क्यूब बनें और पानी में क्योर हों", "No cubes, or cubes left in the sun", "क्यूब बने ही नहीं, या धूप में पड़े रहे"),
    ],
    rw: {
      alt: t("Wrong vs right material checks at site", "साइट पर सामान जाँच: ग़लत बनाम सही"),
      wrong: t("steel and cement accepted without any check", "सरिया और सीमेंट बिना किसी जाँच के ले लिए"),
      right: t("weighing steel, jar test for sand, brick drop test, slump and cube", "सरिया तौला, रेत का जार टेस्ट, ईंट ड्रॉप टेस्ट, स्लंप और क्यूब"),
    },
    faqs: [
      { q: t("Is the cube test really needed for a small house?", "क्या छोटे घर में भी क्यूब टेस्ट ज़रूरी है?"), a: t("Yes. It is the only proof of what strength went into the slab and columns. A set of three cubes costs very little compared with the structure.", "हाँ। स्लैब और कॉलम में असल में कितनी मज़बूती गई, इसका यही एक सबूत है। तीन क्यूब का ख़र्च ढाँचे के मुक़ाबले बहुत कम है।") },
      { q: t("What if a cube fails at 28 days?", "28 दिन पर क्यूब फ़ेल हो जाए तो?"), a: t("Tell your structural engineer at once. They may ask for a core test or a rebound hammer test on that part before any more load goes on it.", "तुरंत अपने स्ट्रक्चरल इंजीनियर को बताएं। वे उस हिस्से पर और लोड आने से पहले कोर टेस्ट या रिबाउंड हैमर टेस्ट करवा सकते हैं।") },
    ],
    yt: "सीमेंट रेत ईंट सरिया साइट पर टेस्ट कैसे करें",
  },
  {
    slug: "steel-bar-bending-hook-lap-length",
    short: t("Steel bars: bend, hook, lap", "सरिया: मोड़, हुक, लैप"),
    title: t("Steel bars: bending, hook size, lap length and spacing", "सरिया: मोड़ना, हुक का साइज़, लैप लंबाई और गैप"),
    metaTitle: t("Steel Bar Bending, Hook Size and Lap Length in House Construction", "सरिया बेंडिंग, हुक साइज़ और लैप लंबाई: घर निर्माण में"),
    description: t(
      "How steel bars are cut, bent and tied in a house: stirrup hook at 135 degrees, lap length, bar spacing and column steel rules from IS 456, with a site checklist.",
      "घर में सरिया कैसे काटा, मोड़ा और बाँधा जाता है: 135 डिग्री स्टिरप हुक, लैप लंबाई, गैप और कॉलम के सरिये के IS 456 नियम, साइट चेकलिस्ट के साथ।",
    ),
    lead: t(
      "Concrete takes compression; steel takes the pull. If a bar is too thin, too far apart or joined badly, the house is weak even if the concrete is good. Everything below should match the bar bending schedule on the drawing.",
      "कंक्रीट दबाव सहता है, सरिया खिंचाव। सरिया पतला, दूर-दूर या ग़लत जुड़ा हो तो कंक्रीट अच्छा होने पर भी घर कमज़ोर रहता है। नीचे की हर बात ड्रॉइंग की बार बेंडिंग शेड्यूल से मिलनी चाहिए।",
    ),
    know: [
      t("Cutting and bending: bars are cut with a cutter or bar-cutting machine, never with gas flame, and bent cold around a former, slowly. A sharp kink or a bend that is heated can crack the bar.", "कटिंग और बेंडिंग: सरिया कटर या बार-कटिंग मशीन से कटता है, गैस की लौ से कभी नहीं, और ठंडा ही फ़ॉर्मर पर धीरे-धीरे मोड़ा जाता है। तीखा मोड़ या गरम करके मोड़ने से सरिया चटक सकता है।"),
      t("Stirrup (ring) hook: the stirrup ends in a 135 degree hook with a straight tail of at least six times the bar diameter (not below 65 mm), bent into the concrete core. A 90 degree hook opens up when the concrete is vibrated, so it is not accepted at beam-column joints.", "स्टिरप (रिंग) हुक: स्टिरप का सिरा 135 डिग्री के हुक में ख़त्म होता है, जिसकी सीधी पूँछ सरिये के व्यास की कम से कम छह गुना (65 mm से कम नहीं) हो और कंक्रीट के अंदर की ओर मुड़ी हो। 90 डिग्री हुक वाइब्रेशन में खुल जाता है, इसलिए बीम-कॉलम जोड़ पर मान्य नहीं।"),
      t("Lap length: when one bar is joined to another by overlapping, the overlap must be long enough to pass the force. For Fe 500 steel in M20 concrete it is usually about 40 to 60 times the bar diameter in tension, a little less in compression; the drawing gives the exact number. Do not lap more than half the bars at one section, stagger the laps, and keep them away from the beam-column joint.", "लैप लंबाई: जब एक सरिया दूसरे से ओवरलैप करके जोड़ा जाता है तो ओवरलैप इतना लंबा हो कि बल आगे जा सके। M20 कंक्रीट में Fe 500 सरिये के लिए खिंचाव में यह आमतौर पर व्यास का लगभग 40 से 60 गुना होता है, दबाव में थोड़ा कम; सही संख्या ड्रॉइंग में होती है। एक सेक्शन में आधे से ज़्यादा सरिये न जोड़ें, लैप आगे-पीछे रखें और बीम-कॉलम जोड़ से दूर रखें।"),
      t("Where to lap: in a column, lap just above the floor, in the middle third of the height, not at the joint. In a beam, bottom bars are lapped near the supports and top bars near mid-span.", "कहाँ लैप करें: कॉलम में फ़र्श के ठीक ऊपर, ऊँचाई के बीच के तिहाई हिस्से में, जोड़ पर नहीं। बीम में नीचे के सरिये सपोर्ट के पास और ऊपर के सरिये बीच में जोड़े जाते हैं।"),
      t("Spacing: the clear gap between two bars should be at least the bar diameter or 25 mm (for 20 mm stone), so concrete can flow in. Stirrups are closer at the ends of a beam and near the joint, and wider in the middle: always as drawn.", "गैप: दो सरियों के बीच साफ़ गैप कम से कम सरिये का व्यास या 25 mm (20 mm गिट्टी के लिए) हो, ताकि कंक्रीट अंदर जा सके। स्टिरप बीम के सिरों पर और जोड़ के पास पास-पास और बीच में दूर होते हैं: हमेशा ड्रॉइंग के अनुसार।"),
      t("Column steel: at least four bars of 12 mm in a rectangular column. Ties should be at least 6 mm and not less than a quarter of the biggest main bar, with spacing not more than the smaller side of the column, 16 times the smallest main bar or 300 mm, whichever is least.", "कॉलम का सरिया: आयताकार कॉलम में कम से कम चार सरिये 12 mm के। टाई कम से कम 6 mm की और सबसे मोटे मेन सरिये के चौथाई से कम नहीं, गैप कॉलम की छोटी भुजा, सबसे पतले मेन सरिये का 16 गुना या 300 mm, इनमें जो सबसे कम हो, उससे ज़्यादा नहीं।"),
    ],
    values: [
      { label: t("Stirrup hook", "स्टिरप हुक"), value: t("135°, straight tail at least 6 × bar diameter and not below 65 mm (drawings for high seismic zones may ask for 10 ×)", "135°, सीधी पूँछ कम से कम 6 × व्यास और 65 mm से कम नहीं (ज़्यादा भूकंप वाले इलाक़ों की ड्रॉइंग में 10 × भी माँगा जा सकता है)") },
      { label: t("Tension lap (Fe 500, M20)", "टेंशन लैप (Fe 500, M20)"), value: t("About 40 to 60 × bar diameter; grade, bar size and drawing decide", "लगभग 40 से 60 × व्यास; ग्रेड, सरिये का साइज़ और ड्रॉइंग तय करते हैं") },
      { label: t("Clear gap between bars", "सरियों के बीच साफ़ गैप"), value: t("Not less than bar diameter or 25 mm (for 20 mm stone)", "सरिये के व्यास या 25 mm (20 mm गिट्टी के लिए) से कम नहीं") },
      { label: t("Column main bars", "कॉलम के मेन सरिये"), value: t("At least 4 bars, 12 mm or more", "कम से कम 4 सरिये, 12 mm या ज़्यादा") },
      { label: t("Column ties", "कॉलम की टाई"), value: t("At least 6 mm and ¼ of the biggest bar; gap not above the least of: smaller side, 16 × small bar, 300 mm", "कम से कम 6 mm और सबसे मोटे सरिये का ¼; गैप इनमें सबसे कम से ज़्यादा नहीं: छोटी भुजा, 16 × छोटा सरिया, 300 mm") },
    ],
    check: [
      t("Bar diameter, number and spacing match the drawing, checked with a tape", "सरिये का व्यास, संख्या और गैप ड्रॉइंग से मिलते हैं, फ़ीते से नापकर"),
      t("All stirrup ends are bent at 135° into the core, with a proper tail", "सभी स्टिरप के सिरे 135° पर अंदर मुड़े हैं, ठीक पूँछ के साथ"),
      t("Laps are staggered and not at the beam-column joint", "लैप आगे-पीछे हैं और बीम-कॉलम जोड़ पर नहीं हैं"),
      t("Ties are closer at the top and bottom of each column and inside the joint", "हर कॉलम के ऊपर-नीचे और जोड़ के अंदर टाई पास-पास हैं"),
      t("Steel is clean: no oil, mud or flaky rust, and the cage is tied firmly", "सरिया साफ़ है: तेल, कीचड़ या परतदार जंग नहीं, और पिंजरा मज़बूती से बँधा है"),
    ],
    mistakes: [
      t("Using a thinner bar than drawn, or fewer rings, to save steel", "स्टील बचाने के लिए पतला सरिया या कम रिंग लगाना"),
      t("Lapping all bars at the same level", "सारे सरिये एक ही ऊँचाई पर जोड़ देना"),
      t("Short lap length to use up cut pieces", "कटे टुकड़े खपाने के लिए लैप छोटा रखना"),
      t("Heating bars with a gas torch to bend or cut them", "सरिया मोड़ने या काटने के लिए गैस टॉर्च से गरम करना"),
    ],
    pairs: [
      pair("Rings with a 135° hook bent into the core", "रिंग का 135° हुक अंदर की ओर मुड़ा हुआ", "Rings with an open 90° hook, or just overlapped wire", "रिंग का खुला 90° हुक, या सिर्फ़ तार से अटका हुआ"),
      pair("Laps staggered, away from the joint", "लैप आगे-पीछे, जोड़ से दूर", "All bars lapped at one level at the joint", "सब सरिये जोड़ पर एक ही जगह जुड़े"),
      pair("Cut with a cutter, bent cold on a former", "कटर से कटा, फ़ॉर्मर पर ठंडा मोड़ा", "Cut with gas flame and bent hot", "गैस से काटा और गरम करके मोड़ा"),
    ],
    rw: {
      alt: t("Wrong vs right steel bending, hook and lap", "सरिया मोड़, हुक और लैप: ग़लत बनाम सही"),
      wrong: t("open rings, all laps at one level, rusty muddy bars", "खुली रिंग, सारे लैप एक जगह, जंग लगे कीचड़ वाले सरिये"),
      right: t("135° hooks, staggered laps, clear gap between bars, clean steel", "135° हुक, आगे-पीछे लैप, सरियों में साफ़ गैप, साफ़ सरिया"),
    },
    faqs: [
      { q: t("Can I join two bars by just tying them with wire?", "क्या दो सरिये सिर्फ़ तार से बाँधकर जोड़ सकते हैं?"), a: t("Only if they overlap for the full lap length shown on the drawing, tied at both ends and in the middle. A short overlap tied with wire does not carry the force.", "तभी जब ड्रॉइंग वाली पूरी लैप लंबाई तक ओवरलैप हों और दोनों सिरों और बीच में बँधे हों। छोटा ओवरलैप तार से बाँधने पर बल आगे नहीं ले जाता।") },
      { q: t("Why is the 135° hook so important?", "135° हुक इतना ज़रूरी क्यों है?"), a: t("In an earthquake or heavy load the concrete cover can crack off. A 135° hook stays locked inside the core, while a 90° hook opens and the ring stops holding the main bars.", "भूकंप या भारी लोड में ऊपरी कंक्रीट उतर सकता है। 135° हुक कोर के अंदर बंद रहता है, जबकि 90° हुक खुल जाता है और रिंग मेन सरियों को पकड़ना छोड़ देती है।") },
    ],
    yt: "सरिया बेंडिंग हुक लैप लंबाई स्टिरप 135 डिग्री",
  },
  {
    slug: "concrete-cover-blocks-cover-thickness",
    short: t("Cover blocks and cover", "कवर ब्लॉक और कवर"),
    title: t("Cover blocks: how much concrete cover each part needs", "कवर ब्लॉक: हर हिस्से में कंक्रीट कवर कितना चाहिए"),
    metaTitle: t("Concrete Cover Blocks and Cover Thickness for Footing, Column, Beam, Slab", "कंक्रीट कवर ब्लॉक और कवर मोटाई: फ़ुटिंग, कॉलम, बीम, स्लैब"),
    description: t(
      "What concrete cover is, how much to keep for footing, column, beam and slab as per IS 456, which cover blocks to use and how many, with a site checklist.",
      "कंक्रीट कवर क्या है, IS 456 के अनुसार फ़ुटिंग, कॉलम, बीम और स्लैब में कितना रखें, कौन से कवर ब्लॉक कितने लगाएं, साइट चेकलिस्ट के साथ।",
    ),
    lead: t(
      "Cover is the layer of concrete between the steel and the outside face. It protects the steel from rust and fire. If the steel touches the shuttering, there is no cover, and rust cracks the concrete in a few years.",
      "कवर सरिये और बाहरी सतह के बीच की कंक्रीट की परत है। यह सरिये को जंग और आग से बचाती है। सरिया शटरिंग को छू जाए तो कवर नहीं बचता, और कुछ सालों में जंग कंक्रीट को फाड़ देती है।",
    ),
    know: [
      t("Why it matters: when steel rusts it swells and pushes the concrete off. Rust stains on the ceiling, cracks along a beam and flaking concrete are usually a sign of too little cover.", "क्यों ज़रूरी: सरिया जंग लगने पर फूलता है और कंक्रीट को धक्का देकर उतार देता है। छत पर जंग के दाग, बीम के साथ दरार और झड़ता कंक्रीट अक्सर कम कवर का संकेत हैं।"),
      t("How much cover: the drawing gives it. For an ordinary house the usual values are 50 mm for footings (concrete touching soil), 40 mm for columns, 25 to 30 mm for beams and 20 to 25 mm for slabs. In places that get wet, such as bathrooms, sunshades and terraces, keep 30 mm or more as the engineer says.", "कितना कवर: ड्रॉइंग में दिया होता है। आम घर में आमतौर पर फ़ुटिंग (मिट्टी से छूती कंक्रीट) में 50 mm, कॉलम में 40 mm, बीम में 25 से 30 mm और स्लैब में 20 से 25 mm रखते हैं। बाथरूम, सनशेड और छत जैसी गीली जगहों पर इंजीनियर के कहे अनुसार 30 mm या ज़्यादा रखें।"),
      t("Which blocks: use factory-made plastic cover blocks or small blocks of cement mortar or concrete made in advance, as strong as the concrete, with a binding wire cast in. Never use pieces of brick, stone or wood, because they absorb water and leave a path for rust.", "कौन से ब्लॉक: फ़ैक्टरी के प्लास्टिक कवर ब्लॉक या पहले से बने सीमेंट मसाले या कंक्रीट के छोटे ब्लॉक लें, कंक्रीट जितने मज़बूत, बाँधने के तार के साथ। ईंट, पत्थर या लकड़ी के टुकड़े कभी नहीं, क्योंकि वे पानी सोखते हैं और जंग का रास्ता बनाते हैं।"),
      t("How many: roughly one block every metre in both directions under slab steel, at about one metre height on each face of a column, and along the sides and bottom of a beam. Put more if the steel sags.", "कितने: मोटे तौर पर स्लैब के सरिये के नीचे दोनों दिशाओं में हर मीटर पर एक ब्लॉक, कॉलम की हर सतह पर लगभग हर मीटर ऊँचाई पर, और बीम के किनारों और तले में। सरिया झुके तो और लगाएं।"),
      t("Check before the pour: lift the steel cage by hand at a few places. If any bar sits on the shuttering, add blocks. Check cover again after the shuttering is fixed, because it can shift.", "ढलाई से पहले जाँच: सरिये के पिंजरे को कुछ जगह हाथ से उठाकर देखें। कोई सरिया शटरिंग पर बैठा हो तो ब्लॉक लगाएं। शटरिंग लगने के बाद कवर फिर जाँचें, क्योंकि वह खिसक सकता है।"),
    ],
    values: [
      { label: t("Footing (touching soil)", "फ़ुटिंग (मिट्टी से छूती)"), value: t("50 mm", "50 mm") },
      { label: t("Column", "कॉलम"), value: t("40 mm", "40 mm") },
      { label: t("Beam", "बीम"), value: t("25 to 30 mm", "25 से 30 mm") },
      { label: t("Slab", "स्लैब"), value: t("20 to 25 mm", "20 से 25 mm") },
      { label: t("Wet places (bathroom, terrace, sunshade)", "गीली जगहें (बाथरूम, छत, सनशेड)"), value: t("30 mm or more, as the engineer says", "30 mm या ज़्यादा, इंजीनियर के अनुसार") },
      { label: t("Block spacing (typical)", "ब्लॉक का गैप (आम तौर पर)"), value: t("About 1 m each way", "हर दिशा में लगभग 1 m") },
    ],
    check: [
      t("Every bar has a block under or beside it, so it does not touch the shuttering", "हर सरिये के नीचे या बग़ल में ब्लॉक है, ताकि शटरिंग को न छुए"),
      t("Blocks are plastic or cement-mortar, not brick, stone or wood", "ब्लॉक प्लास्टिक या सीमेंट मसाले के हैं, ईंट, पत्थर या लकड़ी के नहीं"),
      t("Cover is measured with a small scale at several points", "कवर कई जगह छोटे स्केल से नापा गया"),
      t("Spacers do not move when workers walk on the steel", "सरिये पर चलने से ब्लॉक हिलते नहीं"),
    ],
    mistakes: [
      t("Brick pieces or stones as cover blocks", "कवर ब्लॉक की जगह ईंट या पत्थर के टुकड़े"),
      t("Steel resting directly on the shuttering or the PCC without a block", "सरिया बिना ब्लॉक के सीधे शटरिंग या PCC पर रखा"),
      t("Too few blocks, so bars sag after workers walk on them", "ब्लॉक कम, इसलिए मज़दूरों के चलने पर सरिया झुक जाता है"),
      t("Same cover everywhere, even where the drawing asks for more", "हर जगह एक-सा कवर, जहाँ ड्रॉइंग में ज़्यादा माँगा हो वहाँ भी"),
    ],
    pairs: [
      pair("Strong cover blocks with a tied wire, about 1 m apart", "बाँधने के तार वाले मज़बूत कवर ब्लॉक, लगभग 1 m दूरी पर", "Brick bits or stones under the bars", "सरियों के नीचे ईंट के टुकड़े या पत्थर"),
      pair("Steel lifted off the shuttering all round", "सरिया चारों ओर शटरिंग से ऊपर उठा हुआ", "Steel touching the shuttering or the soil", "सरिया शटरिंग या मिट्टी को छूता हुआ"),
      pair("Cover checked after fixing the shuttering", "शटरिंग लगने के बाद कवर फिर से जाँचा", "Cover never checked before the pour", "ढलाई से पहले कवर कभी जाँचा ही नहीं"),
    ],
    rw: {
      alt: t("Wrong vs right cover blocks", "कवर ब्लॉक: ग़लत बनाम सही"),
      wrong: t("steel touching the shuttering, brick bits as spacers, rusty steel after a few years", "सरिया शटरिंग को छू रहा, ईंट के टुकड़े, कुछ साल बाद जंग"),
      right: t("steel lifted on cover blocks, concrete all round, sound concrete", "सरिया कवर ब्लॉक पर उठा, चारों ओर कंक्रीट, मज़बूत कंक्रीट"),
    },
    faqs: [
      { q: t("Can I use brick pieces as cover blocks to save money?", "क्या पैसे बचाने के लिए ईंट के टुकड़े कवर ब्लॉक बना सकते हैं?"), a: t("No. Brick soaks up water, so the steel above it rusts. A cement-mortar block costs only a few rupees and lasts as long as the concrete.", "नहीं। ईंट पानी सोखती है, इसलिए उसके ऊपर का सरिया जंग खाता है। सीमेंट मसाले का ब्लॉक कुछ ही रुपये का है और कंक्रीट जितना चलता है।") },
      { q: t("How can I check cover after the concrete is poured?", "कंक्रीट डलने के बाद कवर कैसे जाँचें?"), a: t("An engineer can use a cover meter on the surface. At home, a stain of rust or a bar visible at the surface tells you the cover was too thin.", "इंजीनियर सतह पर कवर मीटर चला सकता है। घर पर जंग का दाग या सतह पर दिखता सरिया बताता है कि कवर बहुत पतला था।") },
    ],
    yt: "कवर ब्लॉक कितना होना चाहिए कॉलम बीम स्लैब फ़ुटिंग",
  },
  {
    slug: "slab-steel-binding-chairs-top-bars",
    short: t("Slab steel and binding", "स्लैब का सरिया और बाइंडिंग"),
    title: t("Slab steel: bottom bars, top bars, chairs and binding", "स्लैब का सरिया: नीचे के, ऊपर के, चेयर और बाइंडिंग"),
    metaTitle: t("Slab Steel Binding: Bottom Bars, Top Bars, Chairs and Spacing", "स्लैब सरिया बाइंडिंग: नीचे-ऊपर का सरिया, चेयर और गैप"),
    description: t(
      "How slab reinforcement is laid: main and distribution bars, extra top bars at supports, chairs, binding, sleeves and the check before concreting.",
      "स्लैब का सरिया कैसे बिछता है: मेन और डिस्ट्रीब्यूशन बार, सपोर्ट पर ऊपर के एक्स्ट्रा बार, चेयर, बाइंडिंग, स्लीव और ढलाई से पहले की जाँच।",
    ),
    lead: t(
      "A slab bends under load: the bottom steel takes the pull in the middle, and the top steel takes the pull over the beams. Both must sit at the right height, and they must not be walked flat before the pour.",
      "स्लैब लोड में झुकता है: बीच में नीचे का सरिया खिंचाव लेता है और बीम के ऊपर ऊपर का सरिया। दोनों सही ऊँचाई पर हों, और ढलाई से पहले दब न जाएं।",
    ),
    know: [
      t("Bottom bars: the main bars run along the short span, with distribution bars across them. The spacing and diameter are on the drawing; main bars are not spaced wider than three times the slab thickness or 300 mm, distribution bars not wider than five times or 450 mm. Typical house slabs are 125 to 150 mm thick.", "नीचे के सरिये: मेन बार छोटी स्पैन की दिशा में चलते हैं और डिस्ट्रीब्यूशन बार उनके आर-पार। गैप और व्यास ड्रॉइंग में होते हैं; मेन बार का गैप स्लैब की मोटाई के तीन गुना या 300 mm से और डिस्ट्रीब्यूशन बार का पाँच गुना या 450 mm से ज़्यादा नहीं। आम घर के स्लैब 125 से 150 mm मोटे होते हैं।"),
      t("Top bars: extra bars are placed on top over the beams and walls, and extend into the slab by about a quarter to a third of the span, as drawn. Many slabs crack along the beam line because these top bars were left out or pressed down.", "ऊपर के सरिये: बीम और दीवार के ऊपर एक्स्ट्रा सरिये रखे जाते हैं जो स्लैब में स्पैन के लगभग चौथाई से तिहाई तक जाते हैं, ड्रॉइंग के अनुसार। कई स्लैब बीम की लाइन पर इसलिए चटकते हैं कि ये ऊपर के सरिये छोड़ दिए गए या दब गए।"),
      t("Chairs: the top steel sits on small bent bars called chairs (or on ready-made supports), about one metre apart each way, so it stays at its height while concrete is poured. Without chairs, top bars get trodden into the bottom layer.", "चेयर: ऊपर का सरिया चेयर कहलाने वाले छोटे मुड़े सरियों (या तैयार सपोर्ट) पर रखा जाता है, हर दिशा में लगभग एक मीटर पर, ताकि ढलाई के दौरान वह अपनी ऊँचाई पर रहे। चेयर के बिना ऊपर के सरिये पैरों से नीचे वाली परत में दब जाते हैं।"),
      t("Binding: tie every crossing along the edges and at least alternate crossings in the middle with annealed binding wire. A loose mat shifts while concrete is poured.", "बाइंडिंग: किनारों पर हर क्रॉसिंग और बीच में कम से कम एक छोड़कर एक क्रॉसिंग एनील्ड बाइंडिंग तार से बाँधें। ढीली जाली ढलाई के दौरान खिसक जाती है।"),
      t("Services: fix electrical conduits, boxes and plumbing sleeves before the pour, between the top and bottom layers. Never cut slab steel afterwards, and do not stack bricks or cement on the steel.", "सर्विस: इलेक्ट्रिकल कंड्यूट, बॉक्स और प्लंबिंग स्लीव ढलाई से पहले ऊपर-नीचे की परतों के बीच लगाएं। बाद में स्लैब का सरिया कभी न काटें, और सरिये पर ईंट या सीमेंट न रखें।"),
      t("Walkways: lay planks over the steel for workers to walk on, and ask for a final check by the engineer before the concrete is ordered.", "रास्ता: मज़दूरों के चलने के लिए सरिये पर तख़्ते बिछाएं, और कंक्रीट मँगाने से पहले इंजीनियर से आख़िरी जाँच करवाएं।"),
    ],
    values: [
      { label: t("Typical slab thickness (house)", "आम स्लैब मोटाई (घर)"), value: t("125 to 150 mm", "125 से 150 mm") },
      { label: t("Main bar spacing (not more than)", "मेन बार का गैप (ज़्यादा से ज़्यादा)"), value: t("3 × slab thickness or 300 mm, the smaller", "स्लैब मोटाई × 3 या 300 mm, जो कम हो") },
      { label: t("Distribution bar spacing (not more than)", "डिस्ट्रीब्यूशन बार का गैप (ज़्यादा से ज़्यादा)"), value: t("5 × slab thickness or 450 mm, the smaller", "स्लैब मोटाई × 5 या 450 mm, जो कम हो") },
      { label: t("Top bar length over beams", "बीम के ऊपर ऊपर के सरिये की लंबाई"), value: t("About ¼ to ⅓ of the span from the beam face, as drawn", "बीम के किनारे से स्पैन का लगभग ¼ से ⅓, ड्रॉइंग के अनुसार") },
      { label: t("Chairs", "चेयर"), value: t("About 1 m apart each way", "हर दिशा में लगभग 1 m पर") },
      { label: t("Cover under the slab", "स्लैब के नीचे कवर"), value: t("20 to 25 mm", "20 से 25 mm") },
    ],
    check: [
      t("Bottom and top bars: diameter and spacing match the drawing", "नीचे और ऊपर के सरिये: व्यास और गैप ड्रॉइंग से मिलते हैं"),
      t("Extra top bars are present over every beam and at the cantilever", "हर बीम के ऊपर और कैंटिलीवर में एक्स्ट्रा ऊपर के सरिये हैं"),
      t("Chairs are in place and the top mat does not sag", "चेयर लगी हैं और ऊपर की जाली झुकी नहीं है"),
      t("Cover blocks under the bottom bars, and crossings tied", "नीचे के सरिये के नीचे कवर ब्लॉक हैं, और क्रॉसिंग बँधी हैं"),
      t("Conduits and sleeves are fixed, and walkway planks are laid", "कंड्यूट और स्लीव लगे हैं, और चलने के तख़्ते बिछे हैं"),
    ],
    mistakes: [
      t("Leaving out extra top bars over the beams", "बीम के ऊपर एक्स्ट्रा ऊपर के सरिये छोड़ देना"),
      t("No chairs, so the top steel lies on the bottom steel", "चेयर नहीं, इसलिए ऊपर का सरिया नीचे वाले पर पड़ा है"),
      t("Walking on the steel mat and bending it down", "सरिये की जाली पर चलकर उसे दबा देना"),
      t("Cutting the steel afterwards to push a pipe through", "बाद में पाइप निकालने के लिए सरिया काट देना"),
    ],
    pairs: [
      pair("Top bars on chairs, over every beam", "ऊपर के सरिये चेयर पर, हर बीम के ऊपर", "Top bars missing, or lying on the bottom layer", "ऊपर के सरिये गायब, या नीचे की परत पर पड़े"),
      pair("Crossings tied, mat firm", "क्रॉसिंग बँधी, जाली पक्की", "Loose mat that moves", "ढीली जाली जो खिसकती है"),
      pair("Planks laid over the steel to walk on", "चलने के लिए सरिये पर तख़्ते", "Workers walking straight on the bars", "मज़दूर सीधे सरियों पर चल रहे"),
    ],
    rw: {
      alt: t("Wrong vs right slab steel", "स्लैब सरिया: ग़लत बनाम सही"),
      wrong: t("top bars missing or pressed down, loose mat, no cover blocks", "ऊपर के सरिये गायब या दबे, ढीली जाली, कवर ब्लॉक नहीं"),
      right: t("bottom mat on cover blocks, top bars on chairs over the beams, tied crossings, walkway planks", "नीचे की जाली कवर ब्लॉक पर, बीम के ऊपर चेयर पर ऊपर के सरिये, बँधी क्रॉसिंग, तख़्ते"),
    },
    faqs: [
      { q: t("Which steel is on top and which at the bottom?", "कौन सा सरिया ऊपर और कौन सा नीचे रहता है?"), a: t("In the middle of a slab the main steel is at the bottom. Over the beams and walls the extra steel is at the top. The drawing marks both.", "स्लैब के बीच में मेन सरिया नीचे रहता है। बीम और दीवार के ऊपर एक्स्ट्रा सरिया ऊपर रहता है। ड्रॉइंग में दोनों दिखाए जाते हैं।") },
      { q: t("Can the electrician cut the slab steel to fix a box?", "क्या इलेक्ट्रीशियन बॉक्स लगाने के लिए सरिया काट सकता है?"), a: t("No. Boxes and conduits are fixed before the pour, in the gap between the two layers. Cut steel weakens the slab.", "नहीं। बॉक्स और कंड्यूट ढलाई से पहले दोनों परतों के बीच की जगह में लगते हैं। कटा सरिया स्लैब को कमज़ोर करता है।") },
    ],
    yt: "स्लैब सरिया बाइंडिंग चेयर टॉप बार बिछाना",
  },
  {
    slug: "shuttering-centering-props-removal-time",
    short: t("Shuttering and props", "शटरिंग और प्रॉप"),
    title: t("Shuttering and centering: how to set up and check before the pour", "शटरिंग और सेंटरिंग: ढलाई से पहले कैसे लगाएं और जाँचें"),
    metaTitle: t("Shuttering and Centering Checklist: Props, Level, Bracing Before Pour", "शटरिंग और सेंटरिंग चेकलिस्ट: प्रॉप, लेवल, ब्रेसिंग (ढलाई से पहले)"),
    description: t(
      "How to set up and check shuttering, props and centering before concreting: base, bracing, level, tight joints, oiling. Removal days are summarised, with a link to the full IS 456 table.",
      "ढलाई से पहले शटरिंग, प्रॉप और सेंटरिंग कैसे लगाएं और जाँचें: आधार, ब्रेसिंग, लेवल, कसे जोड़, तेल। हटाने के दिनों का सार और पूरी IS 456 तालिका का लिंक।",
    ),
    lead: t(
      "Shuttering is the mould that holds wet concrete in shape. If it moves, leaks or is removed too early, the structure is damaged for life.",
      "शटरिंग वह साँचा है जो गीले कंक्रीट को आकार में रखता है। वह हिले, रिसे या जल्दी हटा दी जाए तो ढाँचा हमेशा के लिए ख़राब हो जाता है।",
    ),
    know: [
      t("Strong and tight: the shuttering must carry the weight of wet concrete, steel, workers and the vibrator without bending. Joints should be tight so that cement slurry does not leak out, which causes honeycomb.", "मज़बूत और कसी हुई: शटरिंग को गीले कंक्रीट, सरिये, मज़दूरों और वाइब्रेटर का वज़न बिना झुके उठाना चाहिए। जोड़ कसे हों ताकि सीमेंट की लेई बाहर न बहे, जिससे हनीकॉम्ब बनता है।"),
      t("Props: they must stand straight on a firm base. Do not put props on loose soil or on bricks: use a plank under each, or stand them on a hardened floor. Brace them in both directions so the whole frame cannot sway.", "प्रॉप: सीधे और पक्की सतह पर खड़े हों। ढीली मिट्टी या ईंटों पर नहीं: हर प्रॉप के नीचे तख़्ता लगाएं या पक्के फ़र्श पर खड़ा करें। दोनों दिशाओं में ब्रेसिंग करें ताकि पूरा ढाँचा हिल न सके।"),
      t("Level and size: check the slab level with a water level or a level tube and the column plumb with a plumb bob. Beam and column sizes should match the drawing, measured inside the shuttering.", "लेवल और साइज़: स्लैब का लेवल वॉटर लेवल या लेवल ट्यूब से और कॉलम की सीध साहुल से जाँचें। बीम और कॉलम का साइज़ ड्रॉइंग से मिले, शटरिंग के अंदर से नापकर।"),
      t("Clean and oiled: remove tying wire, sawdust, nails and mud from the inside, and apply shuttering oil so the concrete does not stick. Do not use engine waste oil on steel.", "साफ़ और तेल लगी: अंदर से बाँधने का तार, बुरादा, कील और कीचड़ हटाएं और शटरिंग ऑयल लगाएं ताकि कंक्रीट चिपके नहीं। सरिये पर इंजन का बेकार तेल न लगाएं।"),
      t("When to remove: wait for the minimum days below (for ordinary cement at 15°C or more). After removing the soffit, the props are fixed back under slab and beam for the longer period. In cold weather or with PPC or fly-ash cement, wait longer. The engineer should say when.", "कब हटाएं: नीचे दिए कम से कम दिन रुकें (साधारण सीमेंट, 15°C या ज़्यादा तापमान में)। तले की शटरिंग हटाने के बाद स्लैब और बीम के नीचे प्रॉप लंबी अवधि तक फिर से लगे रहते हैं। ठंड में या PPC/फ़्लाई-ऐश सीमेंट में और रुकें। कब हटाना है, यह इंजीनियर बताए।"),
    ],
    values: [
      { label: t("Prop spacing (typical)", "प्रॉप की दूरी (आम तौर पर)"), value: t("About 1.0 to 1.2 m centre to centre, as drawn", "लगभग 1.0 से 1.2 m c/c, ड्रॉइंग के अनुसार") },
      { label: t("Column, wall and beam sides", "कॉलम, दीवार और बीम की साइड"), value: t("16 to 24 hours", "16 से 24 घंटे") },
      { label: t("Slab soffit (props fixed back)", "स्लैब का तला (प्रॉप फिर से लगाकर)"), value: t("3 days", "3 दिन") },
      { label: t("Beam soffit (props fixed back)", "बीम का तला (प्रॉप फिर से लगाकर)"), value: t("7 days", "7 दिन") },
      { label: t("Props under slab, span up to 4.5 m", "स्लैब के नीचे प्रॉप, स्पैन 4.5 m तक"), value: t("7 days", "7 दिन") },
      { label: t("Props under slab, span above 4.5 m", "स्लैब के नीचे प्रॉप, स्पैन 4.5 m से ज़्यादा"), value: t("14 days", "14 दिन") },
      { label: t("Props under beams, span up to 6 m / above 6 m", "बीम के नीचे प्रॉप, स्पैन 6 m तक / 6 m से ज़्यादा"), value: t("14 days / 21 days", "14 दिन / 21 दिन") },
    ],
    check: [
      t("Shuttering joints are tight and sealed where needed", "शटरिंग के जोड़ कसे हैं और ज़रूरत पर सील किए हैं"),
      t("Props stand on a firm base, braced in both directions", "प्रॉप पक्की सतह पर हैं और दोनों दिशाओं में ब्रेस हैं"),
      t("Slab level and column plumb are checked and sizes match the drawing", "स्लैब का लेवल और कॉलम की सीध जाँची गई और साइज़ ड्रॉइंग से मिलते हैं"),
      t("Inside is clean and oiled, and the cover blocks are in place", "अंदर साफ़ और तेल लगा है, और कवर ब्लॉक लगे हैं"),
      t("Removal date is written down and agreed with the engineer", "हटाने की तारीख़ लिखी गई और इंजीनियर से तय हुई"),
    ],
    mistakes: [
      t("Taking out props early to reuse them on the next floor", "अगली मंज़िल में दोबारा लगाने के लिए प्रॉप जल्दी निकाल लेना"),
      t("Props on bricks, loose soil or a single plank without bracing", "ईंटों, ढीली मिट्टी या बिना ब्रेसिंग के एक तख़्ते पर प्रॉप"),
      t("Gaps in the shuttering that let slurry leak", "शटरिंग में गैप जिनसे लेई बह जाती है"),
      t("Not checking the level, so the slab dips or the floor is uneven", "लेवल न जाँचना, जिससे स्लैब झुकता है या फ़र्श ऊँचा-नीचा होता है"),
    ],
    pairs: [
      pair("Props on firm base, braced both ways", "प्रॉप पक्की सतह पर, दोनों ओर ब्रेसिंग", "Props on bricks or loose soil, not braced", "प्रॉप ईंटों या ढीली मिट्टी पर, ब्रेसिंग नहीं"),
      pair("Tight, clean, oiled shuttering", "कसी, साफ़ और तेल लगी शटरिंग", "Gaps and mud inside, no oil", "गैप और अंदर कीचड़, तेल नहीं"),
      pair("Remove only after the required days, props fixed back", "ज़रूरी दिन बाद ही हटाएं, प्रॉप फिर लगाएं", "Strip the slab in 2 or 3 days", "2-3 दिन में ही स्लैब की शटरिंग निकाल देना"),
    ],
    rw: {
      alt: t("Wrong vs right shuttering and props", "शटरिंग और प्रॉप: ग़लत बनाम सही"),
      wrong: t("props on bricks, gaps in the shuttering, a sagging slab", "प्रॉप ईंटों पर, शटरिंग में गैप, झुका हुआ स्लैब"),
      right: t("straight props on firm base with bracing, tight shuttering, level checked", "सीधे प्रॉप पक्की सतह पर ब्रेसिंग के साथ, कसी शटरिंग, लेवल जाँचा हुआ"),
    },
    faqs: [
      { q: t("Can I remove the slab shuttering after 7 days?", "क्या 7 दिन बाद स्लैब की शटरिंग हटा सकते हैं?"), a: t("The flat shuttering can come off after about 3 days if props are fixed back, but the props should stay for 7 days (spans up to 4.5 m) or 14 days (longer spans). Ask the engineer before you remove them.", "प्रॉप फिर से लगाने पर समतल शटरिंग लगभग 3 दिन में हट सकती है, पर प्रॉप 7 दिन (4.5 m तक स्पैन) या 14 दिन (लंबी स्पैन) तक रहने चाहिए। हटाने से पहले इंजीनियर से पूछें।") },
      { q: t("What if I see a bulge or a crack while pouring?", "ढलाई के दौरान उभार या दरार दिखे तो?"), a: t("Stop the pour at once, stop vibrating that area and have the shuttering strengthened. A burst form on a slab or beam cannot be repaired after the concrete sets.", "तुरंत ढलाई रोकें, उस जगह वाइब्रेशन बंद करें और शटरिंग मज़बूत करवाएं। स्लैब या बीम पर फटी शटरिंग कंक्रीट जमने के बाद ठीक नहीं होती।") },
    ],
    yt: "शटरिंग सेंटरिंग प्रॉप कब खोलें स्लैब बीम कॉलम",
  },
  {
    slug: "concrete-mix-ratio-pouring-vibrator",
    short: t("Concrete mix, pouring, vibrator", "कंक्रीट मिक्स, ढलाई, वाइब्रेटर"),
    title: t("Concrete: mix ratio, water, pouring and using the vibrator", "कंक्रीट: मिक्स अनुपात, पानी, ढलाई और वाइब्रेटर का इस्तेमाल"),
    metaTitle: t("Concrete Mix Ratio M20, Water Cement Ratio, Pouring and Vibrator Use", "कंक्रीट मिक्स अनुपात M20, वाटर-सीमेंट रेशियो, ढलाई और वाइब्रेटर"),
    description: t(
      "Concrete grades and mix ratios (M15, M20, M25), water-cement ratio, how to pour in layers, how long to vibrate, construction joints and common mistakes.",
      "कंक्रीट के ग्रेड और मिक्स अनुपात (M15, M20, M25), वाटर-सीमेंट रेशियो, परत में ढलाई कैसे करें, वाइब्रेटर कितनी देर चलाएं, कंस्ट्रक्शन जॉइंट और आम ग़लतियाँ।",
    ),
    lead: t(
      "Concrete is cement, sand, stone and water. The strength depends on the grade, on how little water is used and on how well it is compacted. Most weak concrete is spoiled by extra water and no vibrator.",
      "कंक्रीट सीमेंट, रेत, गिट्टी और पानी है। मज़बूती ग्रेड, कम से कम पानी और अच्छी कंपैक्शन पर निर्भर करती है। ज़्यादातर कमज़ोर कंक्रीट ज़्यादा पानी और वाइब्रेटर न चलाने से ख़राब होता है।",
    ),
    know: [
      t("Grade: M20 means 20 N/mm² strength at 28 days. Most house footings, columns, beams and slabs use M20 or M25, as the drawing says. For M20 the usual nominal mix is 1 cement : 1.5 sand : 3 stone; for M25 many engineers ask for a design mix from a ready-mix plant or lab.", "ग्रेड: M20 यानी 28 दिन में 20 N/mm² मज़बूती। घर की ज़्यादातर फ़ुटिंग, कॉलम, बीम और स्लैब में ड्रॉइंग के अनुसार M20 या M25 लगता है। M20 का आम नॉमिनल मिक्स 1 सीमेंट : 1.5 रेत : 3 गिट्टी है; M25 के लिए कई इंजीनियर रेडी-मिक्स प्लांट या लैब से डिज़ाइन मिक्स माँगते हैं।"),
      t("Batching: measure by weight or with gauge boxes of fixed size, not by shovel. One 50 kg cement bag is about 35 litres. For hand mixing, mix dry first, then add water slowly.", "बैचिंग: वज़न से या तय साइज़ के गेज बॉक्स से नापें, फावड़े से नहीं। 50 kg की एक सीमेंट बोरी लगभग 35 लीटर होती है। हाथ से मिलाने में पहले सूखा मिलाएं, फिर पानी धीरे-धीरे डालें।"),
      t("Water: the water-cement ratio is usually about 0.45 to 0.55. More water makes the concrete flow easily but weakens it a lot. If a mix looks stiff, ask for a plasticiser, do not add water.", "पानी: वाटर-सीमेंट रेशियो आमतौर पर लगभग 0.45 से 0.55। ज़्यादा पानी कंक्रीट को आसानी से बहाता है पर उसे बहुत कमज़ोर कर देता है। मिक्स कड़ा दिखे तो प्लास्टिसाइज़र माँगें, पानी न बढ़ाएं।"),
      t("Time: place concrete within about 30 minutes of mixing at site. Ready-mix should be unloaded within about two hours of batching, sooner in hot weather. Do not pour in heavy rain unless the work is covered.", "समय: साइट पर मिक्स करने के लगभग 30 मिनट में कंक्रीट डालें। रेडी-मिक्स बैचिंग के लगभग दो घंटे में उतर जाना चाहिए, गर्मी में और जल्दी। तेज़ बारिश में ढलाई न करें, जब तक काम ढका न हो।"),
      t("Pouring: do not drop concrete from more than about 1.5 m, as stone separates from the mortar. Pour in layers of 300 to 450 mm and compact each layer before the next. In a slab, start at the far end and work back, and keep the pour continuous.", "ढलाई: कंक्रीट लगभग 1.5 m से ऊँचाई से न गिराएं, गिट्टी मसाले से अलग हो जाती है। 300 से 450 mm की परत में डालें और अगली परत से पहले हर परत को दबाएं। स्लैब में दूर वाले सिरे से शुरू करके पीछे आएं और ढलाई लगातार रखें।"),
      t("Vibrator: use a needle (poker) vibrator of 40 to 60 mm. Push it in straight, about 300 to 450 mm apart, hold for 10 to 20 seconds in each place and pull it out slowly. Stop when the surface turns shiny and air bubbles stop. Do not touch steel or shuttering, and do not use it to push concrete sideways. Too long a vibration makes stone sink and cement paste float up.", "वाइब्रेटर: 40 से 60 mm का नीडल (पोकर) वाइब्रेटर लें। उसे सीधा डालें, लगभग 300 से 450 mm की दूरी पर, हर जगह 10 से 20 सेकंड रोकें और धीरे से निकालें। सतह चमकने और हवा के बुलबुले रुकने पर बंद करें। सरिये या शटरिंग को न छुएं, और कंक्रीट को बग़ल में धकेलने के लिए न चलाएं। बहुत देर वाइब्रेशन से गिट्टी नीचे बैठ जाती है और सीमेंट की लेई ऊपर आ जाती है।"),
      t("Joints: try to finish a slab in one pour. If you must stop, make the joint at the middle third of the span, not near a support, and ask the engineer. Before restarting, roughen the old surface, wash it and brush on cement slurry.", "जोड़: स्लैब एक ही ढलाई में पूरा करने की कोशिश करें। रुकना पड़े तो जोड़ स्पैन के बीच के तिहाई हिस्से में बनाएं, सपोर्ट के पास नहीं, और इंजीनियर से पूछें। दोबारा शुरू करने से पहले पुरानी सतह खुरदरी करें, धोएं और सीमेंट की लेई लगाएं।"),
    ],
    values: [
      { label: t("M15 / M20 / M25 nominal mix (cement : sand : stone)", "M15 / M20 / M25 नॉमिनल मिक्स (सीमेंट : रेत : गिट्टी)"), value: t("1:2:4 / 1:1.5:3 / 1:1:2", "1:2:4 / 1:1.5:3 / 1:1:2") },
      { label: t("Water-cement ratio (usual)", "वाटर-सीमेंट रेशियो (आम)"), value: t("About 0.45 to 0.55", "लगभग 0.45 से 0.55") },
      { label: t("Maximum free fall", "ज़्यादा से ज़्यादा गिराने की ऊँचाई"), value: t("About 1.5 m", "लगभग 1.5 m") },
      { label: t("Layer thickness", "परत की मोटाई"), value: t("300 to 450 mm", "300 से 450 mm") },
      { label: t("Needle vibrator", "नीडल वाइब्रेटर"), value: t("40 to 60 mm, about 300 to 450 mm apart, 10 to 20 seconds each place", "40 से 60 mm, लगभग 300 से 450 mm दूरी, हर जगह 10 से 20 सेकंड") },
      { label: t("Site-mixed concrete: use within", "साइट पर बना कंक्रीट: इतने समय में डालें"), value: t("About 30 minutes", "लगभग 30 मिनट") },
    ],
    check: [
      t("Grade and ratio match the drawing, and batching is by weight or gauge box", "ग्रेड और अनुपात ड्रॉइंग से मिलते हैं, और बैचिंग वज़न या गेज बॉक्स से है"),
      t("No extra water is added at the site, and a slump test is taken", "साइट पर अतिरिक्त पानी नहीं मिलाया गया और स्लंप टेस्ट लिया गया"),
      t("A working vibrator and a spare are on site, with fuel or power", "चालू वाइब्रेटर और एक स्पेयर साइट पर है, ईंधन या बिजली के साथ"),
      t("Concrete is poured in layers, not dropped from height", "कंक्रीट परतों में डाला जा रहा है, ऊँचाई से गिराया नहीं जा रहा"),
      t("Cubes are made, and curing is arranged before the pour starts", "क्यूब बनाए गए और ढलाई शुरू होने से पहले क्योरिंग का इंतज़ाम है"),
    ],
    mistakes: [
      t("Adding water to make concrete easy to pour", "कंक्रीट आसानी से डालने के लिए पानी मिलाना"),
      t("Compacting with a rod only, or no vibrator at all", "सिर्फ़ छड़ से दबाना, या वाइब्रेटर बिल्कुल न चलाना"),
      t("Using the vibrator to move concrete sideways, or holding it too long", "वाइब्रेटर से कंक्रीट को बग़ल में धकेलना, या बहुत देर रोकना"),
      t("Stopping the pour for hours and restarting without cleaning the joint", "घंटों ढलाई रोककर जोड़ साफ़ किए बिना दोबारा शुरू करना"),
    ],
    pairs: [
      pair("Measured mix, low water, slump checked", "नापा हुआ मिक्स, कम पानी, स्लंप जाँचा हुआ", "Mixed by shovel, water added till it flows", "फावड़े से मिक्स, बहने तक पानी मिलाया"),
      pair("Poker vibrator, even spacing, 10 to 20 seconds", "पोकर वाइब्रेटर, बराबर दूरी, 10 से 20 सेकंड", "No vibrator, only poking with a rod", "वाइब्रेटर नहीं, सिर्फ़ छड़ से कोंचना"),
      pair("Poured in layers from a low height", "कम ऊँचाई से परतों में डाला", "Dropped from the top of the column", "कॉलम के ऊपर से गिराया"),
    ],
    rw: {
      alt: t("Wrong vs right concrete pouring and vibrator", "कंक्रीट ढलाई और वाइब्रेटर: ग़लत बनाम सही"),
      wrong: t("watery mix, no vibrator, concrete dropped from height, honeycomb", "पानी वाला मिक्स, वाइब्रेटर नहीं, ऊँचाई से गिराया, हनीकॉम्ब"),
      right: t("weighed mix, slump test, layers, needle vibrator at even spacing, smooth surface", "तौला हुआ मिक्स, स्लंप टेस्ट, परतें, बराबर दूरी पर नीडल वाइब्रेटर, चिकनी सतह"),
    },
    faqs: [
      { q: t("Is hand-mixed concrete good enough for a slab?", "क्या स्लैब के लिए हाथ का मिक्स काफ़ी है?"), a: t("A mixer machine with weigh batching, or ready-mix, gives much better strength than hand mixing. For a slab or roof, use a mixer or ready-mix and a vibrator.", "वज़न वाली बैचिंग के साथ मिक्सर मशीन या रेडी-मिक्स हाथ के मिक्स से बहुत बेहतर मज़बूती देता है। स्लैब या छत के लिए मिक्सर या रेडी-मिक्स और वाइब्रेटर इस्तेमाल करें।") },
      { q: t("How do I know the vibration is enough?", "कैसे पता चले कि वाइब्रेशन काफ़ी है?"), a: t("Large air bubbles stop coming up, the surface looks wet and shiny, and the sound of the vibrator drops to a steady hum. That is the time to move on.", "हवा के बड़े बुलबुले आने बंद हो जाएं, सतह गीली और चमकदार दिखे और वाइब्रेटर की आवाज़ स्थिर गुनगुनाहट में आ जाए। तब आगे बढ़ें।") },
    ],
    yt: "कंक्रीट मिक्स अनुपात M20 वाइब्रेटर ढलाई कैसे करें",
  },
  {
    slug: "concrete-curing-days-methods",
    short: t("Curing: how many days", "क्योरिंग: कितने दिन"),
    title: t("Curing concrete: how many days and which method", "कंक्रीट की क्योरिंग: कितने दिन और कौन सा तरीक़ा"),
    metaTitle: t("Concrete Curing: How Many Days (IS 456), Methods for Slab, Column, Beam", "कंक्रीट क्योरिंग: कितने दिन (IS 456), स्लैब, कॉलम, बीम के तरीक़े"),
    description: t(
      "How long and how to cure concrete in a house: 7 days for ordinary cement, 10 days or more with PPC, ponding for slabs, wet jute for columns, and hot-weather care.",
      "घर में कंक्रीट की क्योरिंग कितनी देर और कैसे करें: साधारण सीमेंट में 7 दिन, PPC में 10 दिन या ज़्यादा, स्लैब में पॉन्डिंग, कॉलम में गीला जूट और गर्मी में सावधानी।",
    ),
    lead: t(
      "Concrete gains strength only while it stays wet. If it dries in the first week, it can lose up to a third of its strength and gets shrinkage cracks. Curing costs only water and time.",
      "कंक्रीट तभी मज़बूत होता है जब वह गीला रहे। पहले हफ़्ते में सूख जाए तो उसकी मज़बूती का लगभग तिहाई हिस्सा जा सकता है और सिकुड़न की दरारें पड़ती हैं। क्योरिंग में सिर्फ़ पानी और समय लगता है।",
    ),
    know: [
      t("When to start: as soon as the surface is hard enough not to be damaged, usually 12 to 24 hours after the pour. In hot or windy weather, cover the surface with wet cloth or plastic even earlier, to stop cracks as it dries.", "कब शुरू करें: सतह इतनी सख़्त हो जाए कि ख़राब न हो, यानी आमतौर पर ढलाई के 12 से 24 घंटे बाद। गर्म या हवादार मौसम में सूखते समय दरार रोकने के लिए और पहले गीले कपड़े या प्लास्टिक से ढकें।"),
      t("How long: at least 7 days for ordinary cement, at least 10 days if the cement is PPC or has fly ash, and 14 days in hot dry weather or for important members. Concrete reaches only about two-thirds of its strength in 7 days, so keep the load light.", "कितने दिन: साधारण सीमेंट में कम से कम 7 दिन, PPC या फ़्लाई-ऐश वाले सीमेंट में कम से कम 10 दिन, और गर्म सूखे मौसम में या ज़रूरी हिस्सों के लिए 14 दिन। कंक्रीट 7 दिन में सिर्फ़ लगभग दो-तिहाई मज़बूती पाता है, इसलिए लोड हल्का रखें।"),
      t("Slabs: build small mud or mortar bunds around the slab and keep a shallow pool of water on it (ponding), refilling every day. On sloped roofs use wet gunny bags and keep them wet.", "स्लैब: स्लैब के चारों ओर मिट्टी या मसाले की छोटी मेड़ बनाकर उसमें उथला पानी भरे रखें (पॉन्डिंग), रोज़ भरें। ढलान वाली छतों पर गीली बोरियाँ बिछाकर उन्हें गीला रखें।"),
      t("Columns and beam sides: wrap with wet gunny bags or jute and keep them wet by sprinkling several times a day, or use a curing compound after removing the shuttering. Do not let the surface dry between sprinklings.", "कॉलम और बीम की साइड: गीले बोरे या जूट लपेटें और दिन में कई बार पानी छिड़ककर गीला रखें, या शटरिंग हटाने के बाद क्योरिंग कंपाउंड लगाएं। छिड़काव के बीच सतह सूखने न दें।"),
      t("Walls and plaster: cure brickwork and plaster too, for at least 3 to 7 days. Plaster that dries too fast turns powdery and cracks.", "दीवार और प्लास्टर: ईंट की चिनाई और प्लास्टर की भी कम से कम 3 से 7 दिन क्योरिंग करें। बहुत जल्दी सूखा प्लास्टर पाउडर जैसा हो जाता है और चटकता है।"),
      t("Keep a record: write the pour date and the planned last day of curing on the column or slab edge with chalk, so everyone knows.", "रिकॉर्ड रखें: ढलाई की तारीख़ और क्योरिंग का आख़िरी दिन कॉलम या स्लैब के किनारे पर चॉक से लिख दें, ताकि सबको पता रहे।"),
    ],
    values: [
      { label: t("Ordinary cement (OPC)", "साधारण सीमेंट (OPC)"), value: t("At least 7 days", "कम से कम 7 दिन") },
      { label: t("PPC / fly-ash cement", "PPC / फ़्लाई-ऐश सीमेंट"), value: t("At least 10 days", "कम से कम 10 दिन") },
      { label: t("Hot dry weather or important members", "गर्म सूखा मौसम या ज़रूरी हिस्से"), value: t("14 days", "14 दिन") },
      { label: t("Strength at 7 days (about)", "7 दिन पर मज़बूती (लगभग)"), value: t("About two-thirds of the 28-day strength", "28 दिन की मज़बूती का लगभग दो-तिहाई") },
      { label: t("Walls and plaster", "दीवार और प्लास्टर"), value: t("3 to 7 days", "3 से 7 दिन") },
    ],
    check: [
      t("Curing starts the day after the pour, as soon as the surface can take it", "क्योरिंग ढलाई के अगले दिन ही शुरू हो जाती है, जैसे ही सतह सह सके"),
      t("Slab has ponding or wet bags and never looks dry", "स्लैब पर पॉन्डिंग या गीली बोरियाँ हैं और वह कभी सूखा नहीं दिखता"),
      t("Columns are wrapped in wet jute or bags", "कॉलम गीले जूट या बोरे में लिपटे हैं"),
      t("Who waters, and on which days, is agreed with the mason or contractor", "कौन पानी देगा और किन दिनों, यह मिस्त्री या ठेकेदार से तय है"),
    ],
    mistakes: [
      t("Curing only for two or three days, or only in the morning", "सिर्फ़ दो-तीन दिन, या सिर्फ़ सुबह क्योरिंग करना"),
      t("Spraying a column with a hose once a day while it stays dry the rest of the day", "कॉलम पर दिन में एक बार पाइप से पानी मारना और बाक़ी दिन सूखा छोड़ना"),
      t("Taking the slab load, such as bricks or machines, in the first week", "पहले हफ़्ते में स्लैब पर ईंट या मशीन जैसा लोड रखना"),
      t("Using too little water in summer, so the surface cracks", "गर्मी में कम पानी देना, जिससे सतह चटक जाती है"),
    ],
    pairs: [
      pair("Slab ponded and kept wet for at least 7 days", "स्लैब पर पानी भरकर कम से कम 7 दिन गीला रखा", "Slab left to dry in the sun", "स्लैब को धूप में सूखने दिया"),
      pair("Columns wrapped in wet jute", "कॉलम गीले जूट में लिपटे", "Columns sprayed once and left bare", "कॉलम पर एक बार पानी मारकर खुला छोड़ा"),
      pair("Pour date written on the member", "ढलाई की तारीख़ हिस्से पर लिखी", "Nobody knows when it was poured", "किसी को पता नहीं कब डाला"),
    ],
    rw: {
      alt: t("Wrong vs right concrete curing", "कंक्रीट क्योरिंग: ग़लत बनाम सही"),
      wrong: t("dry cracked slab in the sun, bare columns", "धूप में सूखा चटका स्लैब, खुले कॉलम"),
      right: t("slab ponded with a mud bund, wet jute on columns, date written on the column", "मिट्टी की मेड़ के साथ स्लैब पर पॉन्डिंग, कॉलम पर गीला जूट, कॉलम पर तारीख़"),
    },
    faqs: [
      { q: t("Does rain count as curing?", "क्या बारिश भी क्योरिंग मानी जाती है?"), a: t("Rain helps, but it is not steady. Keep your own curing going and check that the surface stays wet on dry days.", "बारिश से मदद मिलती है, पर वह लगातार नहीं होती। अपनी क्योरिंग जारी रखें और सूखे दिनों में देखें कि सतह गीली रहे।") },
      { q: t("Can I use curing compound instead of water?", "क्या पानी की जगह क्योरिंग कंपाउंड लगा सकते हैं?"), a: t("Yes, on columns and walls where ponding is hard, as long as it is applied right after the shuttering is removed and covers the whole surface. Keep water curing on slabs if you can.", "हाँ, कॉलम और दीवार पर जहाँ पॉन्डिंग मुश्किल है, बशर्ते शटरिंग हटते ही पूरी सतह पर लगे। स्लैब पर हो सके तो पानी वाली क्योरिंग ही रखें।") },
    ],
    yt: "कंक्रीट क्योरिंग कितने दिन करनी चाहिए स्लैब कॉलम",
  },
  {
    slug: "brick-masonry-mortar-ratio-joints-lintel",
    short: t("Masonry, mortar and lintel", "ईंट चिनाई, मसाला और लिंटल"),
    title: t("Brick masonry: mortar ratio, joints, plumb and lintel bearing", "ईंट की चिनाई: मसाले का अनुपात, जोड़, साहुल और लिंटल का सहारा"),
    metaTitle: t("Brick Masonry Rules: Mortar Ratio 1:4 1:6, Joint Thickness, Lintel Bearing", "ईंट चिनाई के नियम: मसाला अनुपात 1:4, 1:6, जोड़ की मोटाई, लिंटल बेयरिंग"),
    description: t(
      "How a good brick wall is built: soak the bricks, mortar ratio for 230 mm and 115 mm walls, 10 mm joints, staggered bond, plumb checks, daily height, lintel bearing and tie bars.",
      "अच्छी ईंट की दीवार कैसे बनती है: ईंट भिगोना, 230 mm और 115 mm दीवार के लिए मसाला अनुपात, 10 mm जोड़, आगे-पीछे बॉन्ड, साहुल की जाँच, रोज़ की ऊँचाई, लिंटल का सहारा और टाई बार।",
    ),
    lead: t(
      "In a framed RCC house the walls carry no building load, but a badly built wall cracks, leaks and looks bad. Good masonry is about wet bricks, the right mortar, even joints and a straight wall.",
      "फ़्रेम वाले RCC घर में दीवारें इमारत का भार नहीं उठातीं, पर ख़राब बनी दीवार चटकती है, रिसती है और भद्दी लगती है। अच्छी चिनाई का मतलब है भीगी ईंट, सही मसाला, बराबर जोड़ और सीधी दीवार।",
    ),
    know: [
      t("Soak the bricks: dry bricks drink water from the mortar and the joint stays weak. Soak them in water until bubbles stop (about two hours) and let the surface dry a little before use.", "ईंट भिगोएं: सूखी ईंट मसाले का पानी खींच लेती है और जोड़ कमज़ोर रहता है। ईंट को पानी में तब तक भिगोएं जब तक बुलबुले बंद न हों (लगभग दो घंटे) और काम से पहले ऊपरी सतह थोड़ी सूखने दें।"),
      t("Mortar: for a 230 mm outer wall cement:sand 1:6 is common; for a thin 115 mm wall 1:4 is used because the wall is slender. Mix dry first, then add water, and use the mortar within about 30 minutes. Do not re-temper old mortar.", "मसाला: 230 mm की बाहरी दीवार में सीमेंट:रेत 1:6 आम है; पतली 115 mm की दीवार में 1:4 लेते हैं क्योंकि दीवार पतली होती है। पहले सूखा मिलाएं, फिर पानी, और मसाला लगभग 30 मिनट में इस्तेमाल करें। पुराने मसाले में फिर से पानी न डालें।"),
      t("Joints: keep the bed and side joints about 10 mm thick and full of mortar. Thick joints are weak and waste cement; empty joints let water in. Lay bricks with the frog (hollow) up and press them in fully.", "जोड़: बेड और साइड जोड़ लगभग 10 mm मोटे और मसाले से पूरे भरे रखें। मोटे जोड़ कमज़ोर होते हैं और सीमेंट बर्बाद करते हैं; ख़ाली जोड़ पानी अंदर आने देते हैं। ईंट फ़्रॉग (गड्ढा) ऊपर करके रखें और पूरी दबाएं।"),
      t("Bond: lay bricks in a pattern so that vertical joints in one course never fall over those in the course below (running bond, with at least a quarter brick offset). Stacked vertical joints are a weak line where cracks start.", "बॉन्ड: ईंटें ऐसे लगाएं कि एक कोर्स के खड़े जोड़ नीचे वाले कोर्स के जोड़ के ऊपर कभी न आएं (रनिंग बॉन्ड, कम से कम चौथाई ईंट का फ़र्क़)। एक सीध में खड़े जोड़ कमज़ोर रेखा बनाते हैं जहाँ से दरार शुरू होती है।"),
      t("Straight and level: use a string line for each course, a spirit level for level and a plumb bob or level for the vertical every few courses. Build corners first, then fill in between.", "सीधी और लेवल: हर कोर्स के लिए धागा, लेवल के लिए स्पिरिट लेवल और खड़ेपन के लिए साहुल या लेवल हर कुछ कोर्स पर लगाएं। पहले कोने बनाएं, फिर बीच भरें।"),
      t("Height per day: build only about one metre a day, so the fresh mortar at the bottom is not squeezed out. Cure the wall by sprinkling for 3 to 7 days.", "रोज़ की ऊँचाई: रोज़ सिर्फ़ लगभग एक मीटर चिनाई करें, ताकि नीचे का ताज़ा मसाला दबकर बाहर न निकले। दीवार पर 3 से 7 दिन पानी छिड़कें।"),
      t("Lintel and sill: the lintel over a door or window should rest at least 150 mm on each side (many engineers like 200 mm) on solid wall. Cast it in place or lay a precast one on a full mortar bed.", "लिंटल और स्लिल: दरवाज़े या खिड़की के ऊपर का लिंटल ठोस दीवार पर हर तरफ़ कम से कम 150 mm (कई इंजीनियर 200 mm पसंद करते हैं) टिका हो। मौक़े पर ढालें या प्रीकास्ट को पूरे मसाले के बेड पर रखें।"),
      t("Joining column and wall: tie the wall to the column with dowel bars left in the column, as the drawing shows, and fill the gap below the beam or slab only after a week, so that settling does not push the beam.", "कॉलम और दीवार का जोड़: ड्रॉइंग के अनुसार कॉलम में छोड़े गए डॉवेल बार से दीवार को कॉलम से बाँधें, और बीम या स्लैब के नीचे का गैप एक हफ़्ते बाद ही भरें, ताकि सेटलमेंट बीम को धक्का न दे।"),
    ],
    values: [
      { label: t("Mortar for 230 mm wall / 115 mm wall", "230 mm दीवार / 115 mm दीवार का मसाला"), value: t("1:6 / 1:4 (cement : sand)", "1:6 / 1:4 (सीमेंट : रेत)") },
      { label: t("Joint thickness", "जोड़ की मोटाई"), value: t("About 10 mm", "लगभग 10 mm") },
      { label: t("Soak bricks", "ईंट भिगोना"), value: t("About 2 hours, until bubbles stop", "लगभग 2 घंटे, बुलबुले बंद होने तक") },
      { label: t("Use mortar within", "मसाला इतने समय में लगाएं"), value: t("About 30 minutes", "लगभग 30 मिनट") },
      { label: t("Build per day", "रोज़ की चिनाई"), value: t("About 1 m", "लगभग 1 m") },
      { label: t("Lintel bearing each side", "लिंटल का हर तरफ़ सहारा"), value: t("At least 150 mm (200 mm preferred)", "कम से कम 150 mm (200 mm बेहतर)") },
      { label: t("Walls, curing", "दीवार की क्योरिंग"), value: t("3 to 7 days", "3 से 7 दिन") },
    ],
    check: [
      t("Bricks are soaked, and mortar is mixed in measured batches", "ईंटें भीगी हैं और मसाला नापे हुए बैच में बना है"),
      t("Joints are full and about 10 mm, with no vertical lines stacked up", "जोड़ भरे हैं और लगभग 10 mm हैं, खड़ी जोड़ लाइनें एक सीध में नहीं हैं"),
      t("Wall is checked with plumb and level every few courses", "हर कुछ कोर्स पर साहुल और लेवल से दीवार जाँची गई"),
      t("Lintels rest at least 150 mm on each side on solid wall", "लिंटल ठोस दीवार पर हर तरफ़ कम से कम 150 mm टिके हैं"),
      t("Dowel bars from the columns are built into the wall, and the top gap is filled later", "कॉलम के डॉवेल बार दीवार में चिने हैं, और ऊपर का गैप बाद में भरा जाएगा"),
    ],
    mistakes: [
      t("Dry bricks laid without soaking", "बिना भिगोए सूखी ईंटें लगाना"),
      t("Thick, patchy joints and the wall leaning out", "मोटे, अधूरे जोड़ और दीवार का बाहर झुकना"),
      t("Lintel with only a few centimetres of bearing", "लिंटल का सिर्फ़ कुछ सेंटीमीटर सहारा"),
      t("Raising the whole wall in one day and plastering it the next", "पूरी दीवार एक दिन में उठाकर अगले दिन प्लास्टर करना"),
    ],
    pairs: [
      pair("Soaked bricks, full 10 mm joints", "भीगी ईंटें, भरे हुए 10 mm जोड़", "Dry bricks, thick patchy joints", "सूखी ईंटें, मोटे अधूरे जोड़"),
      pair("Staggered bond, checked with plumb and level", "आगे-पीछे बॉन्ड, साहुल और लेवल से जाँचा", "Joints in a vertical line, wall leans", "जोड़ एक सीध में, दीवार झुकी"),
      pair("Lintel rests 150 to 200 mm on each side", "लिंटल हर तरफ़ 150 से 200 mm टिका", "Lintel rests only a few cm", "लिंटल सिर्फ़ कुछ सेंटीमीटर टिका"),
    ],
    rw: {
      alt: t("Wrong vs right brick masonry", "ईंट चिनाई: ग़लत बनाम सही"),
      wrong: t("joints in one line, thick mortar, short lintel bearing", "जोड़ एक सीध में, मोटा मसाला, लिंटल का सहारा कम"),
      right: t("staggered bond, even 10 mm joints, plumb checked, full lintel bearing", "आगे-पीछे बॉन्ड, बराबर 10 mm जोड़, साहुल जाँचा, लिंटल का पूरा सहारा"),
    },
    faqs: [
      { q: t("Is 1:6 mortar enough for a 230 mm wall?", "क्या 230 mm दीवार के लिए 1:6 मसाला काफ़ी है?"), a: t("In a framed house, yes for ordinary walls. Your engineer may ask for 1:4 for load-bearing, parapet or retaining walls, so follow the drawing.", "फ़्रेम वाले घर में साधारण दीवारों के लिए हाँ। लोड-बेयरिंग, पैरापेट या रिटेनिंग दीवार के लिए इंजीनियर 1:4 कह सकता है, इसलिए ड्रॉइंग के अनुसार चलें।") },
      { q: t("Why do cracks appear where the wall meets the column?", "दीवार और कॉलम के मिलने की जगह दरार क्यों आती है?"), a: t("Brick and concrete expand and shrink differently. Dowel bars, a notched joint and a mesh over the joint before plastering reduce the crack, but do not remove it fully.", "ईंट और कंक्रीट अलग-अलग फैलते-सिकुड़ते हैं। डॉवेल बार, खाँचे वाला जोड़ और प्लास्टर से पहले जोड़ पर जाली लगाने से दरार घटती है, पर पूरी तरह नहीं जाती।") },
    ],
    yt: "ईंट चिनाई मसाला अनुपात जोड़ लिंटल बेयरिंग",
  },
];

export const STRUCT_SLUGS = STRUCT.map((s) => s.slug);
export const getStruct = (slug: string) => STRUCT.find((s) => s.slug === slug);
/** Which structure pages belong with which stage page (for "Related rules" links). */
export const STAGE_STRUCT: Record<string, string[]> = {
  "house-foundation-construction-steps": ["construction-material-tests-at-site", "steel-bar-bending-hook-lap-length", "concrete-cover-blocks-cover-thickness", "concrete-mix-ratio-pouring-vibrator", "concrete-curing-days-methods"],
  "rcc-column-beam-slab-construction-steps": STRUCT_SLUGS.filter((s) => s !== "brick-masonry-mortar-ratio-joints-lintel"),
  "brick-wall-construction-checklist": ["brick-masonry-mortar-ratio-joints-lintel", "construction-material-tests-at-site", "concrete-curing-days-methods"],
  "terrace-waterproofing-roof-slab-steps": ["slab-steel-binding-chairs-top-bars", "concrete-curing-days-methods"],
};
