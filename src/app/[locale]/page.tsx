import { Locale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Hero from '@/components/home/Hero';
import Explore from '@/components/home/Explore';
import Statement from '@/components/home/Statement';
import Faq from '@/components/home/Faq';
import JoinPanel from '@/components/home/JoinPanel';

type Props = {
  params: Promise<{ locale: Locale }>;
};

export default async function IndexPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <main className="min-h-screen bg-stone-100">
      <Navbar tone="dark" />
      <Hero />
      <Explore />
      <Statement />
      <Faq />
      <JoinPanel />
      <Footer />
    </main>
  );
}
