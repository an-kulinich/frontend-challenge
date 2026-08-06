import type { Metadata } from "next";
import { Roboto_Flex } from "next/font/google";

import { Providers } from "./providers";
import "./globals.css";

const robotoFlex = Roboto_Flex({
  variable: "--font-roboto-flex",
  subsets: ["cyrillic", "latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Гісторыя і культура Беларусі",
    template: "Гісторыя і культура Беларусі",
  },
  description: "Інфармацыйная платформа пра гісторыю і культуру Беларусі.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="be" className={robotoFlex.variable}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
