"use client";

import { createInstance } from "i18next";
import { I18nextProvider, initReactI18next } from "react-i18next";
import { useEffect, useState, type ReactNode } from "react";

import { defaultLocale, type Locale } from "./routing";
import { defaultNamespace, resources } from "./resources";

type I18nProviderProps = {
  children: ReactNode;
  locale: Locale;
};

export function I18nProvider({ children, locale }: I18nProviderProps) {
  const [instance] = useState(() => {
    const i18n = createInstance();

    void i18n.use(initReactI18next).init({
      resources,
      lng: locale,
      fallbackLng: defaultLocale,
      defaultNS: defaultNamespace,
      interpolation: { escapeValue: false },
      initAsync: false,
    });

    return i18n;
  });

  useEffect(() => {
    if (instance.resolvedLanguage !== locale) {
      void instance.changeLanguage(locale);
    }
  }, [instance, locale]);

  return <I18nextProvider i18n={instance}>{children}</I18nextProvider>;
}
