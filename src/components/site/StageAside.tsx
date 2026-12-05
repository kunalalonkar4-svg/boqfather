import { existsSync } from "node:fs";
import path from "node:path";
import type { ReactNode } from "react";
import { getStruct } from "@/content/structureGuide";
import { STAGE_COMPARE, type SketchKind } from "@/content/stageCompare";
import { STAGE_IMG } from "@/content/stageImages";
import { Lang, type XLang } from "@/lib/site";
import { StagePhoto } from "./GuideLinks";

const L = (lang: Lang, en: string, hi: string) => (lang === "hi" ? hi : en);

const C = { conc: "#c9ced4", soil: "#b5835a", steel: "#374151", water: "#7db8e8", brick: "#c8553d", mortar: "#e5e7eb", bad: "#c2342b", ok: "#1f8a4c" };

/** Small hand-drawn sketches: [right, wrong]. Not to scale. */
function sketchPair(kind: SketchKind): [ReactNode, ReactNode] {
  switch (kind) {
    case "plinth":
      return [
        <g key="r">
          <rect x="0" y="70" width="160" height="30" fill={C.soil} />
          <rect x="0" y="66" width="160" height="4" fill="#6b7280" />
          <rect x="45" y="36" width="70" height="30" fill={C.conc} stroke={C.steel} />
          <polygon points="40,36 80,16 120,36" fill="#9ca3af" />
          <text x="6" y="62" fontSize="9" fill="#374151">road</text>
        </g>,
        <g key="w">
          <rect x="0" y="50" width="160" height="50" fill={C.soil} />
          <rect x="0" y="46" width="160" height="4" fill="#6b7280" />
          <rect x="45" y="56" width="70" height="30" fill={C.conc} stroke={C.steel} />
          <rect x="45" y="50" width="70" height="36" fill={C.water} opacity="0.55" />
          <polygon points="40,56 80,36 120,56" fill="#9ca3af" />
          <text x="6" y="42" fontSize="9" fill="#374151">road</text>
        </g>,
      ];
    case "foundation":
      return [
        <g key="r">
          <rect x="0" y="40" width="160" height="60" fill={C.soil} />
          <rect x="40" y="40" width="80" height="50" fill="#fff" />
          <rect x="40" y="80" width="80" height="10" fill="#9ca3af" />
          <rect x="52" y="66" width="56" height="14" fill={C.conc} stroke={C.steel} />
          {[58, 70, 82, 94, 102].map((x) => <circle key={x} cx={x} cy="73" r="2" fill={C.steel} />)}
          <rect x="72" y="20" width="16" height="46" fill={C.conc} stroke={C.steel} />
        </g>,
        <g key="w">
          <rect x="0" y="40" width="160" height="60" fill={C.soil} />
          <rect x="40" y="40" width="80" height="50" fill="#fff" />
          <rect x="52" y="76" width="56" height="14" fill={C.conc} stroke={C.steel} />
          {[58, 70, 82, 94, 102].map((x) => <circle key={x} cx={x} cy="88" r="2" fill={C.bad} />)}
          <rect x="72" y="20" width="16" height="56" fill={C.conc} stroke={C.steel} />
        </g>,
      ];
    case "cover":
      return [
        <g key="r">
          <rect x="10" y="30" width="140" height="40" fill={C.conc} stroke="#9ca3af" />
          {[20, 40, 60, 80, 100, 120, 140].map((x) => <circle key={x} cx={x} cy="60" r="2.5" fill={C.steel} />)}
          <rect x="30" y="64" width="10" height="6" fill="#6b7280" /><rect x="90" y="64" width="10" height="6" fill="#6b7280" />
          <rect x="0" y="70" width="160" height="6" fill="#b08968" />
        </g>,
        <g key="w">
          <rect x="10" y="30" width="140" height="40" fill={C.conc} stroke="#9ca3af" />
          {[20, 40, 60, 80, 100, 120, 140].map((x) => <circle key={x} cx={x} cy="69" r="2.5" fill={C.bad} />)}
          <rect x="0" y="70" width="160" height="6" fill="#b08968" />
        </g>,
      ];
    case "joints":
      return [
        <g key="r">
          {[0, 1, 2, 3].map((r) =>
            [0, 1, 2, 3, 4].map((c) => <rect key={`${r}${c}`} x={10 + c * 30 + (r % 2 ? 15 : 0) - (r % 2 ? 30 : 0)} y={18 + r * 18} width="28" height="16" fill={C.brick} stroke={C.mortar} strokeWidth="2" />),
          )}
        </g>,
        <g key="w">
          {[0, 1, 2, 3].map((r) => [0, 1, 2, 3, 4].map((c) => <rect key={`${r}${c}`} x={10 + c * 30} y={18 + r * 18} width="28" height="16" fill={C.brick} stroke={C.mortar} strokeWidth="2" />))}
          <line x1="39" y1="14" x2="39" y2="92" stroke={C.bad} strokeWidth="2" strokeDasharray="3 2" />
        </g>,
      ];
    case "terrace":
      return [
        <g key="r">
          <polygon points="10,50 150,70 150,80 10,80" fill={C.conc} stroke="#9ca3af" />
          <rect x="140" y="64" width="12" height="16" fill="#6b7280" />
          <path d="M40 46 L110 58" stroke={C.water} strokeWidth="2" />
          <polygon points="112,58 104,55 105,61" fill={C.water} />
        </g>,
        <g key="w">
          <rect x="10" y="60" width="140" height="20" fill={C.conc} stroke="#9ca3af" />
          <ellipse cx="80" cy="59" rx="40" ry="4" fill={C.water} />
          <path d="M80 62 L76 74 L82 80" stroke={C.bad} strokeWidth="1.5" fill="none" />
        </g>,
      ];
    case "pipe":
      return [
        <g key="r">
          <line x1="15" y1="30" x2="145" y2="70" stroke="#4b5563" strokeWidth="8" strokeLinecap="round" />
          <polygon points="148,72 136,70 140,60" fill={C.water} />
        </g>,
        <g key="w">
          <line x1="15" y1="52" x2="145" y2="52" stroke="#4b5563" strokeWidth="8" strokeLinecap="round" />
          <rect x="68" y="47" width="22" height="10" fill={C.bad} opacity="0.8" />
        </g>,
      ];
    case "tile":
      return [
        <g key="r">
          <rect x="10" y="40" width="140" height="22" fill="#d6d3d1" />
          <rect x="10" y="30" width="66" height="10" fill="#f5f5f4" stroke="#9ca3af" /><rect x="80" y="30" width="70" height="10" fill="#f5f5f4" stroke="#9ca3af" />
        </g>,
        <g key="w">
          <rect x="10" y="50" width="140" height="12" fill="#d6d3d1" />
          {[28, 70, 112].map((x) => <rect key={x} x={x} y="40" width="22" height="10" fill="#d6d3d1" />)}
          <rect x="10" y="30" width="66" height="10" fill="#f5f5f4" stroke="#9ca3af" /><rect x="80" y="30" width="70" height="10" fill="#f5f5f4" stroke="#9ca3af" />
          <path d="M44 38 L52 32 M96 38 L104 32" stroke={C.bad} strokeWidth="1.5" />
        </g>,
      ];
  }
}

