"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Shield, Heart, Clock } from "lucide-react";

export default function Features({ lang = "ar" }: { lang?: string }) {
    const isEn = lang === "en";

    const features = isEn ? [
        {
            title: "Years of Experience & Proud History",
            description: "We have extensive experience serving pilgrims to the Holy Mosque, ensuring you a facilitated spiritual journey free of hassle.",
            icon: <Shield className="w-6 h-6 text-white" />
        },
        {
            title: "Exceptional Care & 24/7 Service",
            description: "Our team is available around the clock to meet your needs and answer your inquiries before, during, and after your trip.",
            icon: <Heart className="w-6 h-6 text-white" />
        },
        {
            title: "Punctuality & Precision",
            description: "We adhere to the highest standards of precision in our programs and bookings to ensure the comfort of our clients and not waste their precious time.",
            icon: <Clock className="w-6 h-6 text-white" />
        }
    ] : [
        {
            title: "خبرة سنوات وتاريخ مشرف",
            description: "نمتلك خبرة طويلة في خدمة حجاج بيت الله الحرام والمعتمرين، مما يضمن لكم رحلة إيمانية ميسرة خالية من المتاعب.",
            icon: <Shield className="w-6 h-6 text-white" />
        },
        {
            title: "عناية فائقة وخدمة 24/7",
            description: "فريقنا متواجد على مدار الساعة لتلبية احتياجاتكم والرد على استفساراتكم قبل وأثناء وبعد الرحلة.",
            icon: <Heart className="w-6 h-6 text-white" />
        },
        {
            title: "دقة في المواعيد",
            description: "نلتزم بأعلى معايير الدقة في برامجنا وحجوزاتنا لضمان راحة عملائنا وعدم إضاعة أوقاتهم الثمينة.",
            icon: <Clock className="w-6 h-6 text-white" />
        }
    ];

    return (
        <section className="py-24 bg-white relative overflow-hidden">
            {/* Decorative blobs */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-navy/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

            <div className="container mx-auto px-4 max-w-6xl relative z-10">
                <div className="flex flex-col lg:flex-row gap-16 items-center">

                    {/* Image Side */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="w-full lg:w-1/2"
                    >
                        <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/5]">
                            <img
                                src="/features-mosque.jpg"
                                alt="المسجد النبوي"
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent"></div>

                            <div className="absolute bottom-8 right-8 text-white">
                                <div className="flex gap-2 items-center mb-2">
                                    <div className="flex -space-x-2 -space-x-reverse">
                                        {[1, 2, 3, 4].map((i) => (
                                            <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                                                <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="مستخدم" />
                                            </div>
                                        ))}
                                    </div>
                                    <div className="mr-4 text-sm font-bold">
                                        +10,000 <span className="font-normal text-gray-300 block text-xs">{isEn ? "Happy Clients" : "عميل سعيد"}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="absolute top-1/2 -left-8 rtl:-right-8 rtl:left-auto -translate-y-1/2 bg-white p-6 rounded-2xl shadow-xl hidden md:block">
                            <div className="flex items-center gap-4">
                                <div className="w-14 h-14 bg-green/10 rounded-full flex items-center justify-center text-green">
                                    <CheckCircle2 className="w-8 h-8" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-navy">{isEn ? "Satisfaction Rate" : "نسبة الرضا"}</h4>
                                    <p className="text-2xl font-black text-gold">99%</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Content Side */}
                    <div className="w-full lg:w-1/2">
                        <motion.span
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-gold font-bold mb-4 block"
                        >
                            {isEn ? "Why are we your first choice?" : "لماذا نحن خيارك الأول؟"}
                        </motion.span>

                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-3xl md:text-5xl font-bold text-navy mb-8 leading-tight"
                        >
                            {isEn ? "We make it easy for you to perform your religious duties with peace and devotion" : "نسهّل عليك أداء الفريضة بطمأنينة وخشوع"}
                        </motion.h2>

                        <div className="space-y-8">
                            {features.map((feature, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: -30 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.2 + (index * 0.1) }}
                                    className="flex gap-6"
                                >
                                    <div className="w-14 h-14 rounded-2xl bg-gold flex items-center justify-center shrink-0 shadow-lg shadow-gold/30">
                                        {feature.icon}
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-navy mb-2">{feature.title}</h3>
                                        <p className="text-gray-600 leading-relaxed text-sm">{feature.description}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}
