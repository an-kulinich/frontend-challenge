import { redirect } from "next/navigation";

import { defaultLocale } from "@/lib/locale/routing";

export default function RootPage() {
  redirect(`/${defaultLocale}`);
}
