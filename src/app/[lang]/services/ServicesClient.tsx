"use client";

import { motion } from "framer-motion";
import { Plane, Building2, MapPin, FileText, Globe, Stethoscope, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function ServicesClient({ lang, dict }: { lang: string, dict: any }) {
    const isEn = lang === 'en';

    const mainServices = [
        {
            icon: <MapPin className="w-8 h-8 text-gold" />,
            title: dict.services_page.hajj_title,
            desc: dict.services_page.hajj_desc,
            link: `/${lang}/hajj`
        },
        {
            icon: <Building2 className="w-8 h-8 text-gold" />,
            title: dict.services_page.umrah_title,
            desc: dict.services_page.umrah_desc,
            link: `/${lang}/umrah`
        },
        {
            icon: <Plane className="w-8 h-8 text-gold" />,
            title: dict.services_page.flights_title,
            desc: dict.services_page.flights_desc,
            link: "#"
        },
        {
            icon: <FileText className="w-8 h-8 text-gold" />,
            title: dict.services_page.visas_title,
            desc: dict.services_page.visas_desc,
            link: `/${lang}/visas`
        }
    ];

    return (
        <div className="flex-1 w-full">
            {/* Hero specific to Services */}
            <section className="bg-navy py-20 px-4 relative overflow-hidden">
                <div className="absolute inset-0 z-0 opacity-10 mix-blend-overlay">
                    <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
                        <defs>
                            <pattern id="islamic-services" width="40" height="40" patternUnits="userSpaceOnUse">
                                <path d="M20 0L40 20L20 40L0 20Z" fill="none" stroke="#fff" strokeWidth="1" />
                            </pattern>
                        </defs>
                        <rect width="100%" height="100%" fill="url(#islamic-services)" />
                    </svg>
                </div>
                <div className="container mx-auto max-w-6xl text-center relative z-10">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-bold text-white mb-6"
                    >
                        {dict.services_page.title}
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-gray-300 max-w-2xl mx-auto text-lg leading-relaxed"
                    >
                        {dict.services_page.subtitle}
                    </motion.p>
                </div>
            </section>

            {/* Main Services Grid */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto max-w-6xl px-4">
                    <div className="grid md:grid-cols-2 gap-8">
                        {mainServices.map((srv, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="group bg-white rounded-3xl p-8 border border-gray-100 hover:shadow-2xl hover:border-gold/30 transition-all duration-300 hover:-translate-y-2 flex flex-col"
                            >
                                <div className="w-16 h-16 rounded-2xl bg-navy/5 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-gold/10 transition-transform duration-300">
                                    {srv.icon}
                                </div>
                                <h3 className="text-2xl font-bold text-navy mb-4 group-hover:text-gold transition-colors">
                                    {srv.title}
                                </h3>
                                <p className="text-gray-600 leading-relaxed flex-1 mb-8">
                                    {srv.desc}
                                </p>
                                <Link
                                    href={srv.link}
                                    className="inline-flex items-center gap-2 text-navy font-bold hover:text-gold transition-colors mt-auto w-fit"
                                >
                                    {isEn ? "Learn More" : "اكتشف المزيد"}
                                    <ArrowRight className={`w-5 h-5 ${isEn ? "" : "rotate-180"} group-hover:translate-x-1 transition-transform`} />
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Specialized Services Detail */}
            <section className="py-20 bg-white">
                <div className="container mx-auto max-w-6xl px-4">
                    <div className="text-center mb-16">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-3xl font-bold text-navy mb-4"
                        >
                            {isEn ? "Specialized High-Quality Services" : "خدمات متخصصة بمستوى عالي"}
                        </motion.h2>
                        <div className="w-24 h-1 bg-gold mx-auto rounded-full"></div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-12">
                        {/* Scholarships */}
                        <motion.div
                            initial={{ opacity: 0, x: isEn ? -30 : 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="p-8 rounded-3xl bg-gray-50 border border-gray-100 flex flex-col items-center text-center hover:shadow-xl transition-all hover:-translate-y-2"
                        >
                            <div className="w-20 h-20 rounded-full bg-gold/10 flex items-center justify-center text-gold mb-6">
                                <Globe className="w-10 h-10" />
                            </div>
                            <h3 className="text-2xl font-bold text-navy mb-4">
                                {isEn ? "Study Scholarships" : "المنح الدراسية"}
                            </h3>
                            <p className="text-gray-600 leading-relaxed">
                                {isEn
                                    ? "Professional consultations and distinguished opportunities to apply for scholarships at the most prestigious universities abroad, with comprehensive follow-up on acceptance files."
                                    : "تقديم استشارات احترافية وفرص متميزة للتقديم على المنح الدراسية في أرقى الجامعات بالخارج، مع متابعة شاملة لملف القبول."
                                }
                            </p>
                        </motion.div>

                        {/* Medical Travel */}
                        <motion.div
                            initial={{ opacity: 0, x: isEn ? 30 : -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="p-8 rounded-3xl bg-gray-50 border border-gray-100 flex flex-col items-center text-center hover:shadow-xl transition-all hover:-translate-y-2"
                        >
                            <div className="w-20 h-20 rounded-full bg-green/10 flex items-center justify-center text-green-600 mb-6">
                                <Stethoscope className="w-10 h-10" />
                            </div>
                            <h3 className="text-2xl font-bold text-navy mb-4">
                                {isEn ? "Medical Tourism" : "العلاج بالخارج"}
                            </h3>
                            <p className="text-gray-600 leading-relaxed">
                                {isEn
                                    ? "Coordinating and facilitating medical trips to the best internationally certified medical destinations, providing reception, translation, and continuous follow-up services."
                                    : "تنسيق وتسهيل رحلات العلاج في أفضل الوجهات الطبية المعتمدة عالمياً، مع توفير خدمات الاستقبال والترجمة والمتابعة المستمرة."
                                }
                            </p>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    )
}
