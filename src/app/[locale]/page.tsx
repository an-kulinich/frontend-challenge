import { PagePlaceholder } from "@/components/page-placeholder/PagePlaceholder";
import { pageContent } from "@/lib/i18n/content";
import { assertLocale } from "@/lib/i18n/routing";

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  assertLocale(locale);

  return <PagePlaceholder locale={locale} route={`/${locale}`} {...pageContent[locale].home} />;
}
