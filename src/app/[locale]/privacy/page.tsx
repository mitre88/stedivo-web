import type {Metadata} from "next";
import {getTranslations, setRequestLocale} from "next-intl/server";
import {LegalPage} from "@/components/legal-page";

type Section = {title: string; paragraphs: string[]; bullets?: string[]};

export async function generateMetadata({params}: {params: Promise<{locale: string}>}): Promise<Metadata> {
  const {locale} = await params;
  const t = await getTranslations({locale, namespace: "privacy"});
  return {title: t("title"), description: t("intro")};
}

export default async function PrivacyPage({params}: {params: Promise<{locale: string}>}) {
  const {locale} = await params;
  setRequestLocale(locale);
  const t = await getTranslations("privacy");
  const sections = t.raw("sections") as Section[];
  return (
    <LegalPage eyebrow={t("eyebrow")} title={t("title")} intro={t("intro")} updated={t("updated")}>
      {sections.map((section) => (
        <section key={section.title}>
          <h2>{section.title}</h2>
          {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          {section.bullets ? <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul> : null}
        </section>
      ))}
      <section>
        <h2>{t("contactTitle")}</h2>
        <p>{t("contactBody")} <a href="mailto:vamosmexico2018.ahm@gmail.com">vamosmexico2018.ahm@gmail.com</a>.</p>
      </section>
    </LegalPage>
  );
}
