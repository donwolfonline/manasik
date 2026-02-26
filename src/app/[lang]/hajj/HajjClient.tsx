"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Star, Tent, BadgeCheck, ChevronDown } from "lucide-react";
import Link from "next/link";

function FAQItem({ question, answer }: { question: string, answer: string }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <motion.div
            initial={false}
            className={`border border-gray-200 rounded-2xl overflow-hidden bg-white transition-shadow ${isOpen ? 'shadow-md border-gold/50' : 'hover:border-gray-300'}`}
        >
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full px-6 py-5 flex items-center justify-between text-left rtl:text-right focus:outline-none"
            >
                <span className="font-bold text-navy text-lg">{question}</span>
                <ChevronDown className={`w-5 h-5 text-gold shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
            </button>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        <div className="px-6 pb-5 text-gray-600 leading-relaxed border-t border-gray-50 pt-4">
                            {answer}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function HajjClient({ lang, dict }: { lang: string, dict: any }) {
    const isEn = lang === 'en';
    const t = dict.hajj_page;

    const packages = [
        {
            title: t.tier_economic,
            icon: <Tent className="w-8 h-8 text-navy" />,
            color: "border-navy",
            bg: "bg-navy/5",
            delay: 0.1,
            features: [
                t.inc_flight,
                t.inc_hotel,
                t.inc_transport,
            ]
        },
        {
            title: t.tier_premium,
            icon: <Star className="w-8 h-8 text-gold" />,
            color: "border-gold",
            bg: "bg-gold/10",
            delay: 0.2,
            features: [
                t.inc_flight,
                t.inc_hotel,
                t.inc_transport,
                t.inc_guide,
            ],
            popular: true
        },
        {
            title: t.tier_vip,
            icon: <BadgeCheck className="w-8 h-8 text-green-600" />,
            color: "border-green-600",
            bg: "bg-green-600/10",
            delay: 0.3,
            features: [
                t.inc_flight,
                t.inc_hotel,
                t.inc_transport,
                t.inc_guide,
                isEn ? "Private VIP Medical Care" : "رعاية طبية خاصة لكبار الشخصيات"
            ]
        }
    ];

    return (
        <div className="flex-1 w-full pb-20 overflow-hidden">
            {/* Hero specific to Hajj */}
            <section className="bg-navy py-16 px-4 relative overflow-hidden">
                <div className="container mx-auto max-w-6xl text-center relative z-10">
                    <motion.h1
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-4xl md:text-5xl font-bold text-white mb-6"
                    >
                        {t.title}
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-gray-300 max-w-2xl mx-auto text-lg leading-relaxed"
                    >
                        {t.subtitle}
                    </motion.p>
                </div>
            </section>

            {/* Packages Grid */}
            <section className="container mx-auto max-w-6xl px-4 mt-20">
                <div className="grid md:grid-cols-3 gap-8">
                    {packages.map((pkg, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: pkg.delay }}
                            viewport={{ once: true }}
                            className={`relative bg-white rounded-3xl p-8 border ${pkg.color} ${pkg.popular ? "shadow-2xl md:-translate-y-4" : "shadow-lg"} hover:shadow-2xl transition-all duration-300 flex flex-col items-center text-center`}
                        >
                            {pkg.popular && (
                                <div className="bg-gold text-white px-4 py-1 rounded-full text-sm font-bold absolute -top-4">
                                    {isEn ? "Most Popular" : "الأكثر طلباً"}
                                </div>
                            )}
                            <div className={`w-20 h-20 rounded-2xl flex flex-col items-center justify-center mb-6 ${pkg.bg} hover:scale-110 transition-transform`}>
                                {pkg.icon}
                            </div>
                            <h2 className="text-2xl font-bold text-navy mb-8">
                                {pkg.title}
                            </h2>

                            <div className="w-full text-left rtl:text-right space-y-4 mb-10 flex-1">
                                <h3 className="font-bold text-gray-800 mb-6 border-b pb-2">{t.includes}:</h3>
                                {pkg.features.map((feat, i) => (
                                    <div key={i} className="flex gap-3 text-gray-700 items-start">
                                        <CheckCircle2 className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                                        <span>{feat}</span>
                                    </div>
                                ))}
                            </div>

                            <Link
                                href={`/${lang}/contact`}
                                className={`w-full py-4 rounded-full font-bold transition-all ${pkg.popular ? "bg-gold text-white hover:bg-gold-light hover:scale-105" : "bg-gray-100 text-navy hover:bg-gray-200"}`}
                            >
                                {t.book_btn}
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Itinerary Timeline */}
            <section className="container mx-auto max-w-4xl px-4 mt-32">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">{t.itinerary_title}</h2>
                    <div className="w-24 h-1.5 bg-gold mx-auto rounded-full"></div>
                </div>

                <div className="space-y-8 relative before:absolute before:inset-0 before:mx-auto before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-300 before:to-transparent">
                    {[
                        { title: t.itinerary_d1_title, desc: t.itinerary_d1_desc, dayNum: 8 },
                        { title: t.itinerary_d2_title, desc: t.itinerary_d2_desc, dayNum: 9 },
                        { title: t.itinerary_d3_title, desc: t.itinerary_d3_desc, dayNum: 10 },
                        { title: t.itinerary_d4_title, desc: t.itinerary_d4_desc, dayNum: "11-13" }
                    ].map((day, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            className="relative flex items-center justify-center md:odd:flex-row-reverse group"
                        >
                            {/* Desktop specific layout requires half width empty side */}
                            <div className="hidden md:block w-[calc(50%-2rem)]"></div>

                            {/* Icon Center Point */}
                            <div className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center w-12 h-12 rounded-full border-4 border-white bg-gold text-white shadow-lg shrink-0 z-10 group-hover:scale-110 transition-transform">
                                <span className="font-bold text-sm md:text-base">{day.dayNum}</span>
                            </div>

                            {/* Card Content */}
                            <div className="w-full md:w-[calc(50%-2rem)] bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-100 group-hover:shadow-xl transition-all duration-300 group-hover:border-gold/30 ml-16 md:ml-0 md:group-odd:text-right text-left rtl:text-right rtl:md:group-odd:text-left rtl:ml-0 rtl:mr-16 rtl:md:mr-0 z-0">
                                <h3 className="font-bold text-navy text-xl mb-3 group-hover:text-gold transition-colors">{day.title}</h3>
                                <p className="text-gray-600 leading-relaxed">{day.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* FAQ Accordion */}
            <section className="container mx-auto max-w-3xl px-4 mt-32">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">{t.faq_title}</h2>
                    <div className="w-24 h-1.5 bg-gold mx-auto rounded-full"></div>
                </div>

                <div className="space-y-4">
                    {[
                        { q: t.faq_q1, a: t.faq_a1 },
                        { q: t.faq_q2, a: t.faq_a2 },
                        { q: t.faq_q3, a: t.faq_a3 }
                    ].map((faq, idx) => (
                        <FAQItem key={idx} question={faq.q} answer={faq.a} />
                    ))}
                </div>
            </section>
        </div>
    )
}
