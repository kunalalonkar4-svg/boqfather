import Link from "next/link";
import { GUIDE_BASE } from "@/content/guideTopics";
import { STAGE_IMG } from "@/content/stageImages";
import { Lang, langPath, type XLang } from "@/lib/site";

const L = (lang: Lang, en: string, hi: string) => (lang === "hi" ? hi : en);

/** Short "building it? read the guide" block for calculator, cost and plan pages. */
export function GuideLinks({ lang }: { lang: XLang }) {
  const l: Lang = lang === "hi" ? "hi" : "en";
  const links = [
    ["construction-cost-per-sq-ft", L(l, "Construction cost per sq ft", "प्रति sq ft निर्माण खर्च")],
    ["cement-steel-for-1000-sq-ft", L(l, "Cement and steel for 1000 sq ft", "1000 sq ft में सीमेंट और स्टील")],
    ["labour-rate-per-sq-ft", L(l, "Labour rate per sq ft", "मज़दूरी का रेट प्रति sq ft")],
    ["house-construction-time", L(l, "How long a house takes", "घर बनने में कितना समय")],
    ["checklist", L(l, "82-point site checklist with videos", "82 पॉइंट की साइट चेकलिस्ट, वीडियो के साथ")],
  ];
  return (
    <section className="mt-10 max-w-3xl rounded-xl border border-line bg-white p-5">
      <h2 className="font-display text-[20px] font-extrabold tracking-tight">
        {L(l, "Building a house? Follow the step-by-step guide", "घर बना रहे हैं? स्टेप-बाय-स्टेप गाइड देखें")}
      </h2>
      <ul className="mt-3 grid gap-x-6 gap-y-1.5 text-[14px] sm:grid-cols-2">
        {links.map(([slug, title]) => (
          <li key={slug}>
            <Link href={langPath(lang, `${GUIDE_BASE}/${slug}`)} className="font-semibold text-steel hover:text-ink hover:underline">
              {title}
            </Link>
          </li>
        ))}
      </ul>
      <Link href={langPath(lang, GUIDE_BASE)} className="mt-3 inline-block text-[14px] font-semibold text-amber-dark underline underline-offset-2">
        {L(l, "Full 14-stage house building guide", "घर बनाने की पूरी 14-चरण गाइड")}
      </Link>
    </section>
  );
}

/** Photo at the top of a guide stage page. */
export function StagePhoto({ lang, slug }: { lang: XLang; slug: string }) {
  const it = STAGE_IMG[slug];
  if (!it) return null;
  const l: Lang = lang === "hi" ? "hi" : "en";
  return (
    <figure className="max-w-3xl overflow-hidden rounded-xl border border-line bg-white">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/home/rail/${it.file}.webp`} alt={it.alt[l]} width={800} height={450} loading="lazy" className="block aspect-video w-full object-cover" />
      <figcaption className="px-4 py-2 text-[12.5px] text-muted">{L(l, "Illustrative image (AI-generated)", "उदाहरण के लिए तस्वीर (AI से बनी)")}</figcaption>
    </figure>
  );
}
