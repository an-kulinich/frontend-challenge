import type { Metadata } from "next";
import { Roboto_Flex } from "next/font/google";

import { Providers } from "@/app/providers";
import { I18nProvider } from "@/lib/i18n/I18nProvider";
import { Footer } from "@/widgets/footer/Footer";
import { Header } from "@/widgets/header/Header";
import { assertLocale, locales } from "@/lib/i18n/routing";
import { getTranslation } from "@/lib/i18n/server";

import "../globals.css";

const robotoFlex = Roboto_Flex({
  variable: "--font-roboto-flex",
  subsets: ["cyrillic", "latin"],
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  assertLocale(locale);
  const t = await getTranslation(locale);

  return {
    title: {
      default: t("metadata.siteTitle"),
      template: `%s — ${t("metadata.siteTitle")}`,
    },
    description: t("metadata.siteDescription"),
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  assertLocale(locale);

  return (
    <html lang={locale} className={robotoFlex.variable}>
      <body>
        <Providers>
          <I18nProvider locale={locale}>
            <Header locale={locale} />
            <main>{children}</main>
            <Footer locale={locale} />
          </I18nProvider>
        </Providers>
      </body>
    </html>
  );
}
