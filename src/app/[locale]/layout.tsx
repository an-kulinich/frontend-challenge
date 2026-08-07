import type { Metadata } from "next";
import { Roboto_Flex } from "next/font/google";

import { Providers } from "@/app/providers";
import { Footer } from "@/widgets/footer/Footer";
import { Header } from "@/widgets/header/Header";
import { assertLocale, locales } from "@/lib/locale/routing";

import "../globals.scss";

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

  return {
    title: {
      default: "История и культура Беларуси",
      template: "%s — История и культура Беларуси",
    },
    description: "Информационная платформа об истории и культуре Беларуси.",
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  assertLocale(locale);

  return (
    <html lang="ru" className={robotoFlex.variable}>
      <body>
        <Providers>
          <Header locale={locale} />
          <main>{children}</main>
          <Footer locale={locale} />
        </Providers>
      </body>
    </html>
  );
}
