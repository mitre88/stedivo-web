import type {Metadata} from "next";
import {Mail, MessageSquareText} from "lucide-react";
import {getTranslations, setRequestLocale} from "next-intl/server";
import {Accordion, AccordionContent, AccordionItem, AccordionTrigger} from "@/components/ui/accordion";
import {Button} from "@/components/ui/button";

type Faq = {question: string; answer: string};

export async function generateMetadata({params}: {params: Promise<{locale: string}>}): Promise<Metadata> {
  const {locale} = await params;
  const t = await getTranslations({locale, namespace: "support"});
  return {title: t("title"), description: t("intro")};
}

export default async function SupportPage({params}: {params: Promise<{locale: string}>}) {
  const {locale} = await params;
  setRequestLocale(locale);
  const t = await getTranslations("support");
  const faqs = t.raw("faqs") as Faq[];

  return (
    <div className="section-shell py-16 sm:py-24">
      <div className="mx-auto max-w-4xl">
        <p className="eyebrow">{t("eyebrow")}</p>
        <h1 className="mt-4 text-balance text-4xl font-semibold leading-tight sm:text-6xl">{t("title")}</h1>
        <p className="mt-6 max-w-2xl text-pretty text-lg leading-8 text-[var(--ink-secondary)]">{t("intro")}</p>
        <section className="mt-12 border-y border-[var(--divider)] py-8 sm:flex sm:items-center sm:justify-between sm:gap-8">
          <div className="flex gap-4">
            <div className="grid size-11 shrink-0 place-items-center rounded-full bg-[var(--surface)] text-[var(--ember)]"><Mail aria-hidden="true" className="size-5" /></div>
            <div>
              <h2 className="text-xl font-semibold">{t("emailTitle")}</h2>
              <p className="mt-2 max-w-xl leading-7 text-[var(--ink-secondary)]">{t("emailBody")}</p>
            </div>
          </div>
          <Button asChild className="mt-6 w-full sm:mt-0 sm:w-auto">
            <a href={`mailto:vamosmexico2018.ahm@gmail.com?subject=${encodeURIComponent(t("emailSubject"))}`}>
              <MessageSquareText aria-hidden="true" className="size-4" />
              {t("emailCta")}
            </a>
          </Button>
        </section>
        <section className="mt-14">
          <h2 className="text-3xl font-semibold">{t("faqTitle")}</h2>
          <Accordion type="single" collapsible className="mt-6 border-t border-[var(--divider)]">
            {faqs.map((faq, index) => (
              <AccordionItem key={faq.question} value={`faq-${index}`}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>
        <section className="mt-14 border-l-2 border-[var(--ember)] pl-6">
          <h2 className="text-xl font-semibold">{t("knownTitle")}</h2>
          <p className="mt-3 leading-7 text-[var(--ink-secondary)]">{t("knownBody")}</p>
        </section>
      </div>
    </div>
  );
}
