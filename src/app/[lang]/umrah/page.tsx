import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getDictionary } from "@/lib/dictionary";
import UmrahClient from "./UmrahClient";

export default async function UmrahPage({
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
            <UmrahClient lang={lang} dict={dict} />
            <Footer lang={lang} dict={dict.footer} />
        </main>
    );
}
