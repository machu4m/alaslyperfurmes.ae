import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export function Footer() {
  const t = useTranslations("footer");
  const tNav = useTranslations("nav");
  const tFilters = useTranslations("shop.filters");
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 border-t border-ink-900/10 bg-ink-900 text-sand-100">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-3">
        <div>
          <h3 className="font-serif font-arabicDisplay text-xl">
            {t("aboutTitle")}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-sand-100/70">
            {t("aboutBody")}
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-widest2 text-sand-100/60">
            {t("shopTitle")}
          </h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link href="/shop" className="hover:text-sand-300">
                {tNav("shop")}
              </Link>
            </li>
            <li>
              <Link href="/shop?gender=men" className="hover:text-sand-300">
                {tFilters("genderMen")}
              </Link>
            </li>
            <li>
              <Link href="/shop?gender=women" className="hover:text-sand-300">
                {tFilters("genderWomen")}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-widest2 text-sand-100/60">
            {t("companyTitle")}
          </h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link href="/story" className="hover:text-sand-300">
                {tNav("story")}
              </Link>
            </li>
            <li>
              <Link href="/authenticity" className="hover:text-sand-300">
                {tNav("authenticity")}
              </Link>
            </li>
            <li>
              <Link href="/journal" className="hover:text-sand-300">
                {tNav("journal")}
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-sand-300">
                {tNav("contact")}
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-sand-100/10 py-5 text-center text-xs text-sand-100/50">
        © {year} Al Asly. {t("rights")}
      </div>
    </footer>
  );
}
