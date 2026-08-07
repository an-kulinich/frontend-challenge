import type { Metadata } from "next";
import { Roboto_Flex } from "next/font/google";

import { defaultLocale } from "@/lib/i18n/routing";
import { resources } from "@/lib/i18n/resources";

import { Providers } from "../providers";
import "../globals.css";

const robotoFlex = Roboto_Flex({
  variable: "--font-roboto-flex",
  subsets: ["cyrillic", "latin"],
});

const metadataCopy = resources[defaultLocale].translation.metadata;

export const metadata: Metadata = {
  title: metadataCopy.siteTitle,
  description: metadataCopy.siteDescription,
};

export default function RootRedirectLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="be" className={robotoFlex.variable}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
