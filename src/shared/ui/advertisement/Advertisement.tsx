import type { Locale } from "@/lib/i18n/routing";
import { getTranslation } from "@/lib/i18n/server";

import styles from "./advertisement.module.scss";

type AdvertisementProps = {
  locale: Locale;
};

export const Advertisement = async ({ locale }: AdvertisementProps) => {
  const t = await getTranslation(locale);

  return (
    <aside className={styles.advertisement} aria-label={t("advertisement.label")}>
      <p>{t("advertisement.message")}</p>
    </aside>
  );
};
