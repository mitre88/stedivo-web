import Image from "next/image";
import {useTranslations} from "next-intl";
import {Link} from "@/i18n/navigation";
import {LanguageSwitcher} from "./language-switcher";
import {ThemeToggle} from "./theme-toggle";

export function SiteHeader() {
  const t = useTranslations("navigation");
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--divider-soft)] bg-[var(--canvas-translucent)] backdrop-blur-xl">
      <div className="mx-auto flex min-h-16 w-full max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex min-h-11 items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus)]">
          <Image src="/icon.png" alt="" width={36} height={36} priority className="rounded-[9px]" />
          <span translate="no" className="text-sm font-bold tracking-[0.13em]">STEDIVO</span>
        </Link>
        <nav aria-label={t("primary")} className="hidden items-center gap-6 md:flex">
          <Link href="/#product" className="nav-link">{t("product")}</Link>
          <Link href="/privacy" className="nav-link">{t("privacy")}</Link>
          <Link href="/support" className="nav-link">{t("support")}</Link>
        </nav>
        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
