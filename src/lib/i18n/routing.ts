import { notFound } from "next/navigation";

export const locales = ["be", "ru", "en"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "be";

export function isLocale(value: string): value is Locale {
  return locales.some((locale) => locale === value);
}

export function assertLocale(value: string): asserts value is Locale {
  if (!isLocale(value)) {
    notFound();
  }
}
