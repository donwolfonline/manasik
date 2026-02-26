"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Calendar, Plane, ShieldCheck } from "lucide-react";

export default function Hero({ lang = "ar" }: { lang?: string }) {
    const isEn = lang === "en";

    const features = isEn ? [
        {
            icon: <ShieldCheck className="w-6 h-6 text-gold" />,
            title: "Full Reliability",
            description: "An accredited and licensed agency for Hajj and Umrah services",
        },
        {
            icon: <Plane className="w-6 h-6 text-gold" />,
            title: "Comfortable Journeys",
            description: "Best airlines & 5-star hotels close to the Holy Mosque",
        },
        {
            icon: <Calendar className="w-6 h-6 text-gold" />,
            title: "Flexible Programs",
            description: "Packages to suit all budgets and needs",
        },
    ] : [
        {
            icon: <ShieldCheck className="w-6 h-6 text-gold" />,
            title: "موثوقية تامة",
            description: "وكالة معتمدة ومرخصة لخدمات الحج والعمرة",
        },
        {
            icon: <Plane className="w-6 h-6 text-gold" />,
            title: "رحلات مريحة",
            description: "أفضل خطوط الطيران وفنادق 5 نجوم قريبة من الحرم",
        },
        {
            icon: <Calendar className="w-6 h-6 text-gold" />,
            title: "برامج مرنة",
            description: "باقات تناسب جميع الميزانيات والاحتياجات",
        },
    ];

    return (
        <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-navy">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-l from-navy/90 via-navy/80 to-navy/40 z-10" />
                <div
                    className="w-full h-full bg-cover bg-center"
                    style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1594191341144-88fae1398246?q=80&w=2000&auto=format&fit=crop")' }}
                    aria-label={isEn ? "Makkah Al-Mukarramah" : "مكة المكرمة"}
                    role="img"
                />
            </div>

            {/* Decorative Islamic Pattern Overlay */}
            <div className="absolute inset-0 z-0 opacity-10 mix-blend-overlay">
                <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
                    <defs>
                        <pattern id="islamic" width="40" height="40" patternUnits="userSpaceOnUse">
                            <path d="M20 0L40 20L20 40L0 20Z" fill="none" stroke="#fff" strokeWidth="1" />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#islamic)" />
                </svg>
            </div>

            <div className="container mx-auto px-4 relative z-20 max-w-6xl">
                <div className={`grid lg:grid-cols-2 gap-12 items-center`}>
                    {/* Content */}
                    <motion.div
                        initial={{ opacity: 0, x: isEn ? -20 : 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className={`text-white ${isEn ? "text-left" : "text-right"}`}
                    >
                        <motion.span
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="inline-block px-4 py-1.5 rounded-full bg-gold/20 border border-gold/50 text-gold-light text-sm font-medium mb-6"
                        >
                            {isEn ? "Manasik Al-Hajj for Travel & Tourism" : "وكالة مناسك الحج للسفر والسياحة"}
                        </motion.span>

                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="text-4xl md:text-5xl font-bold leading-tight mb-6"
                        >
                            {isEn ? (
                                <>Your Spiritual Journey <br /><span className="text-gold">Starts Here</span></>
                            ) : (
                                <>رحلتك الإيمانية <br /><span className="text-gold">تبدأ من هنا</span></>
                            )}
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="text-lg md:text-xl text-gray-300 mb-8 max-w-lg leading-relaxed mix-blend-screen"
                        >
                            {isEn
                                ? "Your trusted partner for Hajj, Umrah, and travel services — making every journey comfortable, seamless, and spiritually fulfilling."
                                : "نحن في وكالة مناسك الحج نفخر بتقديم باقة شاملة من خدمات السفر والسياحة، لتكون رحلاتكم الدينية، والسياحية، والعملية تجربة مريحة واستثنائية."
                            }
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                            className="flex flex-wrap gap-4"
                        >
                            <Link
                                href={`/${lang}/services`}
                                className="bg-gold hover:bg-gold-light text-white px-8 py-3.5 rounded-full font-bold text-lg transition-all transform hover:scale-105 shadow-xl flex items-center gap-2"
                            >
                                {isEn ? "Browse Services" : "تصفح الخدمات"}
                                <ArrowLeft className={`w-5 h-5 ${isEn ? "rotate-180" : ""}`} />
                            </Link>
                            <Link
                                href={`/${lang}/contact`}
                                className="bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white px-8 py-3.5 rounded-full font-bold text-lg transition-all"
                            >
                                {isEn ? "Free Consultation" : "استشارة مجانية"}
                            </Link>
                        </motion.div>
                    </motion.div>

                    {/* Quick Features Cards */}
                    <div className="hidden lg:grid grid-cols-1 gap-4">
                        {features.map((feature, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: isEn ? 20 : -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.4 + index * 0.2 }}
                                className="bg-white/10 backdrop-blur-md border border-white/20 p-5 rounded-2xl flex items-start gap-4 hover:bg-white/20 transition-colors"
                            >
                                <div className="bg-navy/50 p-3 rounded-xl">
                                    {feature.icon}
                                </div>
                                <div>
                                    <h3 className="text-gold font-bold text-lg mb-1">{feature.title}</h3>
                                    <p className="text-gray-300 text-sm">{feature.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Bottom Wave/Shape Divider */}
            <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-20">
                <svg
                    className="relative block w-full h-[60px]"
                    data-name="Layer 1"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 1200 120"
                    preserveAspectRatio="none"
                >
                    <path
                        d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.06,155.32,120.4,213.39,97.19,271.46,74,321.39,56.44,321.39,56.44Z"
                        className="fill-gray-50"
                    ></path>
                </svg>
            </div>
        </section>
    );
}
