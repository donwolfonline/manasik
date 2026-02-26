import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getDictionary } from "@/lib/dictionary";
import ContactClient from "./ContactClient";

export const metadata = {
    title: "Contact Us | Manasik Al-Hajj for Travel & Tourism",
    description: "Get in touch with us 24/7 for any inquiries regarding Hajj, Umrah, visas, and flight bookings.",
};

export default async function ContactPage({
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
            <ContactClient lang={lang} dict={dict} />
            <Footer lang={lang} dict={dict.footer} />
        </main>
    );
}
