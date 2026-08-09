import type {Metadata, Viewport} from "next";
import {Inter} from "next/font/google";
import {hasLocale, NextIntlClientProvider} from "next-intl";
import {getMessages, getTranslations, setRequestLocale} from "next-intl/server";
import {notFound} from "next/navigation";
import {routing} from "@/i18n/routing";
import {ThemeProvider} from "@/components/theme-provider";
import {SiteHeader} from "@/components/site-header";
import {SiteFooter} from "@/components/site-footer";
import "../globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter"
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://stedivo-web.vercel.app";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    {media: "(prefers-color-scheme: light)", color: "#F3F1EB"},
    {media: "(prefers-color-scheme: dark)", color: "#0D0F0F"}
  ]
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({locale}));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{locale: string}>;
}): Promise<Metadata> {
  const {locale} = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const t = await getTranslations({locale, namespace: "meta"});
  const prefix = locale === routing.defaultLocale ? "" : `/${locale}`;

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: t("title"),
      template: `%s — Stedivo`
    },
    description: t("description"),
    applicationName: "Stedivo",
    authors: [{name: "Stedivo"}],
    alternates: {
      canonical: `${prefix}/`,
      languages: {
        en: "/",
        es: "/es/",
        fr: "/fr/"
      }
    },
    openGraph: {
      type: "website",
      locale,
      title: t("title"),
      description: t("description"),
      siteName: "Stedivo"
    },
    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: t("description")
    }
  };
}

export default async function LocaleLayout({
  children,
  params
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{locale: string}>;
}>) {
  const {locale} = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const [messages, t] = await Promise.all([
    getMessages(),
    getTranslations("navigation")
  ]);

  return (
    <html lang={locale} suppressHydrationWarning>
      <body className={`${inter.className} ${inter.variable} antialiased`}>
        <NextIntlClientProvider messages={messages}>
          <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange={false}>
            <a href="#main-content" className="skip-link">{t("skip")}</a>
            <SiteHeader />
            <main id="main-content">{children}</main>
            <SiteFooter />
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
