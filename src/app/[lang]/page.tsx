import { notFound } from 'next/navigation';
import { Dashboard } from '@/components/Dashboard';
import { isLang } from '@/i18n/langs';

export default async function Page({ params }: PageProps<'/[lang]'>) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return <Dashboard lang={lang} />;
}