function Panel({ ok, children, label }: { ok: boolean; children: ReactNode; label: string }) {
  return (
    <figure className={`overflow-hidden rounded-lg border-2 bg-white ${ok ? "border-[#1f8a4c]" : "border-[#c2342b]"}`}>
      <svg viewBox="0 0 160 100" role="img" aria-label={label} className="block aspect-[8/5] w-full">
        {children}
      </svg>
      <figcaption className={`px-2 py-1 text-center text-[12.5px] font-bold text-white ${ok ? "bg-[#1f8a4c]" : "bg-[#c2342b]"}`}>{label}</figcaption>
    </figure>
  );
}

type Cap = { alt: { en: string; hi: string }; wrong: { en: string; hi: string }; right: { en: string; hi: string } };
const RW_CAPTION: Record<string, Cap> = {
  "construction-budget": { alt: { en: "Wrong vs right construction budget", hi: "बजट: ग़लत बनाम सही" }, wrong: { en: "only the building cost counted, owner worried", hi: "सिर्फ़ मकान का खर्च गिना, टेंशन" }, right: { en: "land, papers, building, interiors and a reserve all counted", hi: "प्लॉट, कागज़, मकान, इंटीरियर और रिज़र्व सब गिने" } },
  "land-documents": { alt: { en: "Wrong vs right land check", hi: "प्लॉट जाँच: ग़लत बनाम सही" }, wrong: { en: "only loose papers, boundary not matching the neighbour", hi: "सिर्फ़ खुले कागज़, सीमा पड़ोसी से मेल नहीं खाती" }, right: { en: "plot measured on site and papers checked and stamped", hi: "प्लॉट साइट पर नपा और कागज़ जाँचे व मुहर लगे" } },
  "building-approvals": { alt: { en: "Wrong vs right setback", hi: "सेटबैक: ग़लत बनाम सही" }, wrong: { en: "building built past the marked boundary line", hi: "इमारत तय सीमा रेखा के बाहर तक बना दी" }, right: { en: "building inside the marked setback lines as per the sanctioned map", hi: "मंज़ूर नक्शे के हिसाब से सीमा रेखा के अंदर बनी इमारत" } },
  "house-planning": { alt: { en: "Wrong vs right house planning", hi: "प्लानिंग: ग़लत बनाम सही" }, wrong: { en: "columns not in one line, toilets scattered", hi: "कॉलम एक सीध में नहीं, टॉयलेट बिखरे हुए" }, right: { en: "columns in line floor over floor, toilets and kitchen stacked, dimensioned plan", hi: "कॉलम हर मंज़िल पर एक सीध में, टॉयलेट-किचन ऊपर-नीचे, नाप वाला नक्शा" } },
  "contractor-agreement": { alt: { en: "Wrong vs right contractor payment", hi: "ठेकेदार भुगतान: ग़लत बनाम सही" }, wrong: { en: "big cash advance, nothing in writing", hi: "बड़ा नक़द एडवांस, लिखा-पढ़ी कुछ नहीं" }, right: { en: "signed agreement and payment stage by stage after checking the work", hi: "साइन किया एग्रीमेंट और काम जाँचकर चरण-दर-चरण भुगतान" } },
  "house-construction-site-preparation": { alt: { en: "Wrong vs right plinth level and layout", hi: "प्लिंथ लेवल और लेआउट: ग़लत बनाम सही" }, wrong: { en: "plinth below road level, rain water enters", hi: "प्लिंथ सड़क से नीचे, बारिश का पानी अंदर आता है" }, right: { en: "plinth above road level, marked layout with equal diagonals", hi: "प्लिंथ सड़क से ऊपर, बराबर विकर्ण वाला मार्किंग" } },
  "house-foundation-construction-steps": { alt: { en: "Wrong vs right footing", hi: "फ़ुटिंग: ग़लत बनाम सही" }, wrong: { en: "steel lying in muddy water, no PCC bed", hi: "सरिया कीचड़ वाले पानी में, PCC नहीं" }, right: { en: "PCC bed, cover blocks under steel, dry pit, curing with wet bags", hi: "PCC बेड, सरिये के नीचे कवर ब्लॉक, सूखा गड्ढा, गीले बोरे से क्योरिंग" } },
  "rcc-column-beam-slab-construction-steps": { alt: { en: "Wrong vs right beam-column joint", hi: "बीम-कॉलम जोड़: ग़लत बनाम सही" }, wrong: { en: "wide stirrup spacing, honeycomb, pipe cutting steel", hi: "स्टिरप दूर-दूर, कंक्रीट में छेद, पाइप सरिये को काट रहा" }, right: { en: "close stirrups at the joint, staggered laps, tight props, sleeve for the pipe", hi: "जोड़ पर पास-पास स्टिरप, लैप आगे-पीछे, मज़बूत प्रॉप, पाइप के लिए स्लीव" } },
  "brick-wall-construction-checklist": { alt: { en: "Wrong vs right brickwork", hi: "ईंट की दीवार: ग़लत बनाम सही" }, wrong: { en: "joints in one line, thick mortar, short lintel bearing", hi: "जोड़ एक सीध में, मोटा मसाला, लिंटल का सहारा कम" }, right: { en: "staggered bricks, even thin joints, plumb checked, full lintel bearing", hi: "ईंटें आगे-पीछे, बराबर पतले जोड़, साहुल से जाँच, लिंटल का पूरा सहारा" } },
  "terrace-waterproofing-roof-slab-steps": { alt: { en: "Wrong vs right terrace waterproofing", hi: "छत वॉटरप्रूफिंग: ग़लत बनाम सही" }, wrong: { en: "water stands, crack, stain on the ceiling below", hi: "पानी जमता है, दरार, नीचे छत पर दाग" }, right: { en: "slope to outlet, membrane turned up the parapet, water test done", hi: "आउटलेट की ओर ढाल, पैरापेट तक मेम्ब्रेन, पानी भरकर टेस्ट" } },
  "house-electrical-plumbing-checklist-before-plaster": { alt: { en: "Wrong vs right wiring and pipes", hi: "वायरिंग-पाइप: ग़लत बनाम सही" }, wrong: { en: "wall broken roughly, loose wires, pipe without slope", hi: "दीवार बेढंगी तोड़ी, खुले तार, बिना ढाल का पाइप" }, right: { en: "neat cut chase, wires in conduit, earthing, sloping waste pipe, pressure test", hi: "सीधी कटी चेज़, कंड्यूट में तार, अर्थिंग, ढाल वाला पाइप, प्रेशर टेस्ट" } },
  "plaster-flooring-tiles-doors-windows-checklist": { alt: { en: "Wrong vs right bathroom tiling", hi: "बाथरूम टाइल: ग़लत बनाम सही" }, wrong: { en: "tile on blobs of mortar, hollow gaps, water standing", hi: "टाइल मसाले के गुटकों पर, नीचे खाली जगह, पानी जमा" }, right: { en: "full adhesive bed, slope to drain, waterproofing turned up the wall", hi: "पूरी सतह पर चिपकाने वाला मसाला, नाली की ओर ढाल, दीवार तक वॉटरप्रूफिंग" } },
  "house-painting-finishing-steps": { alt: { en: "Wrong vs right wall paint", hi: "दीवार पेंट: ग़लत बनाम सही" }, wrong: { en: "damp wall, peeling and blistering paint", hi: "नम दीवार, पेंट उखड़ रहा और फफोले" }, right: { en: "dry plaster, putty, primer, then two coats of paint", hi: "सूखा प्लास्टर, पुट्टी, प्राइमर, फिर दो कोट पेंट" } },
  "house-handover-completion-certificate-checklist": { alt: { en: "Wrong vs right house handover", hi: "हैंडओवर: ग़लत बनाम सही" }, wrong: { en: "full payment first, defect list ignored", hi: "पहले पूरा पैसा, कमियों की लिस्ट अनदेखी" }, right: { en: "snag list cleared, completion certificate, some money held back, then keys", hi: "कमियाँ ठीक, कंप्लीशन सर्टिफ़िकेट, कुछ रकम रोककर, फिर चाबी" } },
};

