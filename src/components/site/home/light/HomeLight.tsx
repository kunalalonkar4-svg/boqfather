import Link from "next/link";
import type { ReactNode } from "react";
import { CALCULATORS } from "@/content/calculators";
import { CHECKLIST, CHECKLIST_COUNT, ytUrl } from "@/content/checklist";
import { CITIES } from "@/content/cities";
import { getNaksha, NAKSHE, nakshaImage, nakshaInfo, nakshaPlan } from "@/content/naksha";
import { EARLIER, STAGES } from "@/content/journey";
import { STAGE_IMG } from "@/content/stageImages";
import { t } from "@/i18n/ui";
import { Lang, langPath, SITE_NAME, SITE_URL } from "@/lib/site";
import { FontCss } from "../../FontCss";
import { SiteFooter, SiteHeader } from "../../Chrome";

const L = (lang: Lang, en: string, hi: string) => (lang === "hi" ? hi : en);
const wrap = "mx-auto w-full max-w-[1120px] px-5 sm:px-8";
const serif = "font-[Merriweather,'Noto_Serif_Devanagari',Georgia,serif]";
const teal = "text-[#0b5f6e]";
const btnYellow =
  "inline-flex h-12 items-center justify-center rounded-[6px] bg-[#fdbd2f] bg-[linear-gradient(#0b5f6e,#0b5f6e)] bg-no-repeat bg-[length:0%_100%] transition-[background-size,color] duration-300 hover:bg-[length:100%_100%] hover:text-white px-7 text-[15px] font-semibold text-[#1a1a1a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b5f6e]";
const btnLine =
  "inline-flex h-12 items-center justify-center rounded-[6px] border border-[#0b5f6e] bg-white bg-[linear-gradient(#0b5f6e,#0b5f6e)] bg-no-repeat bg-[length:0%_100%] transition-[background-size,color] duration-300 hover:bg-[length:100%_100%] hover:text-white px-7 text-[15px] font-semibold text-[#0b5f6e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b5f6e]";

/** Site checks whose video helps an owner most; each opens YouTube videos of the same work. */
const RAIL: [number, string][] = [[2, "plot-papers"], [6, "site-prep"], [7, "foundation"], [8, "slab"], [9, "brickwork"], [12, "plaster"]];
const railItems = (lang: Lang) =>
  RAIL.map(([n, img]) => {
    const e = EARLIER.find((x) => x.n === n);
    const st = STAGES.find((x) => x.n === n);
    const it = (e ?? st)!;
    return {
      n,
      img,
      slug: it.slug,
      title: it.short[lang],
      line: e ? e.line[lang] : st!.time[lang],
    };
  });
const VIDEO_CHECKS = ["p15", "p44", "p49", "p58", "p64", "p76"];
const videoChecks = () =>
  VIDEO_CHECKS.flatMap((id) =>
    CHECKLIST.flatMap((st) => st.points.filter((pt) => pt.id === id).map((pt) => ({ pt, stage: st.title }))),
  );

function Step({ n, title, text }: { n: string; title: string; text: string }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p className={`text-[14px] font-semibold ${teal}`}>— {n} —</p>
      <h2 className={`${serif} mt-3 text-[28px] font-normal leading-tight [text-wrap:balance] sm:text-[36px]`}>{title}</h2>
      <p className="mt-3 text-[16px] leading-relaxed text-body">{text}</p>
    </div>
  );
}

function Card({ img, title, text, href, cta, children }: { img?: ReactNode; title: string; text: string; href?: string; cta?: string; children?: ReactNode }) {
  return (
    <li className="flex flex-col overflow-hidden rounded-[8px] border border-[#e5e7eb] bg-white">
      {img && <div className="fx-zoom overflow-hidden border-b border-[#eef0f2] bg-[#f6f7f8]">{img}</div>}
      <div className="flex flex-1 flex-col gap-2 p-5">
        <h3 className={`${serif} text-[19px] font-normal leading-snug`}>{title}</h3>
        <p className="text-[16px] leading-relaxed text-body">{text}</p>
        {children}
        {href && cta && (
          <Link href={href} className={`fx-arrow mt-auto pt-2 text-[14px] font-bold tracking-wide ${teal}`}>
            {cta}
          </Link>
        )}
      </div>
    </li>
  );
}

const Tick = ({ children }: { children: ReactNode }) => (
  <li className="flex gap-2 text-[14.5px] text-body">
    <span aria-hidden="true" className={`${teal} font-bold`}>✓</span>
    {children}
  </li>
);

