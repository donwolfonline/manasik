import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Features from "@/components/Features";
import Testimonials from "@/components/Testimonials";
import AppDownload from "@/components/AppDownload";
import Footer from "@/components/Footer";
import { getDictionary } from "@/lib/dictionary";

export default async function Home({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const resolvedParams = await params;
  const lang = resolvedParams.lang;
  const dict = await getDictionary(lang);

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col">
      <Header dict={dict.header} lang={lang} />
      <Hero lang={lang} />
      <Services lang={lang} />
      <Features lang={lang} />
      <Testimonials lang={lang} />
      <AppDownload lang={lang} dict={dict.app_section} />
      <Footer lang={lang} dict={dict.footer} />
    </main>
  );
}
