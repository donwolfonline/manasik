import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getDictionary } from "@/lib/dictionary";
import HajjClient from "./HajjClient";

export default async function HajjPage({
    params,
}: {
    params: Promise<{ lang: string }>;
}) {
    const resolvedParams = await params;
    const lang = resolvedParams.lang;
    const dict = await getDictionary(lang);

    return (
        <main className="min-h-screen bg-gray-50 flex flex-col pt-24">
            <Header dict={dict.header} lang={lang} />
            <HajjClient lang={lang} dict={dict} />
            <Footer lang={lang} dict={dict.footer} />
        </main>
    );
}
