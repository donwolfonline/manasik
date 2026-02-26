"use client";

import Link from "next/link";
import Image from "next/image";
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from "lucide-react";

interface FooterDict {
    about: string;
    quickLinks: string;
    support: string;
    contactUs: string;
    rights: string;
    agencyName: string;
    address: string;
    faq: string;
    terms: string;
    privacy: string;
    helpCenter: string;
}

export default function Footer({ lang = "ar", dict }: { lang?: string; dict?: FooterDict }) {
    const isEn = lang === "en";

    // Fallback to Arabic defaults if dict not provided
    const t = dict ?? {
        about: "وكالة معتمدة رائدة في تقديم خدمات الحج والعمرة، نسعى دائماً لتوفير أفضل سبل الراحة والأمان لضيوف الرحمن.",
        quickLinks: "روابط سريعة",
        support: "الدعم والمساعدة",
        contactUs: "تواصل معنا",
        rights: "جميع الحقوق محفوظة",
        agencyName: "وكالة مناسك الحج للسفر والسياحة",
        address: "المملكة العربية السعودية، مكة المكرمة",
        faq: "الأسئلة الشائعة",
        terms: "الشروط والأحكام",
        privacy: "سياسة الخصوصية",
        helpCenter: "مركز المساعدة",
    };

    const quickLinks = [
        { label: isEn ? "Home" : "الرئيسية", href: `/${lang}` },
        { label: isEn ? "Our Services" : "خدماتنا الشاملة", href: `/${lang}/services` },
        { label: isEn ? "Hajj Programs" : "برامج الحج المتميزة", href: `/${lang}/hajj` },
        { label: isEn ? "Umrah Offers" : "عروض العمرة", href: `/${lang}/umrah` },
        { label: isEn ? "Visa Services" : "خدمات التأشيرات", href: `/${lang}/visas` },
    ];

    return (
        <footer className="bg-navy pt-20 pb-10 mt-auto border-t-4 border-gold text-white relative">
            {/* Background Pattern */}
            <div className="absolute inset-0 z-0 opacity-5 mix-blend-overlay pointer-events-none">
                <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
                    <defs>
                        <pattern id="islamic-footer" width="40" height="40" patternUnits="userSpaceOnUse">
                            <path d="M20 0L40 20L20 40L0 20Z" fill="none" stroke="#ffffff" strokeWidth="1" />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#islamic-footer)" />
                </svg>
            </div>

            <div className="container mx-auto px-4 max-w-6xl relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

                    {/* Branding & About */}
                    <div className="lg:col-span-1">
                        <div className="w-56 h-20 relative mb-6">
                            <Image
                                src={lang === 'en' ? '/logoenglish.png' : '/brand-logo-v2.png'}
                                alt={t.agencyName}
                                fill
                                className="object-contain object-right"
                            />
                        </div>
                        <p className="text-gray-300 text-sm leading-relaxed mb-6">{t.about}</p>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-navy border border-gray-600 flex items-center justify-center text-white hover:bg-gold hover:border-gold transition-all">
                                <Facebook size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-navy border border-gray-600 flex items-center justify-center text-white hover:bg-gold hover:border-gold transition-all">
                                <Twitter size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-navy border border-gray-600 flex items-center justify-center text-white hover:bg-gold hover:border-gold transition-all">
                                <Instagram size={18} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-gold font-bold text-lg mb-6 flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-gold"></span>
                            {t.quickLinks}
                        </h4>
                        <ul className="space-y-3">
                            {quickLinks.map((link) => (
                                <li key={link.href}>
                                    <Link href={link.href} className="text-gray-300 hover:text-white transition-colors hover:-translate-x-1 inline-block transform duration-200">
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h4 className="text-gold font-bold text-lg mb-6 flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-gold"></span>
                            {t.support}
                        </h4>
                        <ul className="space-y-3">
                            <li><Link href="#" className="text-gray-300 hover:text-white transition-colors hover:-translate-x-1 inline-block transform duration-200">{t.faq}</Link></li>
                            <li><Link href="#" className="text-gray-300 hover:text-white transition-colors hover:-translate-x-1 inline-block transform duration-200">{t.terms}</Link></li>
                            <li><Link href="#" className="text-gray-300 hover:text-white transition-colors hover:-translate-x-1 inline-block transform duration-200">{t.privacy}</Link></li>
                            <li><Link href={`/${lang}/contact`} className="text-gray-300 hover:text-white transition-colors hover:-translate-x-1 inline-block transform duration-200">{t.helpCenter}</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-gold font-bold text-lg mb-6 flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-gold"></span>
                            {t.contactUs}
                        </h4>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <div className="p-2 rounded-lg bg-white/5 shrink-0 mt-0.5">
                                    <MapPin className="w-4 h-4 text-gold" />
                                </div>
                                <span className="text-gray-300 text-sm leading-relaxed mt-1">{t.address}</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <div className="p-2 rounded-lg bg-white/5 shrink-0">
                                    <Phone className="w-4 h-4 text-gold" />
                                </div>
                                <div className="flex flex-col text-gray-300 text-sm mt-1" dir="ltr">
                                    <a href="tel:0555382537" className="hover:text-gold transition-colors block">0555382537</a>
                                    <a href="tel:0912519957" className="hover:text-gold transition-colors block">0912519957</a>
                                </div>
                            </li>
                            <li className="flex items-start gap-3">
                                <div className="p-2 rounded-lg bg-white/5 shrink-0">
                                    <Mail className="w-4 h-4 text-gold" />
                                </div>
                                <span className="text-gray-300 text-sm mt-1"><a href="mailto:mnassk24@gmail.com" className="hover:text-white transition-colors">mnassk24@gmail.com</a></span>
                            </li>
                        </ul>
                    </div>

                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-white/10 flex justify-center items-center text-sm text-gray-400">
                    <p className="text-center">
                        {t.rights} &copy; {new Date().getFullYear()} {t.agencyName}
                    </p>
                </div>
            </div>
        </footer>
    );
}
