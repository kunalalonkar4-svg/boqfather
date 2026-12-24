import type { Metadata } from "next";
import { hasPage, HREFLANG, langPath, OG_LOCALE, SITE_NAME, SITE_URL, XLANGS, type XLang } from "./site";

export const DEFAULT_OG = "/og.png";

/** Google shows about 155-160 characters: cut longer descriptions at a sentence end (or a word) so the ending is not lost mid-word. */
export function fitDescription(d: string, max = 158): string {
  if (d.length <= max) return d;
  const cut = d.slice(0, max);
  const stop = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("। "), cut.lastIndexOf("? "));
  if (stop >= 90) return cut.slice(0, stop + 1);
  const sp = cut.lastIndexOf(" ");
  return `${cut.slice(0, sp > 60 ? sp : max).replace(/[,;:—–-]\s*$/, "")}…`;
}

/** Page metadata with canonical URL and hreflang alternates for English / Hindi. */
export function pageMeta(opts: {
  lang: XLang;
  path: string;
  title: string;
  description: string;
  /** Site path of a preview image, e.g. /naksha/img/x.png */
  image?: string;
}): Metadata {
  const url = `${SITE_URL}${langPath(opts.lang, opts.path)}`;
  // Google cuts titles near 60 characters: drop the brand suffix on long ones so the keywords stay visible.
  const SUFFIX = " | Guniyo";
  const title =
    opts.title.length > 62 && opts.title.endsWith(SUFFIX)
      ? opts.title.slice(0, -SUFFIX.length)
      : opts.title;
  const description = fitDescription(opts.description);
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        ...Object.fromEntries(
          XLANGS.filter((l) => hasPage(l, opts.path)).map((l) => [HREFLANG[l], `${SITE_URL}${langPath(l, opts.path)}`]),
        ),
        "x-default": `${SITE_URL}${langPath("en", opts.path)}`,
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: OG_LOCALE[opts.lang],
      type: "website",
      images: [{ url: `${SITE_URL}${opts.image ?? DEFAULT_OG}`, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      images: [`${SITE_URL}${opts.image ?? DEFAULT_OG}`],
      title,
      description,
    },
  };
}
