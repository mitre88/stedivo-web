import Image from "next/image";
import {useTranslations} from "next-intl";
import {Link} from "@/i18n/navigation";
import {LanguageSwitcher} from "./language-switcher";

export function SiteFooter() {
  const t = useTranslations("footer");
  return (
    <footer className="border-t border-[var(--divider)] bg-[var(--surface)]">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1fr_auto] md:items-end lg:px-8">
        <div>
          <Link href="/" className="inline-flex items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus)]">
            <Image src="/icon.png" alt="" width={40} height={40} className="rounded-[10px]" />
            <span translate="no" className="font-bold tracking-[0.13em]">STEDIVO</span>
          </Link>
          <p className="mt-4 max-w-md text-sm leading-6 text-[var(--ink-secondary)]">{t("scope")}</p>
          <p className="mt-6 text-xs text-[var(--ink-secondary)]">© 2026 Stedivo</p>
        </div>
        <div className="flex flex-col items-start gap-5 md:items-end">
          <nav aria-label={t("legalLabel")} className="flex flex-wrap gap-x-5 gap-y-3 text-sm">
            <Link href="/privacy" className="nav-link">{t("privacy")}</Link>
            <Link href="/support" className="nav-link">{t("support")}</Link>
            <Link href="/terms" className="nav-link">{t("terms")}</Link>
          </nav>
          <LanguageSwitcher />
        </div>
      </div>
    </footer>
  );
}