/** Home page in the RoomSketcher layout: split hero, three numbered steps, free-plan block, reasons, FAQ, closing band. */
export function HomeLight({ lang }: { lang: Lang }) {
  const d = t(lang);
  const hi = lang === "hi" ? "-hi" : "";
  const n = getNaksha("30x40-east-facing") ?? NAKSHE[0];
  const info = nakshaInfo(n);
  const { res } = nakshaPlan(n);
  const heads = [...res.sections].sort((a, b) => b.subtotal - a.subtotal).slice(0, 4);
  const headMax = heads[0]?.subtotal ?? 1;
  const lk = (x: number) => `₹${(x / 1e5).toLocaleString("en-IN", { maximumFractionDigits: 1 })} ${L(lang, "lakh", "लाख")}`;
  const start = langPath(lang, "house-boq-estimate");
  const crop = (name: string, alt: string, w: number, h: number) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={`/home/crops/${name}${hi}.webp`} alt={alt} width={w} height={h} loading="lazy" className="aspect-[16/10] w-full object-cover object-left-top" />
  );

  const faqs: [string, string][] = [
    [L(lang, "Is Guniyo free?", "क्या Guniyo फ़्री है?"), L(lang, "Yes. Every calculator, the item-wise BOQ, all house plans and the downloads are free. Pro adds clean reports with your name, reading plan photos and bills, and saved projects.", "हां। सारे कैलकुलेटर, आइटम-वार BOQ, सारे नक्शे और डाउनलोड फ़्री हैं। प्रो में आपके नाम के साथ बिना निशान रिपोर्ट, नक्शे और बिल की फ़ोटो पढ़ना, और सेव प्रोजेक्ट मिलते हैं।")],
    [L(lang, "How accurate is the estimate?", "एस्टिमेट कितना सही होता है?"), L(lang, "Each item is measured from the plan and priced at 2026 market rates for your city type. Your brand choices, soil and the structural design can change it. It is a planning estimate, so have your engineer confirm sizes and steel.", "हर आइटम नक्शे से नापा जाता है और आपके शहर के 2026 के बाज़ार रेट से जोड़ा जाता है। ब्रांड, मिट्टी और स्ट्रक्चर डिज़ाइन से फ़र्क़ आ सकता है। यह प्लानिंग एस्टिमेट है, इसलिए साइज़ और सरिया अपने इंजीनियर से पक्का करवाएं।")],
    [L(lang, "Can I change the rates?", "क्या मैं रेट बदल सकता हूं?"), L(lang, "Yes. Start from mid-city market rates and type your own contractor's rate for any item. Every total updates.", "हां। मध्यम शहर के बाज़ार रेट से शुरू करें और किसी भी आइटम में अपने ठेकेदार का रेट डालें। हर टोटल बदल जाता है।")],
    [L(lang, "Can I use my own plan?", "क्या मैं अपना नक्शा इस्तेमाल कर सकता हूं?"), L(lang, "Yes. Upload an AutoCAD DXF (free), or a photo or PDF of the plan (Pro), or type the rooms yourself.", "हां। AutoCAD DXF अपलोड करें (फ़्री), या नक्शे की फ़ोटो / PDF (प्रो), या कमरे ख़ुद भरें।")],
    [L(lang, "Are the house plans as per Vastu?", "क्या नक्शे वास्तु के अनुसार हैं?"), L(lang, "Each plan is set the way that suits Vastu best for its road side, with a room-by-room Vastu chart. Get the final drawing made by your architect.", "हर नक्शा सड़क की दिशा के हिसाब से वास्तु अनुसार रखा गया है, हर कमरे के वास्तु चार्ट के साथ। फ़ाइनल ड्रॉइंग अपने आर्किटेक्ट से बनवाएं।")],
    [L(lang, "Does it work in Hindi?", "क्या यह हिंदी में चलता है?"), L(lang, "Yes. The site, the estimate and the reports are available in English and Hindi.", "हां। साइट, एस्टिमेट और रिपोर्ट हिंदी और अंग्रेज़ी में उपलब्ध हैं।")],
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", name: SITE_NAME, url: `${SITE_URL}${langPath(lang)}`, inLanguage: lang === "hi" ? "hi-IN" : "en-IN", description: d.home_sub },
      { "@type": "Organization", name: SITE_NAME, url: SITE_URL, logo: `${SITE_URL}/icon.svg` },
      { "@type": "WebApplication", name: `${SITE_NAME} house construction cost calculator`, url: SITE_URL, applicationCategory: "BusinessApplication", operatingSystem: "Any", offers: { "@type": "Offer", price: "0", priceCurrency: "INR" } },
    ],
  };

  return (
    <>
      <FontCss
        id="gf-home"
        href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&family=Merriweather:wght@300;400;700&family=Noto+Serif+Devanagari:wght@400;600&display=swap"
      />
      <SiteHeader lang={lang} altPath={langPath(lang === "en" ? "hi" : "en")} />
      <main lang={lang} className="overflow-x-clip bg-white text-ink">
        <section className="border-b border-[#dbe8eb] bg-[#f0f7f8]">
          <div className={`${wrap} grid items-start gap-8 py-5 sm:py-7 grid-cols-1 lg:grid-cols-[minmax(0,1fr)_440px]`}>
            <div className="min-w-0">
              <p className={`text-[14px] font-semibold ${teal}`}>{L(lang, "Free construction tools · English & Hindi", "मुफ़्त निर्माण टूल · हिंदी और अंग्रेज़ी")}</p>
              <h1 className={`${serif} mt-3 text-[34px] leading-[1.18] [text-wrap:balance] sm:text-[48px]`}>
                {L(lang, "House Construction Cost Calculator & Item-wise BOQ", "घर बनाने का खर्च और मटीरियल का हिसाब")}
              </h1>
              <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-body">
                {L(lang, "Know your approximate house budget from the built-up area. For a detailed estimate, use a house plan to review quantities, rates and costs for each item.", "बिल्ट-अप एरिया से घर का अनुमानित बजट जानें। विस्तृत हिसाब के लिए नक्शे से हर काम की मात्रा, रेट और खर्च वाला BOQ बनाएं।")}
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link href={langPath(lang, "house-construction-cost-calculator")} className={btnYellow}>{L(lang, "Calculate house cost", "घर का खर्च निकालें")}</Link>
                <Link href={start} className={btnLine}>{L(lang, "Create detailed BOQ", "विस्तृत BOQ बनाएं")}</Link>
              </div>
              <p className="mt-4 text-[14px] leading-relaxed text-body">{L(lang, "No sign-up to try · Editable rates · Planning estimates", "आज़माने के लिए साइन-अप नहीं · रेट बदलें · प्लानिंग के लिए अनुमान")}</p>
              <div className="mt-8 border-t border-[#dbe8eb] pt-6">
                <h2 className={`${serif} text-[18px] font-bold leading-snug`}>{L(lang, "What you can do on Guniyo", "Guniyo पर आप क्या कर सकते हैं")}</h2>
                <ul className="mt-3 grid gap-3">
                  {([
                    ["house-construction-cost-calculator", L(lang, "Get a quick house cost", "घर का खर्च तुरंत जानें"), L(lang, "Enter the built-up area and get a budget with cement, steel, sand and labour.", "बिल्ट-अप एरिया डालें और सीमेंट, सरिया, रेत व मज़दूरी के साथ बजट पाएं।")],
                    ["house-boq-estimate", L(lang, "Build an item-wise BOQ", "आइटम-वार BOQ बनाएं"), L(lang, "Edit the rates for your city and download the quantities.", "अपने शहर के रेट बदलें और मात्रा डाउनलोड करें।")],
                    ["calculators", L(lang, `Use ${CALCULATORS.length} calculators`, `${CALCULATORS.length} कैलकुलेटर इस्तेमाल करें`), L(lang, "Concrete, steel, bricks, paint and more, with the working shown.", "कंक्रीट, सरिया, ईंट, पेंट और बहुत कुछ, पूरे हिसाब के साथ।")],
                    ["house-construction-guide", L(lang, "Follow the 14-stage guide", "14 चरणों की गाइड देखें"), L(lang, `Plot papers to handover, with ${CHECKLIST_COUNT} site checks and videos.`, `प्लॉट के कागज़ से हैंडओवर तक, ${CHECKLIST_COUNT} साइट जांच और वीडियो के साथ।`)],
                  ] as [string, string, string][]).map(([slug, title, text]) => (
                    <li key={slug} className="flex gap-3">
                      <span aria-hidden="true" className={`${teal} mt-0.5 font-bold`}>✓</span>
                      <div>
                        <Link href={langPath(lang, slug)} className={`text-[16px] font-semibold underline underline-offset-4 ${teal}`}>{title}</Link>
                        <p className="text-[14.5px] leading-relaxed text-body">{text}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="flex min-w-0 flex-col gap-4">
              <div className="rounded-xl border border-[#dbe8eb] bg-white p-4 shadow-sm">
                <div className="flex items-baseline justify-between gap-3">
                  <h2 className={`${serif} text-[18px] font-bold leading-snug`}>{L(lang, "Free house-building guide", "घर बनाने की मुफ़्त गाइड")}</h2>
                  <span className={`shrink-0 text-[13px] font-semibold ${teal}`}>{L(lang, "14 stages", "14 चरण")}</span>
                </div>
                <ul className="mt-3 flex flex-col divide-y divide-[#e6eef0]">
                  {railItems(lang).map((it) => (
                    <li key={it.slug}>
                      <Link href={langPath(lang, `house-construction-guide/${it.slug}`)} className="group flex items-center gap-3 py-2.5">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={`/home/rail/${it.img}.webp`} alt="" width={112} height={64} loading="lazy" className="aspect-video w-28 shrink-0 rounded-md object-cover" />
                        <span className="min-w-0">
                          <span className={`block text-[12px] font-semibold ${teal}`}>{L(lang, `Stage ${it.n}`, `चरण ${it.n}`)}</span>
                          <span className="block text-[15px] font-semibold leading-snug group-hover:underline">{it.title}</span>
                          <span className="block truncate text-[13px] text-body">{it.line}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link href={langPath(lang, "house-construction-guide")} className={`mt-2 inline-flex min-h-11 items-center text-[15px] font-semibold underline underline-offset-4 ${teal}`}>{L(lang, "See all 14 stages and the checklist", "सभी 14 चरण और चेकलिस्ट देखें")}</Link>
              </div>
              <Link href={langPath(lang, `naksha/${n.slug}`)} className="flex items-center gap-3 rounded-xl border border-[#dbe8eb] bg-white p-3 shadow-sm">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/elevations/gallery/e10.webp" alt={L(lang, "Modern two-storey house elevation, artist impression", "मॉडर्न दो मंज़िला घर का एलिवेशन, कलाकार की कल्पना")} width={160} height={96} className="aspect-[5/3] w-28 shrink-0 rounded-md object-cover" />
                <span className="min-w-0">
                  <span className="block text-[13px] text-body">{L(lang, "Sample 30×40 ft plan estimate (picture is an artist impression)", "30×40 ft नक्शे का सैंपल खर्च (तस्वीर कलाकार की कल्पना है)")}</span>
                  <span className={`${serif} block text-[22px] ${teal}`}>{lk(info.total)}</span>
                  <span className={`block text-[14px] font-semibold underline underline-offset-4 ${teal}`}>{L(lang, "View this plan and cost", "यह नक्शा और खर्च देखें")}</span>
                </span>
              </Link>
            </div>
          </div>
        </section>

        {/* how it works */}
        <section className="border-b border-[#dbe8eb] bg-white" aria-labelledby="how-title">
          <div className={`${wrap} py-8 sm:py-10`}>
            <h2 id="how-title" className={`${serif} text-[22px] font-bold leading-tight sm:text-[26px]`}>{L(lang, "How Guniyo works", "Guniyo कैसे काम करता है")}</h2>
            <ol className="mt-5 grid gap-4 sm:grid-cols-3">
              {[
                [L(lang, "Enter your plot or built-up area", "प्लॉट या बिल्ट-अप एरिया डालें"), L(lang, "Pick floors and finish quality. No sign-up needed.", "मंज़िलें और फ़िनिश क्वालिटी चुनें। साइन-अप की ज़रूरत नहीं।"), "house-construction-cost-calculator", L(lang, "Open the calculator", "कैलकुलेटर खोलें")],
                [L(lang, "See the cost and item-wise BOQ", "खर्च और हर काम का BOQ देखें"), L(lang, "Change any rate, then download for your contractor.", "कोई भी रेट बदलें, फिर ठेकेदार के लिए डाउनलोड करें।"), "house-boq-estimate", L(lang, "Make a BOQ", "BOQ बनाएं")],
                [L(lang, "Follow the guide while building", "बनाते समय गाइड फ़ॉलो करें"), L(lang, "14 stages, 82 site checks, each with videos.", "14 चरण, 82 साइट जांच, हर एक के वीडियो के साथ।"), "house-construction-guide", L(lang, "Read the guide", "गाइड पढ़ें")],
              ].map(([title, text, href, cta], k) => (
                <li key={href} className="flex gap-3 rounded-xl border border-[#dbe8eb] bg-[#f7fbfc] p-4">
                  <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0b5f6e] text-[15px] font-bold text-white">{k + 1}</span>
                  <span className="min-w-0">
                    <span className="block text-[17px] font-semibold leading-snug">{title}</span>
                    <span className="mt-1 block text-[15px] leading-relaxed text-body">{text}</span>
                    <Link href={langPath(lang, href)} className={`mt-2 inline-flex min-h-11 items-center text-[15px] font-semibold underline underline-offset-4 ${teal}`}>{cta}</Link>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="features" className={`${wrap} scroll-mt-32 py-10 sm:py-12`} aria-labelledby="tool-choice-title">
          <h2 id="tool-choice-title" className={`${serif} text-[28px] sm:text-[34px]`}>{L(lang, "What would you like to do?", "आप क्या करना चाहते हैं?")}</h2>
          <p className="mt-2 text-[16px] leading-relaxed text-body">{L(lang, "Choose the tool that matches your next step. Not sure? Start with the house cost calculator.", "अपनी ज़रूरत का टूल चुनें। समझ नहीं आ रहा? पहले घर का खर्च कैलकुलेटर आज़माएं।")}</p>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["house-construction-cost-calculator", L(lang, "I want a quick house budget", "मुझे घर का अनुमानित खर्च जानना है"), L(lang, "Enter built-up area, floors and finish quality. See approximate cost and material needs.", "बिल्ट-अप एरिया, मंज़िलें और फिनिश क्वालिटी भरें। अनुमानित खर्च और मटीरियल देखें।"), L(lang, "Calculate cost", "खर्च निकालें")],
              ["house-boq-estimate", L(lang, "I need a detailed BOQ", "मुझे हर काम का विस्तृत हिसाब चाहिए"), L(lang, "Use a plan or enter rooms. Review item quantities, change rates and download the estimate.", "नक्शा इस्तेमाल करें या कमरे भरें। हर काम की मात्रा देखें, रेट बदलें और एस्टिमेट डाउनलोड करें।"), L(lang, "Create BOQ", "BOQ बनाएं")],
              ["naksha", L(lang, "I need a house plan", "मुझे घर का नक्शा चाहिए"), L(lang, "Browse layouts by plot size, with room dimensions and sample construction costs.", "प्लॉट साइज़ के अनुसार नक्शे, कमरों के नाप और निर्माण के सैंपल खर्च देखें।"), L(lang, "Find house plans", "नक्शे देखें")],
              ["calculators", L(lang, "I need material quantities", "मुझे मटीरियल की मात्रा निकालनी है"), L(lang, "Calculate concrete, bricks, steel, plaster, tiles and paint with the working shown.", "पूरे हिसाब के साथ कंक्रीट, ईंट, सरिया, प्लास्टर, टाइल्स और पेंट की मात्रा निकालें।"), L(lang, "Choose a calculator", "कैलकुलेटर चुनें")],
              ["contractor-quote-checker", L(lang, "I want to compare a quote", "मुझे ठेकेदार का कोटेशन जांचना है"), L(lang, "Compare item rates with the reference estimate before discussing your contract.", "ठेका तय करने से पहले आइटम के रेट की तुलना संदर्भ एस्टिमेट से करें।"), L(lang, "Compare rates", "रेट की तुलना करें")],
              ["house-construction-guide", L(lang, "I am building for the first time", "मैं पहली बार घर बनवा रहा हूं"), L(lang, "Understand planning, budget, contractor agreements and checks at each construction stage.", "प्लानिंग, बजट, ठेकेदार एग्रीमेंट और हर निर्माण चरण की जांच समझें।"), L(lang, "Read the building guide", "घर बनाने की गाइड पढ़ें")],
            ].map(([path, title, description, label]) => (
              <li key={path}>
                <Link href={langPath(lang, path)} className="group flex h-full flex-col rounded-xl border border-[#dbe8eb] bg-white p-5 transition hover:border-[#0b5f6e] hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0b5f6e]">
                  <h3 className="text-[18px] font-semibold leading-snug">{title}</h3>
                  <p className="mb-4 mt-2 text-[16px] leading-relaxed text-body">{description}</p>
                  <span className={`mt-auto text-[16px] font-semibold underline underline-offset-4 ${teal}`}>{label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* 14 stages */}
        <section className="bg-white" aria-labelledby="stages-title">
          <div className={`${wrap} py-12 sm:py-14`}>
            <h2 id="stages-title" className={`${serif} text-[26px] font-bold leading-tight sm:text-[32px]`}>{L(lang, "The 14 stages of building a house", "घर बनाने के 14 चरण")}</h2>
            <p className="mt-3 max-w-2xl text-[16px] leading-relaxed text-body">{L(lang, "Each stage has a guide page with what to know, what to check before you move on, common mistakes and videos.", "हर चरण के गाइड पेज पर जानने की बातें, आगे बढ़ने से पहले की जांच, आम गलतियां और वीडियो हैं।")}</p>
            <ol className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {[...EARLIER, ...STAGES].sort((a, b) => a.n - b.n).map((it) => {
                const im = STAGE_IMG[it.slug];
                return (
                  <li key={it.slug}>
                    <Link href={langPath(lang, `house-construction-guide/${it.slug}`)} className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#dbe8eb] bg-white transition hover:border-[#0b5f6e] hover:shadow-md">
                      {im && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={`/home/rail/${im.file}.webp`} alt={im.alt[lang]} width={800} height={450} loading="lazy" className="aspect-video w-full object-cover" />
                      )}
                      <span className="flex flex-1 flex-col gap-0.5 p-3">
                        <span className={`text-[12px] font-semibold ${teal}`}>{L(lang, `Stage ${it.n}`, `चरण ${it.n}`)}</span>
                        <span className="text-[15px] font-semibold leading-snug group-hover:underline">{it.short[lang]}</span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ol>
            <Link href={langPath(lang, "house-construction-guide")} className={`${btnLine} mt-8`}>{L(lang, "Open the full guide", "पूरी गाइड खोलें")}</Link>
          </div>
        </section>

        {/* watch how it is done */}
        <section className="bg-[#f0f7f8]" aria-labelledby="watch-title">
          <div className={`${wrap} py-14`}>
            <h2 id="watch-title" className={`${serif} text-[26px] font-bold leading-tight sm:text-[32px]`}>
              {L(lang, "Watch how each check is done", "हर जांच कैसे होती है, वीडियो में देखें")}
            </h2>
            <p className="mt-3 max-w-2xl text-[16px] leading-relaxed text-[#444]">
              {L(
                lang,
                `Every one of the ${CHECKLIST_COUNT} site checks opens YouTube videos of the same work, so you can see how it should look before you tell your mason.`,
                `सभी ${CHECKLIST_COUNT} साइट जांचों में उसी काम के YouTube वीडियो खुलते हैं, ताकि मिस्त्री को बताने से पहले आप देख सकें कि काम कैसा दिखना चाहिए।`,
              )}
            </p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {videoChecks().map(({ pt, stage }) => (
                <li key={pt.id}>
                  <a
                    href={ytUrl(pt)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex h-full flex-col gap-3 rounded-[8px] border border-[#cfe0e3] bg-white p-5 transition hover:border-[#0b5f6e] hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b5f6e]"
                  >
                    <span className="text-[13px] text-[#5a6b6f]">{stage[lang]}</span>
                    <span className="text-[17px] font-semibold leading-snug">{pt.t[lang]}</span>
                    <span className={`mt-auto inline-flex items-center gap-2 text-[14px] font-semibold ${teal}`}>
                      <span aria-hidden="true" className="flex h-6 w-9 items-center justify-center rounded-[5px] bg-[#c4302b] text-[10px] text-white">▶</span>
                      {L(lang, "Watch on YouTube", "YouTube पर देखें")}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <Link href={langPath(lang, "house-construction-guide/checklist")} className={`${btnLine} mt-8`}>
              {L(lang, `See all ${CHECKLIST_COUNT} checks with videos`, `सभी ${CHECKLIST_COUNT} जांच वीडियो के साथ देखें`)}
            </Link>
          </div>
        </section>

        {/* step 1 */}
        <section className="bg-white">
          <div className={`${wrap} py-14`}>
            <Step n={L(lang, "THE PLAN", "नक्शा")} title={L(lang, "Start with a House Plan", "घर के नक्शे से शुरू करें")} text={L(lang, "Whether you have a plan already or need one, Guniyo takes you to the next step.", "नक्शा पहले से हो या चाहिए, Guniyo आपको अगले कदम तक ले जाता है।")} />
            <ul className="mt-10 grid gap-5 md:grid-cols-2">
              <Card
                img={
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src="/home/rail/plan-card.webp" alt={L(lang, "An engineer and a homeowner studying the house plan drawings on a plot", "इंजीनियर और घर के मालिक प्लॉट पर नक्शे के कागज़ देख रहे हैं")} width={768} height={432} loading="lazy" className="block aspect-[16/10] w-full object-cover" />
                }
                title={L(lang, "Already have a plan? Upload it", "नक्शा पहले से है? अपलोड करें")}
                text={L(lang, "An AutoCAD DXF is read on your own device, free. A photo or PDF is read by AI on Pro.", "AutoCAD DXF आपके अपने डिवाइस पर पढ़ा जाता है, फ़्री। फ़ोटो या PDF प्रो में AI पढ़ता है।")}
                href={langPath(lang, "plan-to-estimate")}
                cta={L(lang, "Upload my plan", "अपना नक्शा अपलोड करें")}
              >
                <ul className="mt-1 flex flex-col gap-1"><Tick>{L(lang, "DXF is free", "DXF फ़्री है")}</Tick><Tick>{L(lang, "You check every room", "हर कमरा आप जांचते हैं")}</Tick><Tick>{L(lang, "Opens straight in the BOQ", "सीधे BOQ में खुलता है")}</Tick></ul>
                <div className="mt-2 flex flex-1 flex-col justify-end gap-4">
                  <dl className="grid grid-cols-2 gap-x-4 gap-y-2 rounded-[6px] bg-[#f3f4f5] p-3 text-[13px]">
                    <div><dt className="text-muted">{L(lang, "AutoCAD DXF", "AutoCAD DXF")}</dt><dd className="font-semibold">{L(lang, "Free · read on your device", "फ़्री · आपके डिवाइस पर")}</dd></div>
                    <div><dt className="text-muted">{L(lang, "Photo or PDF", "फ़ोटो या PDF")}</dt><dd className="font-semibold">{L(lang, "Pro · AI reads it", "प्रो · AI पढ़ता है")}</dd></div>
                  </dl>
                  <ol className="flex flex-col gap-3 text-[14px] leading-relaxed text-body">
                    {[
                      [L(lang, "Upload your plan", "अपना नक्शा अपलोड करें"), L(lang, "Floor-wise, with room names and sizes.", "मंज़िल के हिसाब से, कमरों के नाम और साइज़ के साथ।")],
                      [L(lang, "Check every room", "हर कमरा जांचें"), L(lang, "Fix any name or size that was read wrongly.", "जो नाम या साइज़ गलत पढ़ा गया हो, ठीक करें।")],
                      [L(lang, "Open the BOQ", "BOQ खोलें"), L(lang, "See quantities, change rates, download for your contractor.", "मात्रा देखें, रेट बदलें, ठेकेदार के लिए डाउनलोड करें।")],
                    ].map(([t, d], k) => (
                      <li key={t} className="flex gap-3">
                        <span aria-hidden="true" className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0b5f6e] text-[12px] font-bold text-white">{k + 1}</span>
                        <span><span className="block font-semibold text-ink">{t}</span>{d}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </Card>
              <Card
                img={
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src="/elevations/gallery/e03.webp" alt={L(lang, "Front elevation of a modern two-storey house, artist impression", "मॉडर्न दो मंज़िला घर का फ़्रंट एलिवेशन, कलाकार की कल्पना")} width={1400} height={781} loading="lazy" className="block aspect-[16/10] w-full object-cover" />
                }
                title={L(lang, "No plan yet? Pick one", "नक्शा नहीं है? चुनें")}
                text={L(lang, "Scaled plans with room sizes, a front elevation and a Vastu chart, for common plot sizes.", "आम प्लॉट साइज़ के लिए नाप वाले नक्शे, कमरों के साइज़, फ़्रंट एलिवेशन और वास्तु चार्ट के साथ।")}
                href={langPath(lang, "naksha")}
                cta={L(lang, "Browse house plans", "घर के नक्शे देखें")}
              >
                <ul className="mt-1 flex flex-col gap-1"><Tick>{L(lang, "Plans for all four road sides", "चारों सड़क दिशाओं के नक्शे")}</Tick><Tick>{L(lang, "Vastu chart for each room", "हर कमरे का वास्तु चार्ट")}</Tick><Tick>{L(lang, "Cost shown with each plan", "हर नक्शे के साथ खर्च")}</Tick></ul>
                <div className="mt-2 flex flex-1 flex-col justify-end gap-3">
                  <dl className="grid grid-cols-2 gap-x-4 gap-y-2 rounded-[6px] bg-[#f3f4f5] p-3 text-[13px]">
                    <div><dt className="text-muted">{L(lang, "Plot", "प्लॉट")}</dt><dd className="font-semibold">{n.plot.w} × {n.plot.d} ft</dd></div>
                    <div><dt className="text-muted">{L(lang, "Rooms", "कमरे")}</dt><dd className="font-semibold">{info.bhk} BHK · G+1</dd></div>
                    <div><dt className="text-muted">{L(lang, "Built-up", "बिल्ट-अप")}</dt><dd className="font-semibold tabular-nums">{Math.round(info.builtUp).toLocaleString("en-IN")} sq ft</dd></div>
                    <div><dt className="text-muted">{L(lang, "Per sq ft", "प्रति sq ft")}</dt><dd className="font-semibold tabular-nums">₹{Math.round(res.perSqft).toLocaleString("en-IN")}</dd></div>
                    <div><dt className="text-muted">{L(lang, "Basic to Premium", "बेसिक से प्रीमियम")}</dt><dd className="font-semibold tabular-nums text-[#0b5f6e]">₹{(info.basic / 1e5).toFixed(1)}–{(info.premium / 1e5).toFixed(1)} {L(lang, "lakh", "लाख")}</dd></div>
                    <div><dt className="text-muted">{L(lang, "Vastu", "वास्तु")}</dt><dd className="font-semibold tabular-nums">{info.vastu.pct}%</dd></div>
                  </dl>
                  <ul className="flex flex-col gap-2">
                    {heads.map((x) => (
                      <li key={x.code} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 text-[12.5px]">
                        <span className="truncate">{x.title[lang].replace(/^[A-Z]\.\s*/, "")}</span>
                        <span className="font-semibold tabular-nums">{lk(x.subtotal)}</span>
                        <span className="col-span-2 h-1 rounded bg-[#e5e7eb]"><span className="block h-full rounded bg-[#0b5f6e]" style={{ width: `${Math.max(4, (x.subtotal / headMax) * 100)}%` }} /></span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            </ul>
            <p className="mx-auto mt-6 max-w-3xl text-center text-[13px] leading-relaxed text-muted">
              {L(lang, "Plans on Guniyo are tentative layouts used to work out BOQ quantities. They are not construction or approval drawings. Get final drawings from your architect.", "Guniyo के प्लान BOQ की मात्रा निकालने के लिए अनुमानित लेआउट हैं। ये निर्माण या मंज़ूरी की ड्रॉइंग नहीं हैं। फ़ाइनल ड्रॉइंग अपने आर्किटेक्ट से बनवाएं।")}
            </p>
          </div>
        </section>

        {/* step 2 */}
        <section className="bg-white">
          <div className={`${wrap} py-14`}>
            <Step n={L(lang, "THE BOQ", "BOQ")} title={L(lang, "Review and Edit Your BOQ", "अपना BOQ देखें और बदलें")} text={L(lang, "Every item shows quantity, unit, rate and amount. Change any rate and every total updates.", "हर आइटम में मात्रा, यूनिट, रेट और रकम दिखती है। कोई भी रेट बदलें, हर टोटल बदल जाता है।")} />
            <ul className="mt-10 grid gap-5 md:grid-cols-3">
              <Card img={crop("boq-items", L(lang, "BOQ items with editable rates", "बदलने वाले रेट के साथ BOQ आइटम"), 1060, 400)} title={L(lang, "Item-wise BOQ", "आइटम-वार BOQ")} text={L(lang, "From excavation to painting, each item with its own rate you can edit.", "खुदाई से पेंटिंग तक, हर आइटम का अपना रेट जो आप बदल सकते हैं।")} />
              <Card img={crop("stages", L(lang, "Stage plan with materials to buy", "स्टेज प्लान, ख़रीदने वाला मटीरियल"), 1104, 400)} title={L(lang, "Stage-wise materials", "स्टेज-वार मटीरियल")} text={L(lang, "Know the cement, sand, aggregate and steel to buy before each stage.", "हर स्टेज से पहले ख़रीदने वाला सीमेंट, रेत, गिट्टी और सरिया जानें।")} />
              <Card img={crop("quote", L(lang, "Quote checker", "कोटेशन चेकर"), 1300, 639)} title={L(lang, "Contractor quote checker", "ठेकेदार कोटेशन चेकर")} text={L(lang, "Set a contractor's rate beside the market rate before you sign.", "साइन करने से पहले ठेकेदार का रेट बाज़ार रेट के बगल में रखें।")} href={langPath(lang, "contractor-quote-checker")} cta={L(lang, "Check a quote", "कोटेशन जांचें")} />
            </ul>
          </div>
        </section>

        {/* step 3 */}
        <section className="bg-white">
          <div className={`${wrap} py-14`}>
            <Step n={L(lang, "THE REPORTS", "रिपोर्ट")} title={L(lang, "Download Reports for the Site", "साइट के लिए रिपोर्ट डाउनलोड करें")} text={L(lang, "Take the estimate to your contractor, your bank or your site.", "एस्टिमेट अपने ठेकेदार, बैंक या साइट तक ले जाएं।")} />
            <ul className="mt-10 grid gap-5 md:grid-cols-3">
              {[
                [L(lang, "Measurement book", "मेज़रमेंट बुक"), L(lang, "Nos × L × B × H for every item, ready to check on site.", "हर आइटम के Nos × L × B × H, साइट पर जांचने के लिए तैयार।")],
                [L(lang, "Steel BBS", "सरिया BBS"), L(lang, "Bar bending schedule for the steel you need to order.", "जो सरिया मंगाना है उसका बार बेंडिंग शेड्यूल।")],
                [L(lang, "PDF quotation", "PDF कोटेशन"), L(lang, "Abstract and measurement book, with your firm's name on Pro.", "सार और मेज़रमेंट बुक, प्रो में आपकी फ़र्म के नाम के साथ।")],
                [L(lang, "Excel download", "Excel डाउनलोड"), L(lang, "Take the BOQ into your own sheet and keep working.", "BOQ अपनी शीट में ले जाएं और काम जारी रखें।")],
                [L(lang, `${CALCULATORS.length} calculators`, `${CALCULATORS.length} कैलकुलेटर`), L(lang, "Concrete, steel, bricks, paint and more, with the working shown.", "कंक्रीट, सरिया, ईंट, पेंट और बहुत कुछ, पूरे हिसाब के साथ।")],
                [L(lang, `Rates for ${CITIES.length} cities`, `${CITIES.length} शहरों के रेट`), L(lang, "Cost levels set for your city, not one number for all of India.", "आपके शहर के हिसाब से खर्च का स्तर, पूरे भारत का एक ही नंबर नहीं।")],
              ].map(([a, b]) => (
                <Card key={a} title={a} text={b} />
              ))}
            </ul>
          </div>
        </section>

        {/* free plan */}
        <section className={`${wrap} grid items-center gap-10 py-16 lg:grid-cols-2`}>
          <div>
            <p className={`text-[14px] font-semibold ${teal}`}>— {L(lang, "START FREE", "फ़्री शुरू करें")}</p>
            <h2 className={`${serif} mt-3 text-[28px] font-normal leading-tight sm:text-[36px]`}>{L(lang, "Get Started for Free, Upgrade Anytime", "फ़्री शुरू करें, कभी भी अपग्रेड करें")}</h2>
            <p className="mt-4 text-[16px] leading-relaxed text-body">{L(lang, "Calculators, the item-wise BOQ and house plans are free, with no sign-up to try them.", "कैलकुलेटर, आइटम-वार BOQ और नक्शे फ़्री हैं, आज़माने के लिए साइन-अप नहीं चाहिए।")}</p>
            <p className="mt-3 text-[16px] leading-relaxed text-body">{L(lang, "When you need clean reports with your name, plan photos read by AI or saved projects, move to Pro.", "जब आपको अपने नाम की साफ़ रिपोर्ट, AI से पढ़ी गई नक्शे की फ़ोटो या सेव प्रोजेक्ट चाहिए, प्रो लें।")}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href={start} className={btnYellow}>{L(lang, "Start free estimate", "मुफ़्त एस्टिमेट शुरू करें")}</Link>
              <Link href={langPath(lang, "pro")} className={btnLine}>{L(lang, "View pricing", "कीमत देखें")}</Link>
            </div>
          </div>
          <div className="rounded-[8px] border border-[#e5e7eb] bg-white p-6 shadow-sm">
            <p className={`${serif} text-center text-[18px]`}>{L(lang, "Free includes", "फ़्री में शामिल")}</p>
            <ul className="mt-4 divide-y divide-[#eef0f2]">
              {[L(lang, `All ${CALCULATORS.length} calculators`, `सारे ${CALCULATORS.length} कैलकुलेटर`), L(lang, "Item-wise BOQ with editable rates", "बदलने वाले रेट के साथ आइटम-वार BOQ"), L(lang, "House plans, elevations and Vastu charts", "नक्शे, एलिवेशन और वास्तु चार्ट"), L(lang, "Downloads and AutoCAD DXF upload", "डाउनलोड और AutoCAD DXF अपलोड"), L(lang, "Contractor quote checker", "ठेकेदार कोटेशन चेकर")].map((x) => (
                <li key={x} className="flex gap-3 py-3 text-[14.5px]"><span aria-hidden="true" className={`${teal} font-bold`}>✓</span>{x}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* reasons and facts */}
        <section className="bg-[#f3f4f5]">
          <div className={`${wrap} py-16`}>
            <h2 className={`${serif} text-center text-[28px] font-normal leading-tight sm:text-[34px]`}>{L(lang, "Three Reasons to Choose Guniyo", "Guniyo चुनने की तीन वजहें")}</h2>
            <ul className="mt-10 grid gap-8 md:grid-cols-3">
              {[
                [L(lang, "Built by an engineer", "इंजीनियर का बनाया"), L(lang, "Kunal Alonkar, civil engineer and valuer, IIV member (Cat-I/F-7426), 12+ years in the field.", "कुणाल अलोणकर, सिविल इंजीनियर और वैल्यूअर, IIV सदस्य (Cat-I/F-7426), 12+ वर्ष का अनुभव।")],
                [L(lang, "Every number shown", "हर नंबर दिखता है"), L(lang, "Quantities, rates and amounts are on screen, not hidden behind one total.", "मात्रा, रेट और रकम स्क्रीन पर दिखती हैं, एक टोटल के पीछे छिपी नहीं।")],
                [L(lang, "Your rates, your city", "आपके रेट, आपका शहर"), L(lang, "Start from city-type market rates and use your contractor's rate where it differs.", "शहर के हिसाब से बाज़ार रेट से शुरू करें और जहां फ़र्क़ हो वहां ठेकेदार का रेट डालें।")],
              ].map(([a, b]) => (
                <li key={a} className="text-center">
                  <h3 className={`${serif} text-[20px] font-normal`}>{a}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-body">{b}</p>
                </li>
              ))}
            </ul>
            <dl className="mt-12 grid grid-cols-2 gap-y-8 text-center lg:grid-cols-4">
              {([
                [String(CALCULATORS.length), L(lang, "Calculators", "कैलकुलेटर")],
                [String(CITIES.length), L(lang, "City rate pages", "शहर रेट पेज")],
                ["14", L(lang, "Stage guide", "चरणों की गाइड")],
                [String(CHECKLIST_COUNT), L(lang, "Site checks", "साइट जांच")],
              ] as [string, string][]).map(([v, l]) => (
                <div key={l}>
                  <dd className={`${serif} text-[40px] font-light leading-none`}>{v}</dd>
                  <dt className="mt-2 text-[14px] text-muted">{l}</dt>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* FAQ */}
        <section className={`${wrap} py-16`}>
          <div className="mx-auto max-w-[760px]">
            <p className={`text-center text-[14px] font-semibold ${teal}`}>— FAQ</p>
            <h2 className={`${serif} mt-3 text-center text-[28px] font-normal leading-tight sm:text-[34px]`}>{L(lang, "Your Questions Answered", "आपके सवालों के जवाब")}</h2>
            <div className="mt-8 flex flex-col gap-3">
              {faqs.map(([q, a]) => (
                <details key={q} className="group rounded-[6px] bg-[#f3f4f5] px-5 py-4">
                  <summary className={`${serif} flex cursor-pointer list-none items-center justify-between gap-3 text-[16px] [&::-webkit-details-marker]:hidden`}>
                    {q}
                    <span aria-hidden="true" className="text-[14px] transition group-open:rotate-180">⌄</span>
                  </summary>
                  <p className="mt-3 text-[15px] leading-relaxed text-body">{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* closing band */}
        <section className="bg-[#161616] text-white">
          <div className={`${wrap} flex flex-col items-center gap-5 py-16 text-center`}>
            <h2 className={`${serif} max-w-2xl text-[26px] font-normal leading-tight [text-wrap:balance] sm:text-[34px]`}>
              {L(lang, "Your house estimate is five minutes away.", "आपके घर का एस्टिमेट पांच मिनट दूर है।")}
            </h2>
            <p className="max-w-xl text-[16px] text-[#d4d4d8]">{L(lang, "Pick a plan, review the BOQ and download it. No sign-up to start.", "नक्शा चुनें, BOQ देखें और डाउनलोड करें। शुरू करने के लिए साइन-अप नहीं।")}</p>
            <Link href={start} className={btnYellow}>{L(lang, "Start free estimate", "मुफ़्त एस्टिमेट शुरू करें")}</Link>
          </div>
        </section>
      </main>
      <SiteFooter lang={lang} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
