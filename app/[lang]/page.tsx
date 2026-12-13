import Invitation from "@/components/Invitation";
import { isLang } from "@/content/i18n";
import { notFound } from "next/navigation";

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return <Invitation lang={lang} />;
}
