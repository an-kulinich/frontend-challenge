import type { Metadata } from "next";
import { Roboto_Flex } from "next/font/google";

import { Providers } from "../providers";
import "../globals.scss";

const robotoFlex = Roboto_Flex({
  variable: "--font-roboto-flex",
  subsets: ["cyrillic", "latin"],
});

export const metadata: Metadata = {
  title: "История и культура Беларуси",
  description: "Информационная платформа об истории и культуре Беларуси.",
};

export default function RootRedirectLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru" className={robotoFlex.variable}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
