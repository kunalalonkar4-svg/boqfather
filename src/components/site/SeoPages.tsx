import Link from "next/link";
import type { ReactNode } from "react";
import { calcHouse, LABOUR_RATES, LOCATION_FACTORS, QUALITY_RATES, ROOM_DEFS, RoomType, THUMB_RULES } from "@/engine";
import {
  getQuestion,
  getTopic,
  questionExtra,
  GUIDE_BASE,
  QUESTIONS,
  TOPICS,
} from "@/content/guideTopics";
import {
  buildableSqft,
  ftIn,
  getPlot,
  inr,
  lakh,
  plotArea,
  plotEstimate,
  plotRooms,
  PLOTS,
  plotSlug,
  plotSummary,
  SQFT_SIZES,
  sqftSlug,
} from "@/content/plots";
import { getCity, cityRates } from "@/content/cities";
import { name, t } from "@/i18n/ui";
import { FACING_NAME, NAKSHE } from "@/content/naksha";
import { baseLang, Lang, OWNER, langPath, SITE_NAME, SITE_URL, type XLang } from "@/lib/site";
import HouseCalc from "@/components/calcs/HouseCalc";
import { CHECKLIST, CHECKLIST_COUNT, ytUrl } from "@/content/checklist";
import { Checklist } from "./ChecklistClient";
import { SiteFooter, SiteHeader } from "./Chrome";
import { GuideLinks } from "./GuideLinks";
import { StageLayout } from "./StageAside";
import { Byline } from "./Byline";
import { EARLIER, STAGES } from "@/content/journey";
import { STRUCT } from "@/content/structureGuide";
import { JourneyRoadmap } from "./JourneyPages";
import { PlotPlanPreview } from "./PlotPlanPreview";

const L = (lang: Lang, en: string, hi: string) => (lang === "hi" ? hi : en);
const num = (n: number, d = 0) =>
  n.toLocaleString("en-IN", { maximumFractionDigits: d });

/* ---------------------------------------------------------------- shell */

type Crumb = { name: string; path?: string };