export function RightWrong({ lang, slug }: { lang: XLang; slug: string }) {
  const d = STAGE_COMPARE[slug];
  if (!d) return null;
  const l: Lang = lang === "hi" ? "hi" : "en";
  const st = getStruct(slug);
  const stImg = st && existsSync(path.join(process.cwd(), "public", "home", "structure", `${slug}.webp`));
  const cap: Cap | undefined = st ? (stImg ? st.rw : undefined) : RW_CAPTION[slug];
  const imgSrc = st ? `/home/structure/${slug}.webp` : `/home/rw/${slug}.webp`;
  const sk = !cap && d.sketch ? sketchPair(d.sketch) : null;
  return (
    <section aria-label={L(l, "Right and wrong at a glance", "सही और ग़लत, एक नज़र में")} className="rounded-xl border border-line bg-white p-4">
      <h2 className="font-display text-[19px] font-extrabold leading-snug tracking-tight">{L(l, "Right and wrong at a glance", "सही और ग़लत, एक नज़र में")}</h2>
      {cap && (
        <figure className="mt-3">
          <a href={imgSrc} target="_blank" rel="noopener" className="block overflow-hidden rounded-lg border border-line">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={imgSrc} alt={cap.alt[l]} width={1200} height={751} loading="lazy" className="h-auto w-full" />
          </a>
          <figcaption className="mt-1.5 text-[12.5px] leading-snug text-muted">
            <span className="font-bold text-[#c2342b]">{L(l, "Left (red ✗): ", "बायीं ओर (लाल ✗): ")}</span>{cap.wrong[l]}
            <br />
            <span className="font-bold text-[#1f8a4c]">{L(l, "Right (green ✓): ", "दायीं ओर (हरा ✓): ")}</span>{cap.right[l]}
            <br />
            <span className="text-[11.5px]">{L(l, "Tap the picture to see it bigger. Illustration (AI-generated), not to scale.", "बड़ा देखने के लिए फ़ोटो पर टैप करें। समझाने के लिए चित्र (AI से बना), नाप के अनुसार नहीं।")}</span>
          </figcaption>
        </figure>
      )}
      {sk && (
        <div className="mt-3 grid grid-cols-2 gap-3">
          <Panel ok label={L(l, "Right", "सही")}>{sk[0]}</Panel>
          <Panel ok={false} label={L(l, "Wrong", "ग़लत")}>{sk[1]}</Panel>
        </div>
      )}
      {sk && <p className="mt-1 text-[11.5px] text-muted">{L(l, "Simple sketch, not to scale.", "सिर्फ़ समझाने का स्केच, नाप के अनुसार नहीं।")}</p>}
      <ul className="mt-3 flex flex-col gap-3">
        {d.pairs.map((p) => (
          <li key={p.right.en} className="flex flex-col gap-1.5 text-[14px] leading-snug">
            <span className="flex gap-2 rounded-md bg-[#e8f6ee] px-2.5 py-2"><span aria-hidden="true" className="font-black text-[#1f8a4c]">✓</span><span><span className="sr-only">{L(l, "Right: ", "सही: ")}</span>{p.right[l]}</span></span>
            <span className="flex gap-2 rounded-md bg-[#fdecea] px-2.5 py-2"><span aria-hidden="true" className="font-black text-[#c2342b]">✗</span><span><span className="sr-only">{L(l, "Wrong: ", "ग़लत: ")}</span>{p.wrong[l]}</span></span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Two columns on wide screens: the page on the left, photo and right-vs-wrong on the right. */
export function StageLayout({ lang, slug, children }: { lang: XLang; slug: string; children: ReactNode }) {
  if (!STAGE_COMPARE[slug] && !STAGE_IMG[slug]) return <>{children}</>;
  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-12">
      <div className="flex min-w-0 flex-col gap-14">
        <div className="flex flex-col gap-6 lg:hidden">
          <StagePhoto lang={lang} slug={slug} />
          <RightWrong lang={lang} slug={slug} />
        </div>
        {children}
      </div>
      <aside className="hidden flex-col gap-6 lg:flex">
        <StagePhoto lang={lang} slug={slug} />
        <RightWrong lang={lang} slug={slug} />
      </aside>
    </div>
  );
}
