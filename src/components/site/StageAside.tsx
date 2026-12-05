import type { ReactNode } from "react";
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

export function RightWrong({ lang, slug }: { lang: XLang; slug: string }) {
  const d = STAGE_COMPARE[slug];
  if (!d) return null;
  const l: Lang = lang === "hi" ? "hi" : "en";
  const sk = d.sketch ? sketchPair(d.sketch) : null;
  return (
    <section aria-label={L(l, "Right and wrong at a glance", "सही और ग़लत, एक नज़र में")} className="rounded-xl border border-line bg-white p-4">
      <h2 className="font-display text-[19px] font-extrabold leading-snug tracking-tight">{L(l, "Right and wrong at a glance", "सही और ग़लत, एक नज़र में")}</h2>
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