export function Shell({
  lang,
  path,
  crumbs,
  h1,
  intro,
  faqs,
  faqsHidden,
  byline,
  children,
}: {
  lang: XLang;
  path: string;
  crumbs: Crumb[];
  h1: string;
  intro: ReactNode;
  faqs?: { q: string; a: string }[];
  /** Only in the structured data (the page shows the answer itself). */
  faqsHidden?: boolean;
  /** Show "Estimates by <engineer>" under the intro (cost, plan and guide pages). */
  byline?: boolean;
  children: ReactNode;
}) {
  const all: Crumb[] = [{ name: SITE_NAME, path: "/" }, ...crumbs];
  const isGuide = path.startsWith(GUIDE_BASE);
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: all.map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: c.name,
        item: `${SITE_URL}${langPath(lang, c.path ?? path)}`,
      })),
    },
    ...(isGuide
      ? [
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: h1,
            inLanguage: lang === "hi" ? "hi-IN" : "en-IN",
            mainEntityOfPage: `${SITE_URL}${langPath(lang, path)}`,
            datePublished: path.startsWith(`${GUIDE_BASE}/`) && STRUCT.some((x) => path.endsWith(x.slug)) ? "2026-12-06" : "2026-11-20",
            dateModified: "2026-12-06",
            author: { "@type": "Person", name: OWNER.name, url: `${SITE_URL}${langPath(lang, "about")}` },
            publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
          },
        ]
      : []),
    ...(faqs?.length
      ? [
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          },
        ]
      : []),
  ];
  return (
    <>
      <SiteHeader
        lang={lang}
        altPath={langPath(lang === "en" ? "hi" : "en", path)}
      />
      <main lang={lang} className="relative bg-[#f4f7fb]">
        <div className="relative overflow-hidden bg-night text-white">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.18] [background-image:linear-gradient(to_right,#3b82f6_1px,transparent_1px),linear-gradient(to_bottom,#3b82f6_1px,transparent_1px)] [background-size:44px_44px] [mask-image:linear-gradient(to_bottom_left,black,transparent_70%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-[#146ef5] via-[#3b82f6] to-transparent"
          />
          <div className="relative mx-auto w-full max-w-6xl px-4 pb-12 pt-7 sm:px-6 sm:pb-16 sm:pt-10">
            <nav
              aria-label="Breadcrumb"
              className="w-fit max-w-full truncate text-[13px] text-mist"
            >
              {all.map((c, i) => (
                <span key={c.name}>
                  {i > 0 && <span className="mx-1.5 opacity-60">/</span>}
                  {c.path && i < all.length - 1 ? (
                    <Link href={langPath(lang, c.path)} className="hover:text-white">
                      {c.name}
                    </Link>
                  ) : (
                    <span className="text-white">{c.name}</span>
                  )}
                </span>
              ))}
            </nav>
            <div className="mt-5 flex max-w-3xl flex-col gap-4">
              <h1 className="font-display text-[32px] font-extrabold leading-[1.08] tracking-tight [text-wrap:balance] sm:text-[46px]">
                {h1}
              </h1>
              <div className="text-[16px] leading-relaxed text-[#c7d3e3] sm:text-[18px] [&_a]:text-white [&_a]:underline [&_strong]:text-white">
                {intro}
              </div>
              {byline && <Byline lang={lang} className="text-mist [&_a]:text-white" />}
            </div>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-6xl px-4 pb-16 pt-10 sm:px-6 sm:pt-12">
        <div className="flex flex-col gap-14">{children}</div>
        {isGuide && <GuideRoadmap lang={lang} path={path} />}
        {!isGuide && (path.startsWith("house-construction-cost") || path.startsWith("house-plan")) && <GuideLinks lang={lang} />}
        <aside className="mt-12 flex max-w-3xl items-start gap-4 rounded-xl border border-line bg-white p-5">
          <span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-night text-[15px] font-extrabold text-white">KA</span>
          <p className="text-[14px] leading-relaxed text-body">
            <strong className="text-ink">{lang === "hi" ? "तैयार करने वाले: " : "Prepared by "}{OWNER.name}</strong>
            {lang === "hi"
              ? ", सिविल इंजीनियर और वैल्यूअर (IIV पुणे, Cat-I/F-7426)। रेट और अंगूठा-नियम बाज़ार और साइट अनुभव पर आधारित हैं। कोई ग़लती दिखे तो "
              : ", civil engineer and valuer (IIV Pune, Cat-I/F-7426). Rates and rules of thumb come from market data and site experience. Spotted a mistake? "}
            <Link href={langPath(lang, "feedback")} className="font-semibold text-amber-dark underline underline-offset-2">
              {lang === "hi" ? "बताइए" : "Tell us"}
            </Link>
            {" · "}
            <Link href={langPath(lang, "about")} className="font-semibold text-amber-dark underline underline-offset-2">
              {lang === "hi" ? "हमारे बारे में" : "About the author"}
            </Link>
          </p>
        </aside>
        {faqs?.length && !faqsHidden ? <Faqs lang={lang} faqs={faqs} /> : null}
        <p className="mt-6 max-w-3xl rounded-lg border border-[#f0dfae] bg-warn-tint px-5 py-4 text-[13px] leading-relaxed text-[#4a3b12]">
          {lang === "mr"
            ? "हे निकाल प्रमाण अंगठा-नियमांवर आणि दिलेल्या माहितीवर आधारित प्राथमिक अंदाज आहेत. अंतिम प्रमाण ड्रॉइंग आणि सविस्तर BOQ मधून येते. स्ट्रक्चरल आकार आणि सळईची तपासणी पात्र अभियंत्याने करावी."
            : lang === "gu"
              ? "આ પરિણામો પ્રમાણભૂત અંગૂઠા-નિયમો અને આપેલી માહિતી પર આધારિત પ્રાથમિક અંદાજ છે. અંતિમ જથ્થા ડ્રોઇંગ અને વિગતવાર BOQ પરથી આવે છે. સ્ટ્રક્ચરલ સાઇઝ અને સળિયાની તપાસ લાયક એન્જિનિયરે કરવી જોઈએ."
              : t(lang).disclaimer}
        </p>
        </div>
      </main>
      <SiteFooter lang={lang} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}

/** Every guide page links to the whole roadmap, so each stage page gets inbound links. */
function GuideRoadmap({ lang, path }: { lang: XLang; path: string }) {
  const l: Lang = lang === "hi" ? "hi" : "en";
  const items = [
    ...EARLIER.map((e) => ({ n: e.n, slug: e.slug, title: e.short[l] })),
    ...STAGES.map((e) => ({ n: e.n, slug: e.slug, title: e.short[l] })),
  ].sort((a, b) => a.n - b.n);
  const extra = [
    ...STRUCT.map((x) => ({ slug: x.slug, title: x.short[l] })),
    { slug: "checklist", title: L(l, "82-point site checklist with videos", "82 पॉइंट की साइट चेकलिस्ट, वीडियो के साथ") },
    { slug: "contractor-agreement-format", title: L(l, "Contractor agreement format", "ठेकेदार एग्रीमेंट फ़ॉर्मेट") },
    { slug: "contractor-agreement-sample", title: L(l, "Sample agreement", "सैंपल एग्रीमेंट") },
  ];
  return (
    <nav aria-label={L(l, "House building roadmap", "घर बनाने का रोडमैप")} className="mt-12 max-w-3xl">
      <h2 className="font-display text-[20px] font-extrabold tracking-tight">
        {L(l, "The full house-building roadmap", "घर बनाने का पूरा रोडमैप")}
      </h2>
      <ol className="mt-3 grid gap-x-6 gap-y-1.5 text-[14px] sm:grid-cols-2">
        {items.map((it) => {
          const href = `${GUIDE_BASE}/${it.slug}`;
          return (
            <li key={it.slug}>
              {href === path ? (
                <span className="font-semibold text-ink">{it.n}. {it.title}</span>
              ) : (
                <Link href={langPath(lang, href)} className="text-steel hover:text-ink hover:underline">
                  {it.n}. {it.title}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-[14px]">
        {extra.map((it) => {
          const href = `${GUIDE_BASE}/${it.slug}`;
          return href === path ? null : (
            <li key={it.slug}>
              <Link href={langPath(lang, href)} className="font-semibold text-steel hover:text-ink hover:underline">
                {it.title}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export function H2({ children }: { children: ReactNode }) {
  return (
    <h2 className="border-l-4 border-amber pl-3.5 font-display text-[24px] font-extrabold leading-tight tracking-tight [text-wrap:balance] sm:text-[30px]">
      {children}
    </h2>
  );
}

export function Faqs({
  lang,
  faqs,
}: {
  lang: XLang;
  faqs: { q: string; a: string }[];
}) {
  return (
    <section className="mt-16 max-w-3xl">
      <H2>{lang === "mr" ? "वारंवार विचारले जाणारे प्रश्न" : lang === "gu" ? "વારંવાર પુછાતા પ્રશ્નો" : t(baseLang(lang)).faq}</H2>
      <div className="mt-4 flex flex-col gap-2">
        {faqs.map((f) => (
          <details
            key={f.q}
            className="group rounded-lg border border-line bg-white px-5 py-4 transition open:pb-5 open:shadow-sm hover:border-[#d6d0c4]"
          >
            <summary className="cursor-pointer list-none text-[16px] font-semibold marker:hidden [&::-webkit-details-marker]:hidden">
              <span className="flex items-start justify-between gap-3">
                {f.q}
                <span
                  aria-hidden="true"
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-tint text-[18px] text-amber-dark transition group-open:rotate-45"
                >
                  +
                </span>
              </span>
            </summary>
            <p className="mt-2 text-[14px] leading-relaxed text-body">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function Stats({ items }: { items: [string, string][] }) {
  return (
    <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {items.map(([k, v]) => (
        <div
          key={k}
          className="flex flex-col gap-1.5 rounded-lg border border-line bg-white px-5 py-4 shadow-[0_8px_24px_-16px_rgba(22,24,26,0.25)]"
        >
          <dt className="text-[12px] font-bold uppercase tracking-[0.08em] text-muted">
            {k}
          </dt>
          <dd className="font-display text-[22px] font-extrabold leading-tight sm:text-[26px]">
            {v}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function Table({
  head,
  rows,
  caption,
  left,
}: {
  head: string[];
  rows: ReactNode[][];
  caption?: string;
  /** Text columns: left-align every column instead of right-aligning the numbers. */
  left?: boolean;
}) {
  return (
    <div className="overflow-x-auto rounded-lg border border-line bg-white shadow-[0_8px_24px_-18px_rgba(22,24,26,0.3)]">
      <table className="w-full min-w-[480px] border-collapse text-[14px]">
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead>
          <tr className="bg-[#eef4fb] text-left">
            {head.map((h, i) => (
              <th
                key={h}
                scope="col"
                className={
                  "px-4 py-2.5 font-semibold " + (i > 0 && !left ? "text-right" : "")
                }
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-t border-line">
              {r.map((c, j) => (
                <td
                  key={j}
                  className={
                    "px-4 py-2.5 " +
                    (j > 0 && !left ? "text-right tabular-nums" : "font-medium")
                  }
                >
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Cta({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex h-12 w-fit items-center gap-2 rounded-[4px] bg-amber px-6 text-[15px] font-bold text-white transition hover:bg-amber-dark"
    >
      {children}
    </Link>
  );
}

export function LinkGrid({
  links,
}: {
  links: { href: string; title: string; sub: string; current?: boolean }[];
}) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
      {links.map((l) => (
        <li key={l.href}>
          <Link
            href={l.href}
            aria-current={l.current ? "page" : undefined}
            className={
              "flex h-full flex-col gap-0.5 rounded-lg border bg-white px-4 py-3.5 transition hover:-translate-y-0.5 hover:border-amber hover:shadow-md " +
              (l.current ? "border-amber" : "border-line")
            }
          >
            <span className="font-display text-[17px] font-extrabold">
              {l.title}
            </span>
            <span className="text-[13px] text-muted">{l.sub}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/* ---------------------------------------------------------------- plot pages */

const ROOM_EXTRA: Record<string, [string, string]> = {
  porch: ["Porch", "पोर्च"],
  open: ["Open sit-out", "खुला सिट-आउट"],
  dress: ["Dress", "ड्रेस"],
};
const roomLabel = (type: string, floor: number, lang: Lang, mFt = 30) => {
  if (type === "open" && floor > 0 && mFt < 5.25)
    return L(lang, "Dry balcony", "ड्राई बालकनी");
  if (type === "porch" && mFt < 4.9) return L(lang, "Entrance", "प्रवेश");
  if (type === "open" && floor > 0) return L(lang, "Open terrace", "खुली छत");
  if (ROOM_EXTRA[type]) return L(lang, ...ROOM_EXTRA[type]);
  if (type in ROOM_DEFS)
    return ROOM_DEFS[type as RoomType].name[lang]
      .replace(" / living", "")
      .replace(" / bath", "")
      .replace(" / लिविंग", "")
      .replace(" / बाथ", "");
  return type;
};
const FLOORS = (i: number, lang: Lang) =>
  lang === "hi"
    ? ["ग्राउंड फ़्लोर", "पहली मंज़िल", "दूसरी मंज़िल"][i]
    : ["Ground floor", "First floor", "Second floor"][i];

export const plotTitle = (slug: string, lang: Lang) => {
  const p = getPlot(slug)!;
  const s = `${p.w}x${p.d}`;
  return L(
    lang,
    `${s} House Plan (${plotArea(p)} sq ft): ${p.bhk} BHK G+1 Design with Cost`,
    `${s} घर का नक्शा (${plotArea(p)} sq ft): ${p.bhk} BHK G+1 डिज़ाइन और खर्च`,
  );
};
/** Short search-result title (under ~60 chars). */
export const plotMetaTitle = (slug: string, lang: Lang) => {
  const p = getPlot(slug)!;
  const s = `${p.w}x${p.d}`;
  return L(
    lang,
    `${s} House Plan: ${p.bhk} BHK G+1 Design & Cost`,
    `${s} घर का नक्शा: ${p.bhk} BHK G+1 और खर्च`,
  );
};
export const plotDescription = (slug: string, lang: Lang) => {
  const p = getPlot(slug)!;
  const g1 = plotSummary(p, 2);
  const s = `${p.w}×${p.d}`;
  return L(
    lang,
    `${s} plot house plan: G+1 ${p.bhk}BHK with parking, drawn to scale, ground and first floor. Construction cost about ${lakh(g1.total, "en")} for ${num(g1.builtUp)} sq ft, with cement, steel and brick quantities.`,
    `${s} प्लॉट का नक्शा: पार्किंग के साथ G+1 ${p.bhk}BHK, स्केल पर ग्राउंड और पहली मंज़िल। ${num(g1.builtUp)} sq ft बनाने का खर्च लगभग ${lakh(g1.total, "hi")}, सीमेंट, सरिया और ईंट की मात्रा के साथ।`,
  );
};

export function PlotPage({ lang, slug }: { lang: Lang; slug: string }) {
  const p = getPlot(slug)!;
  const s = `${p.w}×${p.d}`;
  const path = `house-plan/${slug}`;
  const g1 = plotSummary(p, 2);
  const g2 = plotSummary(p, 3);
  const { fit } = plotEstimate(p, 2);
  const floorsRooms = plotRooms(p, 2);
  const bw = p.w - 2 * p.side,
    bd = p.d - p.front - p.back;
  const gaj = plotArea(p) / 9;
  const hasParking = fit.floorRooms[0].some((r) => r.type === "parking");
  const tool = `${langPath(lang, "house-boq-estimate")}?w=${p.w}&d=${p.d}&bhk=${p.bhk}&floors=2&front=${p.front}&back=${p.back}&side=${p.side}&facing=E`;
  const setbackText = L(
    lang,
    `${p.front} ft in front, ${p.back} ft at the back${p.side ? ` and ${p.side} ft on each side` : " and none on the sides"}`,
    `आगे ${p.front} ft, पीछे ${p.back} ft${p.side ? ` और दोनों बगल ${p.side}-${p.side} ft` : " और बगल में कुछ नहीं"}`,
  );
  const mat = (k: string) => g1.materials.find((m) => m.key === k);
  const cement = mat("cement"),
    steel = mat("steel");

  const faqs = [
    {
      q: L(
        lang,
        `How much does it cost to build a house on a ${s} plot?`,
        `${s} प्लॉट पर घर बनाने में कितना खर्च आएगा?`,
      ),
      a: L(
        lang,
        `A G+1 house of about ${num(g1.builtUp)} sq ft built-up on a ${s} plot costs about ${lakh(g1.total, "en")} at standard finish (${lakh(g1.basic, "en")} basic to ${lakh(g1.premium, "en")} premium) in a tier-2 city, material and labour together. A G+2 house of ${num(g2.builtUp)} sq ft costs about ${lakh(g2.total, "en")}.`,
        `${s} प्लॉट पर लगभग ${num(g1.builtUp)} sq ft बिल्ट-अप का G+1 घर टियर-2 शहर में स्टैंडर्ड फ़िनिश में लगभग ${lakh(g1.total, "hi")} (बेसिक ${lakh(g1.basic, "hi")} से प्रीमियम ${lakh(g1.premium, "hi")}) में बनता है — सामग्री और मज़दूरी मिलाकर। ${num(g2.builtUp)} sq ft का G+2 घर लगभग ${lakh(g2.total, "hi")} में।`,
      ),
    },
    {
      q: L(
        lang,
        `How many bedrooms can be built on a ${s} plot?`,
        `${s} प्लॉट में कितने बेडरूम बन सकते हैं?`,
      ),
      a: L(
        lang,
        `With setbacks of ${setbackText}, each floor can be about ${bw} × ${bd} ft. A G+1 house fits ${p.bhk} bedrooms${hasParking ? " with car parking" : ""}; a G+2 house can take one or two more.`,
        `${setbackText} सेटबैक छोड़कर हर मंज़िल लगभग ${bw} × ${bd} ft की बनती है। G+1 में ${p.bhk} बेडरूम${hasParking ? " कार पार्किंग के साथ" : ""} आते हैं; G+2 में एक-दो और।`,
      ),
    },
    ...(cement && steel
      ? [
          {
            q: L(
              lang,
              `How much cement and steel for a ${s} G+1 house?`,
              `${s} G+1 घर में कितना सीमेंट और सरिया लगेगा?`,
            ),
            a: L(
              lang,
              `About ${num(cement.qty)} bags of cement and ${num(steel.qty)} kg (${num(steel.qty / 1000, 1)} tonnes) of steel for this plan, worked out item by item from the BOQ. Add 3–5% for wastage when ordering.`,
              `इस नक्शे में लगभग ${num(cement.qty)} बोरी सीमेंट और ${num(steel.qty)} किलो (${num(steel.qty / 1000, 1)} टन) सरिया — BOQ से आइटम-वार निकाला गया। ऑर्डर करते समय 3–5% वेस्टेज जोड़ें।`,
            ),
          },
        ]
      : []),
    {
      q: L(
        lang,
        `Is this plan right for an east or north facing ${s} plot?`,
        `क्या यह नक्शा पूर्व या उत्तर मुखी ${s} प्लॉट के लिए ठीक है?`,
      ),
      a: L(
        lang,
        "The road is at the bottom of the drawing, so the plan works for any facing. Open the plan in the BOQ tool, pick your road direction and the north arrow turns with it; move rooms there if you follow vastu.",
        "ड्रॉइंग में सड़क नीचे है, इसलिए नक्शा किसी भी दिशा के लिए चलता है। BOQ टूल में नक्शा खोलें, सड़क की दिशा चुनें तो उत्तर का तीर उसी हिसाब से घूमता है; वास्तु मानते हैं तो कमरे वहीं बदलें।",
      ),
    },
    {
      q: L(
        lang,
        `How long will a ${s} G+1 house take to build?`,
        `${s} G+1 घर बनने में कितना समय लगेगा?`,
      ),
      a: L(
        lang,
        `About ${g1.months} months from digging to handover with a steady crew and money on time.`,
        `लगातार काम और समय पर पैसा हो तो खुदाई से हैंडओवर तक लगभग ${g1.months} महीने।`,
      ),
    },
  ];

  return (
    <Shell
      byline
      lang={lang}
      path={path}
      crumbs={[
        { name: L(lang, "House plans", "घर के नक्शे"), path: "house-plan" },
        { name: `${s}` },
      ]}
      h1={plotTitle(slug, lang)}
      faqs={faqs}
      intro={
        <p>
          {L(
            lang,
            `A ${p.w} ft × ${p.d} ft plot is ${num(plotArea(p))} sq ft (${num(gaj, 1)} gaj). Leaving ${setbackText}, the house can be ${bw} × ${bd} ft = ${num(buildableSqft(p))} sq ft per floor. Below is a G+1 ${p.bhk}BHK plan${hasParking ? " with car parking" : ""} drawn to scale, and its cost worked out item by item: about ${lakh(g1.total, "en")} at standard finish.`,
            `${p.w} ft × ${p.d} ft का प्लॉट ${num(plotArea(p))} sq ft (${num(gaj, 1)} गज़) का होता है। ${setbackText} छोड़कर घर ${bw} × ${bd} ft = ${num(buildableSqft(p))} sq ft प्रति मंज़िल बन सकता है। नीचे${hasParking ? " कार पार्किंग के साथ" : ""} G+1 ${p.bhk}BHK का स्केल पर बना नक्शा है, और आइटम-वार निकाला गया खर्च: स्टैंडर्ड फ़िनिश में लगभग ${lakh(g1.total, "hi")}।`,
          )}
        </p>
      }
    >
      <Stats
        items={[
          [L(lang, "Plot area", "प्लॉट एरिया"), `${num(plotArea(p))} sq ft`],
          [L(lang, "House per floor", "घर प्रति मंज़िल"), `${bw} × ${bd} ft`],
          [L(lang, "Built-up G+1", "बिल्ट-अप G+1"), `${num(g1.builtUp)} sq ft`],
          [L(lang, "Cost G+1", "खर्च G+1"), lakh(g1.total, lang)],
        ]}
      />

      <section className="flex flex-col gap-4">
        <H2>
          {L(
            lang,
            `${s} house plan — ground and first floor`,
            `${s} घर का नक्शा — ग्राउंड और पहली मंज़िल`,
          )}
        </H2>
        <div className="rounded-lg border border-line bg-white p-4 sm:p-6">
          <PlotPlanPreview lang={lang} slug={slug} />
        </div>
        {fit.notes.length > 0 && (
          <ul className="flex flex-col gap-1.5 text-[14px] text-body">
            {fit.notes.map((n) => (
              <li
                key={n.en}
                className="rounded-lg bg-amber-tint px-3 py-2 text-ink"
              >
                {n[lang]}
              </li>
            ))}
          </ul>
        )}
        <div className="flex flex-wrap items-center gap-3">
          <Cta href={tool}>
            {L(
              lang,
              "Change this plan · full BOQ, PDF, Excel →",
              "यह नक्शा बदलें · पूरा BOQ, PDF, Excel →",
            )}
          </Cta>
          <span className="text-[13px] text-muted">
            {L(
              lang,
              "Opens the plan in the estimate tool: change BHK, floors, road direction or any room.",
              "नक्शा एस्टिमेट टूल में खुलेगा: BHK, मंज़िल, सड़क की दिशा या कोई भी कमरा बदलें।",
            )}
          </span>
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <H2>
          {L(
            lang,
            `${s} naksha for every road direction (Vastu)`,
            `${s} का हर दिशा का नक्शा (वास्तु अनुसार)`,
          )}
        </H2>
        <LinkGrid
          links={NAKSHE.filter((x) => plotSlug(x.plot) === slug).map((x) => ({
            href: langPath(lang, `naksha/${x.slug}`),
            title:
              lang === "hi"
                ? FACING_NAME[x.facing].hi
                : FACING_NAME[x.facing].en,
            sub:
              x.kind === "shop"
                ? L(lang, "with shop", "दुकान के साथ")
                : L(lang, "with parking", "पार्किंग के साथ"),
          }))}
        />
      </section>

      <section className="flex flex-col gap-4">
        <H2>{L(lang, "Rooms and sizes", "कमरे और उनके साइज़")}</H2>
        <div className="grid gap-4 md:grid-cols-2">
          {floorsRooms.map((f) => (
            <div
              key={f.floor}
              className="rounded-lg border border-line bg-white p-4"
            >
              <h3 className="text-[15px] font-bold">{FLOORS(f.floor, lang)}</h3>
              <ul className="mt-2 flex flex-col text-[14px]">
                {f.rooms.map((r, i) => (
                  <li
                    key={i}
                    className="flex justify-between gap-3 border-t border-line py-1.5 first:border-t-0"
                  >
                    <span>
                      {roomLabel(r.type, f.floor, lang, Math.min(r.a, r.b))}
                    </span>
                    <span className="tabular-nums text-muted">
                      {ftIn(r.a)} × {ftIn(r.b)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <H2>
          {L(lang, `${s} house construction cost`, `${s} घर बनाने का खर्च`)}
        </H2>
        <Table
          caption={L(
            lang,
            "Cost by floors and finish",
            "मंज़िल और फ़िनिश के हिसाब से खर्च",
          )}
          head={[
            L(lang, "House", "घर"),
            L(lang, "Built-up", "बिल्ट-अप"),
            L(lang, "Basic", "बेसिक"),
            L(lang, "Standard", "स्टैंडर्ड"),
            L(lang, "Premium", "प्रीमियम"),
            L(lang, "Time", "समय"),
          ]}
          rows={[g1, g2].map((g) => [
            `G+${g.floors - 1}`,
            `${num(g.builtUp)} sq ft`,
            lakh(g.basic, lang),
            <strong key="s">{lakh(g.total, lang)}</strong>,
            lakh(g.premium, lang),
            L(lang, `${g.months} months`, `${g.months} महीने`),
          ])}
        />
        <p className="max-w-3xl text-[14px] leading-relaxed text-body">
          {L(
            lang,
            `Standard finish works out to about ${inr(g1.perSqft)} per sq ft of built-up area for this plan. Prices are for a tier-2 city in 2026, material and labour together; land, approvals, interiors, compound wall and borewell are extra.`,
            `इस नक्शे में स्टैंडर्ड फ़िनिश का खर्च बिल्ट-अप पर लगभग ${inr(g1.perSqft)} per sq ft आता है। दाम 2026 में टियर-2 शहर के, सामग्री और मज़दूरी मिलाकर; ज़मीन, मंज़ूरी, इंटीरियर, बाउंड्री वॉल और बोरवेल अलग।`,
          )}
        </p>
      </section>

      <section className="flex flex-col gap-4">
        <H2>
          {L(
            lang,
            `Material needed for a ${s} G+1 house`,
            `${s} G+1 घर में लगने वाली सामग्री`,
          )}
        </H2>
        <Table
          caption={L(lang, "Material quantities", "सामग्री की मात्रा")}
          head={[L(lang, "Material", "सामग्री"), L(lang, "Quantity", "मात्रा")]}
          rows={g1.materials.map((m) => [
            name(m.key, lang),
            `${num(m.qty)} ${name(m.unit, lang)}`,
          ])}
        />
      </section>

      <section className="flex flex-col gap-4">
        <H2>{L(lang, "Other plot sizes", "दूसरे प्लॉट साइज़")}</H2>
        <LinkGrid
          links={PLOTS.map((q) => ({
            href: langPath(lang, `house-plan/${plotSlug(q)}`),
            title: `${q.w}×${q.d}`,
            sub: L(
              lang,
              `${plotArea(q)} sq ft · ${q.bhk}BHK`,
              `${plotArea(q)} sq ft · ${q.bhk}BHK`,
            ),
            current: plotSlug(q) === slug,
          }))}
        />
      </section>
    </Shell>
  );
}

export function PlotIndexPage({ lang }: { lang: Lang }) {
  return (
    <Shell
      lang={lang}
      path="house-plan"
      crumbs={[{ name: L(lang, "House plans", "घर के नक्शे") }]}
      h1={L(
        lang,
        "House Plans by Plot Size, with Cost",
        "प्लॉट साइज़ के हिसाब से घर के नक्शे और खर्च",
      )}
      intro={
        <p>
          {L(
            lang,
            "Pick your plot size (road-side width × depth, in feet). Each page has a G+1 family house plan drawn to scale — parking, porch, hall, kitchen with dining and bedrooms — and its construction cost and material worked out item by item.",
            "अपना प्लॉट साइज़ चुनें (सड़क की तरफ़ चौड़ाई × गहराई, फ़ीट में)। हर पेज पर स्केल पर बना G+1 फ़ैमिली घर का नक्शा है — पार्किंग, पोर्च, हॉल, किचन-डाइनिंग और बेडरूम — और आइटम-वार निकाला गया खर्च और सामग्री।",
          )}
        </p>
      }
    >
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {PLOTS.map((p) => {
          const g = plotSummary(p, 2);
          return (
            <li key={plotSlug(p)}>
              <Link
                href={langPath(lang, `house-plan/${plotSlug(p)}`)}
                className="flex h-full flex-col gap-2 rounded-lg border border-line bg-white p-5 transition hover:-translate-y-0.5 hover:border-amber"
              >
                <span className="font-display text-[26px] font-extrabold leading-none">
                  {p.w}×{p.d}
                </span>
                <span className="text-[14px] text-body">
                  {L(
                    lang,
                    `${plotArea(p)} sq ft plot · G+1 ${p.bhk}BHK · ${num(g.builtUp)} sq ft built-up`,
                    `${plotArea(p)} sq ft प्लॉट · G+1 ${p.bhk}BHK · ${num(g.builtUp)} sq ft बिल्ट-अप`,
                  )}
                </span>
                <span className="text-[15px] font-semibold text-amber-dark">
                  {L(lang, "about", "लगभग")} {lakh(g.total, lang)} →
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      <section className="flex flex-col gap-3">
        <H2>
          {L(
            lang,
            "Plot size not listed?",
            "आपका प्लॉट साइज़ लिस्ट में नहीं है?",
          )}
        </H2>
        <p className="max-w-3xl text-[15px] leading-relaxed text-body">
          {L(
            lang,
            "Enter any plot size, setbacks, BHK and road direction in the estimate tool — it draws the plan and works out the full BOQ for your plot.",
            "एस्टिमेट टूल में कोई भी प्लॉट साइज़, सेटबैक, BHK और सड़क की दिशा डालें — वह आपके प्लॉट का नक्शा बनाकर पूरा BOQ निकाल देगा।",
          )}
        </p>
        <Cta href={langPath(lang, "house-boq-estimate")}>
          {L(
            lang,
            "Make my plan and estimate →",
            "मेरा नक्शा और एस्टिमेट बनाएं →",
          )}
        </Cta>
      </section>
      <SqftLinks lang={lang} />
    </Shell>
  );
}

/* ---------------------------------------------------------------- built-up area pages */

const sqftCost = (n: number) =>
  (["basic", "standard", "premium"] as const).map((q) => ({
    q,
    v: calcHouse({
      areaPerFloorSqft: n,
      floors: 1,
      quality: q,
      location: "tier2",
    }).values,
  }));

/** Big cities shown in the "cost by city" table of every size page. */
const SIZE_PAGE_CITIES = ["delhi", "mumbai", "bangalore", "chennai", "kolkata", "ahmedabad", "jaipur", "lucknow", "indore", "nagpur", "bhopal", "raipur"];
const sqftCityRows = (n: number) =>
  SIZE_PAGE_CITIES.map((slug) => getCity(slug))
    .filter((c): c is NonNullable<typeof c> => !!c)
    .map((c) => {
      const rate = cityRates(c).standard;
      const total = calcHouse({ areaPerFloorSqft: n, floors: 1, quality: "standard", location: "tier2", baseRate: rate }).values.total;
      return { c, rate, total };
    });

export const sqftTitle = (n: number, lang: Lang) =>
  L(
    lang,
    `${n} sq ft House Construction Cost in India (2026): Material & Labour`,
    `${n} sq ft घर बनाने का खर्च (2026): सीमेंट, सरिया, मज़दूरी`,
  );
/** Short search-result title (under ~60 chars) with the rupee figure up front. */
export const sqftMetaTitle = (n: number, lang: Lang) => {
  const [b, s, p] = sqftCost(n);
  return L(
    lang,
    `${n} sq ft House Cost: ${lakh(b.v.total, "en")} to ${lakh(p.v.total, "en")} (2026)`,
    `${n} sq ft घर बनाने में कितना खर्चा? ${lakh(b.v.total, "hi")}–${lakh(p.v.total, "hi")} (2026)`,
  );
};
export const sqftDescription = (n: number, lang: Lang) => {
  const [b, s, p] = sqftCost(n);
  return L(
    lang,
    `A ${n} sq ft house costs about ${lakh(s.v.total, "en")} (${lakh(b.v.total, "en")} basic to ${lakh(p.v.total, "en")} premium). Cement, steel, sand, brick and labour quantities, plus a free calculator.`,
    `${n} sq ft घर बनाने में लगभग ${lakh(s.v.total, "hi")} खर्चा (बेसिक ${lakh(b.v.total, "hi")} से प्रीमियम ${lakh(p.v.total, "hi")})। सीमेंट, सरिया, रेत, ईंट, मज़दूरी की मात्रा और फ़्री कैलकुलेटर।`,
  );
};

function SqftLinks({ lang, current }: { lang: Lang; current?: number }) {
  return (
    <section className="flex flex-col gap-4">
      <H2>
        {L(
          lang,
          "Construction cost by built-up area",
          "बिल्ट-अप एरिया के हिसाब से खर्च",
        )}
      </H2>
      <LinkGrid
        links={SQFT_SIZES.map((n) => ({
          href: langPath(lang, `house-construction-cost/${sqftSlug(n)}`),
          title: `${n} sq ft`,
          sub: lakh(sqftCost(n)[1].v.total, lang),
          current: n === current,
        }))}
      />
    </section>
  );
}

export function SqftPage({ lang, n }: { lang: Lang; n: number }) {
  const path = `house-construction-cost/${sqftSlug(n)}`;
  const costs = sqftCost(n);
  const s = costs[1].v;
  const mat = (k: string) => s.materials.find((m) => m.key === k)!;
  const near = PLOTS.filter(
    (p) => Math.abs(plotSummary(p, 2).builtUp - n) / n < 0.25,
  );
  const qName = (q: string) =>
    ({
      basic: L(lang, "Basic", "बेसिक"),
      standard: L(lang, "Standard", "स्टैंडर्ड"),
      premium: L(lang, "Premium", "प्रीमियम"),
    })[q]!;
  const faqs = [
    {
      q: L(
        lang,
        `What is the cost of constructing a ${n} sq ft house? (${n} sq ft ghar banane me kitna kharcha aata hai)`,
        `${n} sq ft घर बनाने में कितना खर्च आता है?`,
      ),
      a: L(
        lang,
        `About ${lakh(s.total, "en")} at standard finish (${inr(QUALITY_RATES.standard)} per sq ft), ${lakh(costs[0].v.total, "en")} basic and ${lakh(costs[2].v.total, "en")} premium, in a tier-2 city, material and labour together. Metros are about 15% higher, small towns about 8% lower.`,
        `स्टैंडर्ड फ़िनिश (${inr(QUALITY_RATES.standard)} per sq ft) में लगभग ${lakh(s.total, "hi")}, बेसिक ${lakh(costs[0].v.total, "hi")} और प्रीमियम ${lakh(costs[2].v.total, "hi")} — टियर-2 शहर में, सामग्री और मज़दूरी मिलाकर। मेट्रो में लगभग 15% ज़्यादा, छोटे क़स्बों में लगभग 8% कम।`,
      ),
    },
    {
      q: L(
        lang,
        `How many cement bags are needed for ${n} sq ft? (${n} sq ft me kitni bori cement lagegi)`,
        `${n} sq ft में कितनी बोरी सीमेंट लगेगी?`,
      ),
      a: L(
        lang,
        `About ${num(mat("cement").qty)} bags (0.4 bag per sq ft of built-up area) for the whole house — foundation, frame, brickwork, plaster and flooring.`,
        `पूरे घर में लगभग ${num(mat("cement").qty)} बोरी (बिल्ट-अप के प्रति sq ft 0.4 बोरी) — नींव, ढांचा, चिनाई, प्लास्टर और फ़र्श मिलाकर।`,
      ),
    },
    {
      q: L(
        lang,
        `How much steel is needed for ${n} sq ft? (${n} sq ft me kitna sariya lagega)`,
        `${n} sq ft में कितना सरिया लगेगा?`,
      ),
      a: L(
        lang,
        `About ${num(mat("steel").qty)} kg (${num(mat("steel").qty / 1000, 1)} tonnes) at 4 kg per sq ft for an RCC framed house. The structural drawing and bar bending schedule give the exact figure.`,
        `RCC फ़्रेम घर में 4 किलो प्रति sq ft से लगभग ${num(mat("steel").qty)} किलो (${num(mat("steel").qty / 1000, 1)} टन)। सही आंकड़ा स्ट्रक्चरल ड्रॉइंग और BBS से निकलता है।`,
      ),
    },
    {
      q: L(
        lang,
        `How much aggregate (gitti) is needed for ${n} sq ft? (${n} sq ft me kitna gitti lagega)`,
        `${n} sq ft में कितनी गिट्टी लगेगी?`,
      ),
      a: L(
        lang,
        `About ${num(mat("aggregate").qty)} cft of aggregate (1.35 cft per sq ft of built-up area) for foundation, columns, beams and slab together.`,
        `नींव, कॉलम, बीम और छत मिलाकर लगभग ${num(mat("aggregate").qty)} cft गिट्टी (बिल्ट-अप के प्रति sq ft 1.35 cft)।`,
      ),
    },
    {
      q: L(
        lang,
        `How much sand and how many bricks are needed for ${n} sq ft? (${n} sq ft me kitni ret aur eent lagegi)`,
        `${n} sq ft में कितनी रेत और ईंट लगेगी?`,
      ),
      a: L(
        lang,
        `About ${num(mat("sand").qty)} cft of sand and ${num(mat("bricks").qty)} bricks (1.816 cft and 8 bricks per sq ft of built-up area), for concrete, brickwork and plaster.`,
        `कंक्रीट, चिनाई और प्लास्टर मिलाकर लगभग ${num(mat("sand").qty)} cft रेत और ${num(mat("bricks").qty)} ईंट (बिल्ट-अप के प्रति sq ft 1.816 cft रेत और 8 ईंट)।`,
      ),
    },
    {
      q: L(
        lang,
        `Is ${n} sq ft the plot size or the built-up area?`,
        `${n} sq ft प्लॉट का साइज़ है या बिल्ट-अप एरिया?`,
      ),
      a: L(
        lang,
        `These figures are for ${n} sq ft of built-up area — the total covered floor area of all floors, measured to the outside of the walls. A G+1 house of ${num(n / 2)} sq ft per floor is also ${n} sq ft.`,
        `ये आंकड़े ${n} sq ft बिल्ट-अप एरिया के हैं — सभी मंज़िलों का कुल ढका हुआ एरिया, दीवारों के बाहर तक नापा हुआ। ${num(n / 2)} sq ft प्रति मंज़िल का G+1 घर भी ${n} sq ft ही है।`,
      ),
    },
    {
      q: L(
        lang,
        `How much is the labour cost for ${n} sq ft?`,
        `${n} sq ft की मज़दूरी कितनी होगी?`,
      ),
      a: L(
        lang,
        `Labour is about 30% of the total: roughly ${lakh(s.total * 0.3, "en")} for ${n} sq ft at standard finish.`,
        `मज़दूरी कुल खर्च का लगभग 30% होती है: स्टैंडर्ड फ़िनिश में ${n} sq ft के लिए लगभग ${lakh(s.total * 0.3, "hi")}।`,
      ),
    },
  ];
  return (
    <Shell
      byline
      lang={lang}
      path={path}
      crumbs={[
        {
          name: L(lang, "Construction cost", "निर्माण खर्च"),
          path: "house-construction-cost",
        },
        { name: `${n} sq ft` },
      ]}
      h1={sqftTitle(n, lang)}
      faqs={faqs}
      intro={
        <p>
          {L(
            lang,
            `Building ${n} sq ft of built-up area costs about ${lakh(s.total, "en")} at standard finish — ${inr(s.ratePerSqft)} per sq ft, material and labour together, in a tier-2 city in 2026. Below: cost by finish level, the material you will buy, what each stage costs, and a calculator to change area, floors and city.`,
            `${n} sq ft बिल्ट-अप बनाने में स्टैंडर्ड फ़िनिश में लगभग ${lakh(s.total, "hi")} लगते हैं — ${inr(s.ratePerSqft)} per sq ft, सामग्री और मज़दूरी मिलाकर, 2026 में टियर-2 शहर में। नीचे: फ़िनिश के हिसाब से खर्च, ख़रीदनी पड़ने वाली सामग्री, हर स्टेज का खर्च, और एरिया, मंज़िल और शहर बदलने के लिए कैलकुलेटर।`,
          )}
        </p>
      }
    >
      <Stats
        items={[
          [L(lang, "Standard cost", "स्टैंडर्ड खर्च"), lakh(s.total, lang)],
          [L(lang, "Rate", "रेट"), `${inr(s.ratePerSqft)}/sq ft`],
          [
            L(lang, "Cement", "सीमेंट"),
            `${num(mat("cement").qty)} ${name("bags", lang)}`,
          ],
          [
            L(lang, "Steel", "सरिया"),
            `${num(mat("steel").qty / 1000, 1)} ${L(lang, "tonnes", "टन")}`,
          ],
        ]}
      />

      <section className="flex flex-col gap-4">
        <H2>
          {L(lang, "Cost by finish level", "फ़िनिश लेवल के हिसाब से खर्च")}
        </H2>
        <Table
          head={[
            L(lang, "Finish", "फ़िनिश"),
            L(lang, "Rate per sq ft", "रेट per sq ft"),
            L(lang, "Total", "कुल"),
            L(lang, "Range ±10%", "रेंज ±10%"),
          ]}
          rows={costs.map(({ q, v }) => [
            qName(q),
            inr(v.ratePerSqft),
            <strong key="t">{lakh(v.total, lang)}</strong>,
            `${lakh(v.low, lang)} – ${lakh(v.high, lang)}`,
          ])}
        />
      </section>

      <section className="flex flex-col gap-4">
        <H2>
          {L(
            lang,
            `Material for a ${n} sq ft house`,
            `${n} sq ft घर की सामग्री`,
          )}
        </H2>
        <Table
          head={[
            L(lang, "Material", "सामग्री"),
            L(lang, "Per sq ft", "प्रति sq ft"),
            L(lang, "Quantity", "मात्रा"),
            L(lang, "Approx. cost", "लगभग दाम"),
          ]}
          rows={s.materials.map((m) => [
            name(m.key, lang),
            `${m.perSqft} ${name(m.unit, lang)}`,
            `${num(m.qty)} ${name(m.unit, lang)}`,
            inr(m.amount),
          ])}
        />
      </section>

      <section className="flex flex-col gap-4">
        <H2>{L(lang, "Stage-wise cost", "स्टेज के हिसाब से खर्च")}</H2>
        <Table
          head={[
            L(lang, "Stage", "स्टेज"),
            L(lang, "Share", "हिस्सा"),
            L(lang, "Amount", "रक़म"),
          ]}
          rows={s.phases.map((ph) => [
            name(ph.key, lang),
            `${ph.pct}%`,
            inr(ph.amount),
          ])}
        />
      </section>

      <section className="flex flex-col gap-4">
        <H2>{L(lang, `Cost of a ${n} sq ft house in big cities`, `बड़े शहरों में ${n} sq ft घर का खर्च`)}</H2>
        <p className="max-w-3xl text-[15px] leading-relaxed text-body">
          {L(
            lang,
            `Labour and material rates differ by city. The standard-finish cost of ${n} sq ft in some large cities is below. Open a city for its own rate table and item-wise BOQ.`,
            `शहर के हिसाब से मज़दूरी और सामग्री के रेट बदलते हैं। कुछ बड़े शहरों में ${n} sq ft का स्टैंडर्ड फ़िनिश खर्च नीचे है। शहर खोलकर उसकी रेट टेबल और आइटम-वार BOQ देखें।`,
          )}
        </p>
        <Table
          head={[L(lang, "City", "शहर"), L(lang, "Rate per sq ft", "रेट per sq ft"), L(lang, `${n} sq ft total`, `${n} sq ft कुल`)]}
          rows={sqftCityRows(n).map(({ c, rate, total }) => [
            <Link key={c.slug} href={langPath(lang, `house-construction-cost-in/${c.slug}`)} className="font-semibold text-ink underline underline-offset-2">
              {c[baseLang(lang)]}
            </Link>,
            inr(rate),
            <strong key="t">{lakh(total, lang)}</strong>,
          ])}
        />
      </section>

      <section className="flex flex-col gap-4">
        <H2>{L(lang, "What this cost includes and leaves out", "इस खर्च में क्या शामिल है और क्या नहीं")}</H2>
        <div className="grid max-w-4xl gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-line bg-white p-5">
            <h3 className="mb-2 text-[16px] font-bold text-ink">{L(lang, "Included", "शामिल")}</h3>
            <p className="text-[15px] leading-relaxed text-body">
              {L(
                lang,
                "Structure, masonry, plaster, flooring, doors and windows, electrical, plumbing, painting and waterproofing.",
                "स्ट्रक्चर, चिनाई, प्लास्टर, फ़्लोरिंग, दरवाज़े-खिड़की, इलेक्ट्रिकल, प्लंबिंग, पेंटिंग और वॉटरप्रूफ़िंग।",
              )}
            </p>
          </div>
          <div className="rounded-2xl border border-line bg-white p-5">
            <h3 className="mb-2 text-[16px] font-bold text-ink">{L(lang, "Not included", "शामिल नहीं")}</h3>
            <p className="text-[15px] leading-relaxed text-body">
              {L(
                lang,
                "Land, approvals, interiors, furniture, compound wall, borewell and water tank. Add these separately.",
                "ज़मीन, अप्रूवल, इंटीरियर, फ़र्नीचर, बाउंड्री वॉल, बोरवेल और पानी की टंकी। इन्हें अलग से जोड़ें।",
              )}
            </p>
          </div>
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <H2>
          {L(
            lang,
            "Change area, floors, finish or city",
            "एरिया, मंज़िल, फ़िनिश या शहर बदलें",
          )}
        </H2>
        <HouseCalc lang={lang} initialArea={n} initialFloors={1} />
      </section>

      {near.length > 0 && (
        <section className="flex flex-col gap-4">
          <H2>
            {L(
              lang,
              `House plans close to ${n} sq ft`,
              `${n} sq ft के आसपास के घर के नक्शे`,
            )}
          </H2>
          <LinkGrid
            links={near.map((p) => ({
              href: langPath(lang, `house-plan/${plotSlug(p)}`),
              title: `${p.w}×${p.d}`,
              sub: L(
                lang,
                `G+1 ${p.bhk}BHK · ${num(plotSummary(p, 2).builtUp)} sq ft`,
                `G+1 ${p.bhk}BHK · ${num(plotSummary(p, 2).builtUp)} sq ft`,
              ),
            }))}
          />
        </section>
      )}
      <SqftLinks lang={lang} current={n} />
    </Shell>
  );
}

export function SqftIndexPage({ lang }: { lang: Lang }) {
  return (
    <Shell
      lang={lang}
      path="house-construction-cost"
      crumbs={[{ name: L(lang, "Construction cost", "निर्माण खर्च") }]}
      h1={L(
        lang,
        "House Construction Cost by Area (2026)",
        "एरिया के हिसाब से घर बनाने का खर्च (2026)",
      )}
      intro={
        <p>
          {L(
            lang,
            `Construction cost of an RCC house in India in 2026: about ${inr(QUALITY_RATES.basic)} per sq ft (basic), ${inr(QUALITY_RATES.standard)} (standard) and ${inr(QUALITY_RATES.premium)} (premium) of built-up area in a tier-2 city. Pick your area for the full cost, material and stage-wise breakdown.`,
            `2026 में भारत में RCC घर बनाने का खर्च टियर-2 शहर में बिल्ट-अप पर लगभग ${inr(QUALITY_RATES.basic)} per sq ft (बेसिक), ${inr(QUALITY_RATES.standard)} (स्टैंडर्ड) और ${inr(QUALITY_RATES.premium)} (प्रीमियम)। पूरा खर्च, सामग्री और स्टेज-वार हिसाब के लिए अपना एरिया चुनें।`,
          )}
        </p>
      }
    >
      <SqftLinks lang={lang} />
      <Cta href={langPath(lang, "house-construction-cost-in")}>
        {L(
          lang,
          "Construction cost in your city →",
          "अपने शहर में निर्माण खर्च →",
        )}
      </Cta>
      <section className="flex flex-col gap-4">
        <H2>
          {L(lang, "House plans by plot size", "प्लॉट साइज़ के हिसाब से नक्शे")}
        </H2>
        <LinkGrid
          links={PLOTS.map((p) => ({
            href: langPath(lang, `house-plan/${plotSlug(p)}`),
            title: `${p.w}×${p.d}`,
            sub: `${plotArea(p)} sq ft · ${p.bhk}BHK`,
          }))}
        />
      </section>
    </Shell>
  );
}

/* ---------------------------------------------------------------- guide */

export const guideTitle = (lang: Lang) =>
  L(
    lang,
    "How to Build a House in India: Complete Guide (2026)",
    "घर कैसे बनाएं: पूरी गाइड (2026)",
  );
export const guideDescription = (lang: Lang) =>
  L(
    lang,
    "Everything a house owner and a new site engineer must know: land papers, approvals, planning, budget and BOQ, contractor, stage-wise quality checks, thumb rules, and answers to the most asked questions.",
    "घर मालिक और नए साइट इंजीनियर को जो पता होना चाहिए: ज़मीन के कागज़, मंज़ूरी, प्लानिंग, बजट और BOQ, ठेकेदार, हर स्टेज की जांच, थंब रूल, और सबसे ज़्यादा पूछे जाने वाले सवालों के जवाब।",
  );

const guideName = (lang: Lang) =>
  L(lang, "House building guide", "घर बनाने की गाइड");

function CardList({
  items,
}: {
  items: { href: string; title: string; sub: string; tag?: string }[];
}) {
  return (
    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {items.map((it) => (
        <li key={it.href}>
          <Link
            href={it.href}
            className="flex h-full flex-col gap-1.5 rounded-lg border border-line bg-white p-5 transition hover:-translate-y-0.5 hover:border-amber"
          >
            {it.tag && (
              <span className="text-[12px] font-bold uppercase tracking-wide text-amber-dark">
                {it.tag}
              </span>
            )}
            <span className="text-[17px] font-bold leading-snug [text-wrap:balance]">
              {it.title} →
            </span>
            <span className="text-[14px] leading-relaxed text-body">
              {it.sub}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Stage number on the 14-stage roadmap for the five early topics; the other guide pages are reference pages. */
const JOURNEY_TOTAL = EARLIER.length + STAGES.length;
const topicStage = (slug: string) => EARLIER.find((e) => e.slug === slug)?.n;

export function GuidePage({ lang }: { lang: Lang }) {
  return (
    <Shell
      byline
      lang={lang}
      path={GUIDE_BASE}
      crumbs={[{ name: guideName(lang) }]}
      h1={guideTitle(lang)}
      intro={
        <p>
          {L(
            lang,
            "What a house owner — and a new site engineer — should know before the first brick. Each topic has its own page with a checklist, the common mistakes and the tool that works it out for your house.",
            "पहली ईंट से पहले घर मालिक — और नए साइट इंजीनियर — को क्या पता होना चाहिए। हर विषय का अलग पेज है: चेकलिस्ट, आम ग़लतियां, और वह टूल जो आपके घर का हिसाब निकालता है।",
          )}
        </p>
      }
    >
      <Link
        href={langPath(lang, `${GUIDE_BASE}/checklist`)}
        className="flex max-w-3xl flex-col gap-2 rounded-lg border-2 border-amber bg-amber-tint p-5 transition hover:-translate-y-0.5 sm:p-6"
      >
        <span className="self-start rounded-[4px] bg-amber px-2.5 py-1 text-[11px] font-extrabold tracking-wide text-white">
          {L(
            lang,
            `${CHECKLIST_COUNT} POINTS · WITH VIDEOS`,
            `${CHECKLIST_COUNT} पॉइंट · वीडियो के साथ`,
          )}
        </span>
        <span className="font-display text-[22px] font-extrabold leading-tight">
          {L(
            lang,
            "The complete checklist, plot to handover →",
            "पूरी चेकलिस्ट, प्लॉट से हैंडओवर तक →",
          )}
        </span>
        <span className="text-[15px] text-body">
          {L(
            lang,
            "Tick each check as the work goes on; every point has YouTube videos showing how it is done.",
            "काम के साथ हर जांच पर टिक करें; हर पॉइंट के साथ YouTube वीडियो हैं जिनमें काम होते दिखता है।",
          )}
        </span>
      </Link>
      <JourneyRoadmap lang={lang} />
      <section className="flex flex-col gap-4">
        <H2>{L(lang, "Step by step", "क़दम-दर-क़दम")}</H2>
        <CardList
          items={TOPICS.map((tp) => ({
            href: langPath(lang, `${GUIDE_BASE}/${tp.slug}`),
            tag: topicStage(tp.slug)
              ? L(lang, `Stage ${topicStage(tp.slug)}`, `चरण ${topicStage(tp.slug)}`)
              : L(lang, "Reference", "संदर्भ"),
            title: tp.title[lang],
            sub: tp.section.intro[lang],
          }))}
        />
      </section>
      <section className="flex flex-col gap-4">
        <H2>
          {L(lang, "Most asked questions", "सबसे ज़्यादा पूछे जाने वाले सवाल")}
        </H2>
        <CardList
          items={QUESTIONS.map((q) => ({
            href: langPath(lang, `${GUIDE_BASE}/${q.slug}`),
            title: q.faq.q[lang],
            sub: q.faq.a[lang],
          }))}
        />
      </section>
      <section className="flex flex-col gap-4">
        <H2>{L(lang, "Plans and costs", "नक्शे और खर्च")}</H2>
        <CardList
          items={[
            {
              href: langPath(lang, "house-plan"),
              title: L(
                lang,
                "House plans by plot size",
                "प्लॉट साइज़ के हिसाब से नक्शे",
              ),
              sub: L(
                lang,
                "20×40, 25×50, 30×40, 30×50, 30×60 and more — drawn to scale with cost.",
                "20×40, 25×50, 30×40, 30×50, 30×60 और भी — स्केल पर बने, खर्च के साथ।",
              ),
            },
            {
              href: langPath(lang, "house-construction-cost"),
              title: L(
                lang,
                "Construction cost by sq ft",
                "sq ft के हिसाब से खर्च",
              ),
              sub: L(
                lang,
                "500 to 3000 sq ft — total cost, material and stage-wise cost.",
                "500 से 3000 sq ft — कुल खर्च, सामग्री और स्टेज-वार खर्च।",
              ),
            },
          ]}
        />
      </section>
    </Shell>
  );
}

export const guideItemTitle = (slug: string, lang: Lang) =>
  (getTopic(slug) ?? getQuestion(slug))!.title[lang];
export const guideItemDescription = (slug: string, lang: Lang) =>
  (getTopic(slug) ?? getQuestion(slug))!.description[lang];

function Paras({
  items,
  lang,
}: {
  items: { en: string; hi: string }[];
  lang: Lang;
}) {
  return (
    <div className="flex max-w-3xl flex-col gap-3 text-[16px] leading-relaxed text-body">
      {items.map((b) => (
        <p key={b.en}>{b[lang]}</p>
      ))}
    </div>
  );
}

function GuideNext({ lang, slug }: { lang: Lang; slug: string }) {
  const all = [
    ...TOPICS.map((x) => ({ slug: x.slug, title: x.title[lang] })),
    ...QUESTIONS.map((x) => ({ slug: x.slug, title: x.faq.q[lang] })),
  ];
  const i = all.findIndex((x) => x.slug === slug);
  const next = all[(i + 1) % all.length];
  const prev = all[(i - 1 + all.length) % all.length];
  return (
    <nav
      aria-label={L(lang, "More from the guide", "गाइड में और")}
      className="grid max-w-3xl gap-3 sm:grid-cols-2"
    >
      {[
        [prev, L(lang, "← Previous", "← पिछला")],
        [next, L(lang, "Next →", "अगला →")],
      ].map(([x, lbl]) => {
        const it = x as { slug: string; title: string };
        return (
          <Link
            key={lbl as string}
            href={langPath(lang, `${GUIDE_BASE}/${it.slug}`)}
            className="flex flex-col gap-1 rounded-lg border border-line bg-white px-4 py-3 hover:border-amber"
          >
            <span className="text-[12px] font-semibold uppercase tracking-wide text-muted">
              {lbl as string}
            </span>
            <span className="text-[15px] font-semibold">{it.title}</span>
          </Link>
        );
      })}
      <Link
        href={langPath(lang, GUIDE_BASE)}
        className="text-[14px] font-semibold text-steel hover:text-ink sm:col-span-2"
      >
        {L(lang, "All guide topics →", "गाइड के सभी विषय →")}
      </Link>
    </nav>
  );
}


const QSIZES = [500, 800, 1000, 1200, 1500];
const nIN = (v: number) => Math.round(v).toLocaleString("en-IN");

/** Tables for the question pages, built from the same engine as the calculators. */
function QuestionTables({ lang, slug }: { lang: Lang; slug: string }) {
  const wrap = (title: string, note: string | null, table: ReactNode) => (
    <section className="flex max-w-3xl flex-col gap-3">
      <H2>{title}</H2>
      {table}
      {note && <p className="text-[13px] leading-relaxed text-muted">{note}</p>}
    </section>
  );
  if (slug === "construction-cost-per-sq-ft") {
    const q = ["basic", "standard", "premium"] as const;
    const qn = (k: string) =>
      ({ basic: L(lang, "Basic", "बेसिक"), standard: L(lang, "Standard", "स्टैंडर्ड"), premium: L(lang, "Premium", "प्रीमियम") })[k]!;
    return (
      <>
        {wrap(
          L(lang, "Rate per sq ft by finish and city", "फ़िनिश और शहर के हिसाब से रेट प्रति sq ft"),
          L(lang, "Material and labour together, on built-up area, 2026. Planning rates; your plan and finish decide the final figure.", "मटीरियल और लेबर मिलाकर, बिल्ट-अप एरिया पर, 2026। ये प्लानिंग रेट हैं; अंतिम रकम आपका नक्शा और फ़िनिश तय करेंगे।"),
          <Table
            caption={L(lang, "Rate per sq ft by finish and city", "फ़िनिश और शहर के हिसाब से रेट")}
            head={[L(lang, "Finish", "फ़िनिश"), L(lang, "Small town", "छोटा शहर"), L(lang, "Tier-2 city", "टियर-2 शहर"), L(lang, "Metro", "मेट्रो")]}
            rows={q.map((k) => [
              qn(k),
              `₹${nIN(QUALITY_RATES[k] * LOCATION_FACTORS.town)}`,
              `₹${nIN(QUALITY_RATES[k])}`,
              `₹${nIN(QUALITY_RATES[k] * LOCATION_FACTORS.metro)}`,
            ])}
          />,
        )}
        {wrap(
          L(lang, "Cost by built-up area (tier-2 city)", "बिल्ट-अप एरिया के हिसाब से खर्च (टियर-2 शहर)"),
          null,
          <Table
            caption={L(lang, "Cost by built-up area", "बिल्ट-अप एरिया के हिसाब से खर्च")}
            head={[L(lang, "Built-up area", "बिल्ट-अप एरिया"), qn("basic"), qn("standard"), qn("premium")]}
            rows={[800, 1000, 1200, 1500, 2000].map((n) => [
              `${n} sq ft`,
              ...q.map((k) => lakh(n * QUALITY_RATES[k], lang)),
            ])}
          />,
        )}
      </>
    );
  }
  if (slug === "cement-steel-for-1000-sq-ft") {
    const T = THUMB_RULES;
    return wrap(
      L(lang, "Material needed by built-up area (thumb rule)", "बिल्ट-अप एरिया के हिसाब से मटीरियल (थंब रूल)"),
      L(lang, "Per sq ft of built-up area for an RCC framed house: cement 0.4 bag, steel 4 kg, sand 1.8 cft, aggregate 1.35 cft, bricks 8. Count all floors.", "RCC फ्रेम घर के लिए प्रति sq ft बिल्ट-अप: सीमेंट 0.4 बोरी, सरिया 4 किलो, रेत 1.8 cft, गिट्टी 1.35 cft, ईंट 8। सभी मंज़िलें गिनें।"),
      <Table
        caption={L(lang, "Material needed by built-up area", "बिल्ट-अप एरिया के हिसाब से मटीरियल")}
        head={[L(lang, "Built-up area", "बिल्ट-अप एरिया"), L(lang, "Cement (bags)", "सीमेंट (बोरी)"), L(lang, "Steel (kg)", "सरिया (किलो)"), L(lang, "Sand (cft)", "रेत (cft)"), L(lang, "Aggregate (cft)", "गिट्टी (cft)"), L(lang, "Bricks", "ईंट")]}
        rows={QSIZES.map((n) => [
          `${n} sq ft`,
          nIN(n * T.cement.perSqft),
          nIN(n * T.steel.perSqft),
          nIN(n * T.sand.perSqft),
          nIN(n * T.aggregate.perSqft),
          nIN(n * T.bricks.perSqft),
        ])}
      />,
    );
  }
  if (slug === "labour-rate-per-sq-ft") {
    const q = ["basic", "standard", "premium"] as const;
    const qn = (k: string) =>
      ({ basic: L(lang, "Basic", "बेसिक"), standard: L(lang, "Standard", "स्टैंडर्ड"), premium: L(lang, "Premium", "प्रीमियम") })[k]!;
    return wrap(
      L(lang, "Labour-only contract: rate and total", "सिर्फ़ लेबर ठेका: रेट और कुल रकम"),
      L(lang, "Indicative, tier-2 city, built-up area. Metros are about 15% higher, small towns about 8% lower. Tiling, electrical, plumbing and painting are often separate contracts.", "अनुमानित, टियर-2 शहर, बिल्ट-अप एरिया पर। मेट्रो में लगभग 15% ज़्यादा, छोटे शहरों में लगभग 8% कम। टाइलिंग, बिजली, प्लंबिंग और पेंटिंग अक्सर अलग ठेके होते हैं।"),
      <Table
        caption={L(lang, "Labour-only contract rate and total", "सिर्फ़ लेबर ठेका रेट और कुल रकम")}
        head={[L(lang, "Finish", "फ़िनिश"), L(lang, "Rate per sq ft", "रेट प्रति sq ft"), "1000 sq ft", "1200 sq ft", "1500 sq ft"]}
        rows={q.map((k) => [
          qn(k),
          `₹${LABOUR_RATES[k]}`,
          ...[1000, 1200, 1500].map((n) => lakh(n * LABOUR_RATES[k], lang)),
        ])}
      />,
    );
  }
  if (slug === "house-construction-time") {
    // weeks from the stage times in the answer above; the frame is counted once per floor
    const rows: { label: string; a: number; b: number; floors?: boolean }[] = [
      { label: L(lang, "Layout, excavation and footings", "लेआउट, खुदाई और फ़ूटिंग"), a: 3, b: 4 },
      { label: L(lang, "Plinth", "प्लिंथ"), a: 2, b: 3 },
      { label: L(lang, "Columns, beams and slab (each floor)", "कॉलम, बीम और स्लैब (हर मंज़िल)"), a: 4, b: 4, floors: true },
      { label: L(lang, "Brickwork", "ईंट की चिनाई"), a: 4, b: 6 },
      { label: L(lang, "Electrical, plumbing and plaster", "बिजली, प्लंबिंग और प्लास्टर"), a: 6, b: 8 },
      { label: L(lang, "Flooring, doors, windows and painting", "फ़र्श, दरवाज़े-खिड़की और पेंटिंग"), a: 6, b: 8 },
    ];
    const total = (f: number) => {
      const lo = rows.reduce((t, r) => t + r.a * (r.floors ? f : 1), 0);
      const hi = rows.reduce((t, r) => t + r.b * (r.floors ? f : 1), 0);
      return `${lo}–${hi}`;
    };
    return wrap(
      L(lang, "Stage-wise time for a G+1 house", "G+1 घर का स्टेज-वार समय"),
      L(lang, "Weeks, before monsoon, money and labour delays, and before curing days.", "हफ़्तों में, बरसात, पैसे और लेबर की देरी से पहले, और क्योरिंग के दिनों से पहले।"),
      <Table
        caption={L(lang, "Stage-wise time for a G+1 house", "G+1 घर का स्टेज-वार समय")}
        head={[L(lang, "Stage", "स्टेज"), L(lang, "Weeks", "हफ़्ते")]}
        rows={[
          ...rows.map((r) => [r.label, r.a === r.b ? `${r.a}` : `${r.a}–${r.b}`]),
          [L(lang, "Total, ground floor only (G)", "कुल, सिर्फ़ ग्राउंड फ़्लोर (G)"), total(1)],
          [L(lang, "Total, ground + first floor (G+1)", "कुल, ग्राउंड + पहली मंज़िल (G+1)"), total(2)],
        ]}
      />,
    );
  }
  if (slug === "slab-shuttering-removal-time") {
    return wrap(
      L(lang, "Minimum time before removing formwork (IS 456)", "शटरिंग हटाने से पहले का न्यूनतम समय (IS 456)"),
      L(lang, "For ordinary Portland cement in normal weather. Cold weather, PPC or slag cement need longer; ask your engineer.", "साधारण पोर्टलैंड सीमेंट और सामान्य मौसम के लिए। सर्दी, PPC या स्लैग सीमेंट में ज़्यादा समय चाहिए; अपने इंजीनियर से पूछें।"),
      <Table
        left
        caption={L(lang, "Minimum time before removing formwork", "शटरिंग हटाने से पहले का न्यूनतम समय")}
        head={[L(lang, "Part", "हिस्सा"), L(lang, "Minimum time", "न्यूनतम समय")]}
        rows={[
          [L(lang, "Sides of columns, walls and beams", "कॉलम, दीवार और बीम की साइड"), L(lang, "16–24 hours", "16–24 घंटे")],
          [L(lang, "Slab bottom sheets (props fixed back)", "स्लैब की तली की शीट (प्रॉप वापस लगाकर)"), L(lang, "3 days", "3 दिन")],
          [L(lang, "Beam bottom sheets (props fixed back)", "बीम की तली की शीट (प्रॉप वापस लगाकर)"), L(lang, "7 days", "7 दिन")],
          [L(lang, "Slab props, span up to 4.5 m", "स्लैब के प्रॉप, स्पैन 4.5 मी तक"), L(lang, "7 days", "7 दिन")],
          [L(lang, "Slab props, span over 4.5 m", "स्लैब के प्रॉप, स्पैन 4.5 मी से ज़्यादा"), L(lang, "14 days", "14 दिन")],
          [L(lang, "Beam props, span up to 6 m", "बीम के प्रॉप, स्पैन 6 मी तक"), L(lang, "14 days", "14 दिन")],
          [L(lang, "Beam props, span over 6 m", "बीम के प्रॉप, स्पैन 6 मी से ज़्यादा"), L(lang, "21 days", "21 दिन")],
        ]}
      />,
    );
  }
  if (slug === "red-bricks-vs-aac-blocks") {
    return wrap(
      L(lang, "Red brick and AAC side by side", "लाल ईंट और AAC आमने-सामने"),
      null,
      <Table
        left
        caption={L(lang, "Red brick and AAC compared", "लाल ईंट और AAC की तुलना")}
        head={[L(lang, "Point", "बात"), L(lang, "Red brick", "लाल ईंट"), L(lang, "AAC block", "AAC ब्लॉक")]}
        rows={[
          [L(lang, "Weight of the wall", "दीवार का वज़न"), L(lang, "Heavy", "भारी"), L(lang, "About a third of brickwork", "चिनाई का लगभग एक तिहाई")],
          [L(lang, "Load on footings and frame", "नींव और फ्रेम पर लोड"), L(lang, "More", "ज़्यादा"), L(lang, "Less, so a little less steel and concrete", "कम, इसलिए थोड़ा कम सरिया और कंक्रीट")],
          [L(lang, "Speed of work", "काम की रफ़्तार"), L(lang, "Slower", "धीमी"), L(lang, "Faster, big blocks", "तेज़, बड़े ब्लॉक")],
          [L(lang, "Mortar and plaster", "मसाला और प्लास्टर"), L(lang, "More", "ज़्यादा"), L(lang, "Less; needs block-jointing mortar", "कम; ब्लॉक-जॉइंटिंग मसाला चाहिए")],
          [L(lang, "Wall fixings", "दीवार में फिटिंग"), L(lang, "Hold nails and fixings well", "कील और फिटिंग अच्छे से पकड़ती है"), L(lang, "Heavy fixings need the right fasteners", "भारी फिटिंग के लिए सही फास्टनर चाहिए")],
          [L(lang, "Rain and storage", "बरसात और स्टोरेज"), L(lang, "Forgiving", "ज़्यादा सहनशील"), L(lang, "Keep dry; outside plaster and paint must be good", "सूखा रखें; बाहर प्लास्टर और पेंट अच्छा हो")],
        ]}
      />,
    );
  }
  return null;
}

export function GuideItemPage({ lang, slug }: { lang: Lang; slug: string }) {
  const path = `${GUIDE_BASE}/${slug}`;
  const crumbs = (title: string) => [
    { name: guideName(lang), path: GUIDE_BASE },
    { name: title },
  ];
  const tp = getTopic(slug);
  if (tp) {
    const n = topicStage(tp.slug);
    return (
      <Shell
      byline
        lang={lang}
        path={path}
        crumbs={crumbs(tp.section.title[lang].replace(/^\d+\.\s*/, ""))}
        h1={tp.title[lang]}
        intro={
          <p>
            <span className="font-semibold text-amber-dark">
              {n
                ? L(
                    lang,
                    `Stage ${n} of ${JOURNEY_TOTAL}`,
                    `चरण ${n} / ${JOURNEY_TOTAL}`,
                  )
                : L(lang, "Reference", "संदर्भ")}
              {" · "}
            </span>
            {tp.section.intro[lang]}
          </p>
        }
      >
        <StageLayout lang={lang} slug={tp.slug}>
        <Paras items={tp.body} lang={lang} />
        <section className="flex max-w-3xl flex-col gap-3">
          <H2>{L(lang, "Checklist", "चेकलिस्ट")}</H2>
          <ul className="flex flex-col gap-2">
            {tp.section.items.map((it) => (
              <li
                key={it.t.en}
                className="flex gap-3 rounded-lg border border-line bg-white px-4 py-3"
              >
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border-2 border-amber text-[11px] font-black text-amber-dark"
                >
                  ✓
                </span>
                <span className="flex min-w-0 flex-col gap-1">
                  <span className="text-[15px] leading-relaxed">
                    {it.t[lang]}
                  </span>
                  <span className="flex flex-wrap gap-x-4 gap-y-1 text-[13px] font-semibold">
                    {it.yt && (
                      <a
                        href={ytUrl(it)}
                        target="_blank"
                        rel="noopener"
                        className="text-[#b3261e] hover:underline"
                      >
                        ▶{" "}
                        {L(
                          lang,
                          "Watch videos on YouTube",
                          "YouTube पर वीडियो देखें",
                        )}
                      </a>
                    )}
                    {it.link && (
                      <Link
                        href={langPath(lang, it.link)}
                        className="text-steel hover:text-ink"
                      >
                        {L(lang, "Work it out →", "हिसाब निकालें →")}
                      </Link>
                    )}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </section>
        <section className="flex max-w-3xl flex-col gap-3">
          <H2>{L(lang, "Common mistakes", "आम ग़लतियां")}</H2>
          <ul className="flex flex-col gap-2">
            {tp.mistakes.map((m) => (
              <li
                key={m.en}
                className="flex gap-3 rounded-lg bg-warn-tint px-4 py-3 text-[15px] leading-relaxed text-[#4a3b12]"
              >
                <span aria-hidden="true" className="font-black">
                  ✕
                </span>
                <span>{m[lang]}</span>
              </li>
            ))}
          </ul>
        </section>
        <GuideNext lang={lang} slug={slug} />
        </StageLayout>
      </Shell>
    );
  }
  const q = getQuestion(slug)!;
  return (
    <Shell
      byline
      lang={lang}
      path={path}
      crumbs={crumbs(q.title[lang])}
      h1={q.title[lang]}
      faqs={[
        { q: q.faq.q[lang], a: q.faq.a[lang] },
        ...(questionExtra(slug)?.faqs ?? []).map((f) => ({ q: f.q[lang], a: f.a[lang] })),
      ]}
      faqsHidden
      intro={null}
    >
      <div className="max-w-3xl rounded-lg border-2 border-amber bg-white p-5">
        <p className="text-[12px] font-bold uppercase tracking-wide text-amber-dark">
          {L(lang, "Short answer", "छोटा जवाब")}
        </p>
        <p className="mt-1 text-[17px] font-medium leading-relaxed">
          {q.faq.a[lang]}
        </p>
      </div>
      <Paras items={q.body} lang={lang} />
      <QuestionTables lang={lang} slug={slug} />
      {(questionExtra(slug)?.sections ?? []).map((sec) => (
        <section key={sec.h.en} className="flex max-w-3xl flex-col gap-3">
          <H2>{sec.h[lang]}</H2>
          <Paras items={sec.body} lang={lang} />
        </section>
      ))}
      {q.tool && (
        <Cta href={langPath(lang, q.tool.path)}>{q.tool.label[lang]}</Cta>
      )}
      {questionExtra(slug)?.faqs.length ? (
        <Faqs
          lang={lang}
          faqs={questionExtra(slug)!.faqs.map((f) => ({ q: f.q[lang], a: f.a[lang] }))}
        />
      ) : null}
      <GuideNext lang={lang} slug={slug} />
    </Shell>
  );
}

/* ---------------------------------------------------------------- checklist */

export const checklistTitle = (lang: Lang) =>
  L(
    lang,
    `House Construction Checklist: ${CHECKLIST_COUNT} Points from Plot to Handover`,
    `घर बनाने की चेकलिस्ट: प्लॉट से हैंडओवर तक ${CHECKLIST_COUNT} पॉइंट`,
  );
export const checklistDescription = (lang: Lang) =>
  L(
    lang,
    `The ${CHECKLIST_COUNT} checks a house owner must do — plot papers, design, budget, contractor, foundation, columns, slab, concrete, handover — each with YouTube videos showing how it is done.`,
    `घर मालिक को करनी चाहिए ये ${CHECKLIST_COUNT} जांच — प्लॉट के कागज़, डिज़ाइन, बजट, ठेकेदार, नींव, कॉलम, स्लैब, कंक्रीट, हैंडओवर — हर पॉइंट के साथ YouTube वीडियो।`,
  );

export function ChecklistPage({ lang }: { lang: Lang }) {
  const faqs = CHECKLIST.slice(0, 5).map((s) => ({
    q: L(
      lang,
      `What to check at "${s.title.en.split("·")[1].trim()}"?`,
      `"${s.title.hi.split("·")[1].trim()}" में क्या जांचें?`,
    ),
    a: s.points.map((pt) => pt.t[lang]).join("; "),
  }));
  return (
    <Shell
      lang={lang}
      path="house-construction-guide/checklist"
      crumbs={[
        {
          name: L(lang, "House building guide", "घर बनाने की गाइड"),
          path: "house-construction-guide",
        },
        { name: L(lang, "Checklist", "चेकलिस्ट") },
      ]}
      h1={checklistTitle(lang)}
      faqs={faqs}
      faqsHidden
      intro={
        <p>
          {L(
            lang,
            `The main ${CHECKLIST_COUNT} things to check, in the order they come up. Tick them as you go (ticks stay in this browser), and open the YouTube videos with each point to see how the work should be done — useful even when the engineer is not on site.`,
            `जांचने वाली ${CHECKLIST_COUNT} मुख्य बातें, उसी क्रम में जिसमें काम आता है। जैसे-जैसे पूरा हो, टिक करते जाएं (टिक इसी ब्राउज़र में सेव रहते हैं), और हर पॉइंट के साथ YouTube वीडियो खोलकर देखें कि काम कैसे होना चाहिए — इंजीनियर साइट पर न हो तब भी काम आएगा।`,
          )}
        </p>
      }
    >
      <Checklist lang={lang} />
      <p className="max-w-3xl rounded-lg bg-[#f3efe7] px-4 py-3 text-[13px] leading-relaxed text-body">
        {L(
          lang,
          "The video links open YouTube results for each topic; the videos are made by others, so check that what you watch matches your drawings. Structural work must follow your engineer's drawing.",
          "वीडियो लिंक हर विषय के YouTube नतीजे खोलते हैं; वीडियो दूसरों के बनाए हैं, इसलिए देखें कि जो दिख रहा है वो आपकी ड्रॉइंग से मेल खाता है। स्ट्रक्चर का काम इंजीनियर की ड्रॉइंग के अनुसार ही करें।",
        )}
      </p>
    </Shell>
  );
}
