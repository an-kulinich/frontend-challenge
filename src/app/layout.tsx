import type { Metadata } from "next";
import { Roboto_Flex } from "next/font/google";

import "./globals.css";

const robotoFlex = Roboto_Flex({
  variable: "--font-roboto-flex",
  subsets: ["cyrillic", "latin"],
});

export const metadata: Metadata = {
  title: {
    default: "История и культура Беларуси",
    template: "%s | История и культура Беларуси",
  },
  description: "Информационная платформа об истории и культуре Беларуси.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru" className={robotoFlex.variable}>
      <body>{children}</body>
    </html>
  );
}
