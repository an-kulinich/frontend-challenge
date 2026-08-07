import "server-only";

import { createInstance, type TFunction } from "i18next";

import { defaultLocale, type Locale } from "./routing";
import { defaultNamespace, resources } from "./resources";

export async function getTranslation(locale: Locale): Promise<TFunction> {
  const instance = createInstance();

  await instance.init({
    resources,
    lng: locale,
    fallbackLng: defaultLocale,
    defaultNS: defaultNamespace,
    interpolation: { escapeValue: false },
  });

  return instance.getFixedT(locale, defaultNamespace);
}
