import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getDictionary } from "@/lib/dictionary";
import VisasClient from "./VisasClient";

export const metadata = {
    title: "Visa Services | Manasik Al-Hajj for Travel & Tourism",
    description: "Issue all types of visas (tourist, Umrah, medical, business) with speed and high reliability.",
};

export default async function VisasPage({
    params,
}: {
    params: Promise<{ lang: string }>;
}) {
    const resolvedParams = await params;
    const lang = resolvedParams.lang;
    const dict = await getDictionary(lang);

    return (
        <main className="min-h-screen bg-gray-50 flex flex-col pt-20">
            <Header dict={dict.header} lang={lang} />
            <VisasClient lang={lang} dict={dict} />
            <Footer lang={lang} dict={dict.footer} />
        </main>
    );
}
