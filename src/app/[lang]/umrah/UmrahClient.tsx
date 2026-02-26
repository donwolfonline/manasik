"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Moon, Sun, Clock, MapPin, ShieldCheck, HeartHandshake, Star } from "lucide-react";
import Link from "next/link";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function UmrahClient({ lang, dict }: { lang: string, dict: any }) {
    const isEn = lang === 'en';
    const t = dict.umrah_page;

    const packages = [
        {
            title: t.season_standard,
            icon: <Sun className="w-8 h-8 text-gold" />,
            badge: isEn ? "Standard" : "الأساسية",
            color: "border-gray-200",
            features: [
                t.feat_distance,
                t.feat_train,
                t.feat_group,
            ],
            delay: 0.1
        },
        {
            title: t.season_ramadan,
            icon: <Moon className="w-8 h-8 text-gold" />,
            badge: isEn ? "Premium" : "المميزة",
            color: "border-gold",
            popular: true,
            features: [
                t.feat_distance,
                t.feat_train,
                t.feat_ziyarat,
                t.feat_group,
                isEn ? "Special Iftar & Suhoor Buffets" : "بوفيهات إفطار وسحور خاصة"
            ],
            delay: 0.2
        },
        {
            title: t.season_weekend,
            icon: <Clock className="w-8 h-8 text-navy" />,
            badge: isEn ? "Quick Trip" : "رحلة سريعة",
            color: "border-navy/20",
            features: [
                t.feat_distance,
                t.feat_train,
                isEn ? "VIP Meet & Greet at Airport" : "استقبال وتوديع خاص في المطار"
            ],
            delay: 0.3
        }
    ];

    return (
        <div className="flex-1 w-full pb-0 overflow-hidden">
            {/* Hero specific to Umrah */}
            <section className="bg-navy py-16 px-4 relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1565552643952-250ed1c47943?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-10" />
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
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl font-bold text-navy mb-4"
                    >
                        {t.features}
                    </motion.h2>
                    <div className="w-24 h-1 bg-gold mx-auto rounded-full"></div>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {packages.map((pkg, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: pkg.delay }}
                            viewport={{ once: true }}
                            className={`relative bg-white rounded-3xl p-8 border ${pkg.color} ${pkg.popular ? "shadow-2xl md:-translate-y-4" : "shadow-lg"} hover:shadow-2xl transition-all duration-300 flex flex-col group`}
                        >
                            <div className={`absolute top-0 ${isEn ? 'right-0 rounded-bl-xl' : 'left-0 rounded-br-xl'} ${pkg.popular ? 'bg-gold' : 'bg-navy'} text-white px-4 py-1 text-sm font-bold shadow-md`}>
                                {pkg.badge}
                            </div>

                            <div className="flex items-center gap-4 mb-6 mt-4">
                                <div className={`w-14 h-14 rounded-full flex items-center justify-center ${pkg.popular ? 'bg-gold/10' : 'bg-gray-100'} group-hover:scale-110 transition-transform`}>
                                    {pkg.icon}
                                </div>
                                <h3 className="text-2xl font-bold text-navy flex-1">
                                    {pkg.title}
                                </h3>
                            </div>

                            <div className="w-full text-left rtl:text-right space-y-4 mb-10 flex-1">
                                {pkg.features.map((feat, i) => (
                                    <div key={i} className="flex gap-3 text-gray-700 items-start">
                                        <CheckCircle2 className={`w-5 h-5 shrink-0 mt-0.5 ${pkg.popular ? 'text-gold' : 'text-green-600'}`} />
                                        <span>{feat}</span>
                                    </div>
                                ))}
                            </div>

                            <Link
                                href={`/${lang}/contact`}
                                className={`block w-full py-4 text-center rounded-full font-bold transition-all ${pkg.popular ? "bg-gold text-white hover:bg-gold-light hover:scale-105" : "bg-gray-100 text-navy hover:bg-gray-200 hover:-translate-y-1"}`}
                            >
                                {isEn ? "Inquire Now" : "استفسر الآن"}
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Featured Hotels */}
            <section className="bg-gray-50 py-24 mt-32 relative border-t border-gray-100">
                <div className="container mx-auto max-w-6xl px-4">
                    <div className="text-center mb-16">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-3xl md:text-4xl font-bold text-navy mb-4"
                        >
                            {t.hotels_title}
                        </motion.h2>
                        <div className="w-24 h-1.5 bg-gold mx-auto rounded-full"></div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                        {[
                            {
                                name: t.hotel_1_name,
                                loc: t.hotel_1_loc,
                                image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=800&auto=format&fit=crop",
                                delay: 0.1
                            },
                            {
                                name: t.hotel_2_name,
                                loc: t.hotel_2_loc,
                                image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=800&auto=format&fit=crop",
                                delay: 0.2
                            }
                        ].map((hotel, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: hotel.delay }}
                                viewport={{ once: true }}
                                className="relative group rounded-3xl overflow-hidden h-80 shadow-lg cursor-pointer"
                            >
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src={hotel.image} alt={hotel.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/40 to-transparent"></div>
                                <div className="absolute bottom-0 left-0 w-full p-8 text-white rtl:text-right">
                                    <h3 className="text-2xl font-bold mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">{hotel.name}</h3>
                                    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100 text-gray-200">
                                        <MapPin className="w-5 h-5 text-gold shrink-0" />
                                        <p>{hotel.loc}</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="container mx-auto max-w-6xl px-4 py-32">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-4xl font-bold text-navy mb-4"
                    >
                        {t.why_us_title}
                    </motion.h2>
                    <div className="w-24 h-1.5 bg-gold mx-auto rounded-full"></div>
                </div>

                <div className="grid md:grid-cols-3 gap-12">
                    {[
                        { title: t.why_1_title, desc: t.why_1_desc, icon: <HeartHandshake className="w-10 h-10 text-gold" />, delay: 0.1 },
                        { title: t.why_2_title, desc: t.why_2_desc, icon: <Star className="w-10 h-10 text-gold" />, delay: 0.2 },
                        { title: t.why_3_title, desc: t.why_3_desc, icon: <ShieldCheck className="w-10 h-10 text-gold" />, delay: 0.3 }
                    ].map((feature, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: feature.delay }}
                            viewport={{ once: true }}
                            className="flex flex-col items-center text-center group"
                        >
                            <div className="w-24 h-24 rounded-full bg-gold/5 flex items-center justify-center mb-6 overflow-hidden relative">
                                <div className="absolute inset-0 bg-gold/20 scale-0 group-hover:scale-100 rounded-full transition-transform duration-500"></div>
                                <div className="relative z-10 group-hover:scale-110 transition-transform duration-300">
                                    {feature.icon}
                                </div>
                            </div>
                            <h3 className="text-xl font-bold text-navy mb-3">{feature.title}</h3>
                            <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </section>
        </div>
    )
}
