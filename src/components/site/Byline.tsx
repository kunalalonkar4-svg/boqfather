import Link from "next/link";
import { langPath, OWNER, type XLang } from "@/lib/site";

/** "Estimates by <name>, <degree>" line, built only from the OWNER details on the About page. */
export function Byline({ lang, className = "" }: { lang: XLang; className?: string }) {
  if (!OWNER.name) return null;
  const hi = lang === "hi";
  const role = hi && OWNER.degree === "Civil Engineer" ? "सिविल इंजीनियर" : OWNER.degree;
  return (
    <p className={`text-[14px] leading-snug ${className}`}>
      {hi ? "हिसाब तैयार करने वाले: " : "Estimates by "}
      <Link href={langPath(lang, "about")} className="font-semibold underline underline-offset-2">
        {OWNER.name}
      </Link>
      {role ? `, ${role}` : ""}
      {!hi && OWNER.experience ? ` · ${OWNER.experience}` : ""}
    </p>
  );
}
