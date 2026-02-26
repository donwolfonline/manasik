"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Globe2, FileText, Clock, Plane, CreditCard, ShieldCheck } from "lucide-react";
import Link from "next/link";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function VisasClient({ lang, dict }: { lang: string, dict: any }) {
    const isEn = lang === 'en';
    const t = dict.visas_page;

    const visaTypes = [
        {
            id: "tourist",
            title: isEn ? "Tourist Visa" : "تأشيرة سياحية",
            icon: <Globe2 className="w-8 h-8 text-gold" />,
            description: isEn
                ? "Explore new destinations around the world with our tourist visa issuance service for more than 50 countries easily."
                : "استكشف وجهات جديدة حول العالم مع خدمة استخراج التأشيرات السياحية لأكثر من 50 دولة بكل سهولة.",
            features: isEn
                ? ["Complete file preparation", "Embassy appointment booking", "Application tracking", "Preliminary flight & hotel reservations"]
                : ["تجهيز الملف كاملاً", "حجز موعد السفارة", "متابعة الطلب", "حجوزات مبدئية للطيران والفندق"],
            delay: 0.1
        },
        {
            id: "umrah",
            title: isEn ? "Umrah Visa" : "تأشيرة عمرة",
            icon: <FileText className="w-8 h-8 text-gold" />,
            description: isEn
                ? "Issuance of electronic and paper Umrah visas with speed for pilgrims and visitors to the Holy Mosque."
                : "إصدار تأشيرات العمرة الإلكترونية والورقية بكل سرعة لمعتمري وزوار بيت الله الحرام.",
            features: isEn
                ? ["Instant issuance for electronic", "Multiple entry visas", "Validity up to 90 days", "Comprehensive medical insurance"]
                : ["إصدار فوري للإلكترونية", "تأشيرات متعددة الدخول", "صلاحية تصل لـ 90 يوماً", "تأمين طبي شامل"],
            delay: 0.2
        },
        {
            id: "medical",
            title: isEn ? "Medical Visa" : "تأشيرة علاجية",
            icon: <CheckCircle2 className="w-8 h-8 text-gold" />,
            description: isEn
                ? "We provide full support for patients to obtain medical visas while coordinating with hospitals abroad."
                : "نقدم الدعم الكامل للمرضى لاستخراج التأشيرات العلاجية مع التنسيق مع المستشفيات في الخارج.",
            features: isEn
                ? ["Medical report translation", "Medical appointment coordination", "Embassy priority", "Patient companions"]
                : ["ترجمة التقارير الطبية", "تنسيق المواعيد الطبية", "أولوية في السفارات", "مرافقين للمريض"],
            delay: 0.3
        },
        {
            id: "business",
            title: isEn ? "Business Visa" : "تأشيرة أعمال",
            icon: <CreditCard className="w-8 h-8 text-gold" />,
            description: isEn
                ? "Facilitating business people and investors in obtaining work visas to attend conferences and meetings."
                : "تسهيل حصول رجال الأعمال والمستثمرين على تأشيرات العمل لحضور المؤتمرات والاجتماعات.",
            features: isEn
                ? ["Ready business invitations", "Schengen business visas", "Fast processing", "Investor visa issuance"]
                : ["دعوات تجارية جاهزة", "تأشيرات شنغن للأعمال", "سرعة الإنجاز", "إصدار تأشيرة مستثمر"],
            delay: 0.4
        },
    ];

    const processSteps = [
        {
            step: "01",
            title: isEn ? "Document Collection" : "استلام المستندات",
            description: isEn
                ? "We receive your passport, personal photos, required documents and review and verify them."
                : "نقوم باستلام جواز السفر والصور الشخصية والمستندات المطلوبة ومراجعتها وتدقيقها.",
            icon: <FileText className="w-6 h-6 text-white" />
        },
        {
            step: "02",
            title: isEn ? "File Preparation" : "تجهيز الملف",
            description: isEn
                ? "Filling forms, translating documents, and preparing preliminary flight, hotel, and travel insurance bookings."
                : "تعبئة النماذج، ترجمة الوثائق، وتجهيز الحجوزات المبدئية للطيران والفنادق وتأمين السفر.",
            icon: <CheckCircle2 className="w-6 h-6 text-white" />
        },
        {
            step: "03",
            title: isEn ? "Appointment & Biometrics" : "حجز الموعد والبصمة",
            description: isEn
                ? "Scheduling an appointment at the nearest embassy and accompanying you for biometric submission if needed."
                : "تحديد تبويب الموعد في السفارة الأقرب إليك، ومرافقتك لتقديم البصمة إذا لزم الأمر.",
            icon: <Clock className="w-6 h-6 text-white" />
        },
        {
            step: "04",
            title: isEn ? "Visa Collection" : "استلام التأشيرة",
            description: isEn
                ? "Following up with the embassy and collecting your passport after visa issuance, ready for travel."
                : "متابعة الطلب مع السفارة واستلام الجواز بعد صدور التأشيرة وتسليمه لك جاهزاً للسفر.",
            icon: <Plane className="w-6 h-6 text-white" />
        }
    ];

    return (
        <div className="flex-1 w-full pb-20">
            {/* Hero Section */}
            <section className="bg-navy py-16 md:py-24 relative overflow-hidden">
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
                <div className="container mx-auto px-4 max-w-6xl relative z-10 text-center">
                    <motion.span
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-gold font-bold mb-4 block"
                    >
                        {isEn ? "Your Gateway to the World" : "بوابتك للعالم"}
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight"
                    >
                        {isEn ? <>Comprehensive <span className="text-gold">Visa</span> Services</> : <>خدمات <span className="text-gold">التأشيرات</span> الشاملة</>}
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-gray-300 max-w-2xl mx-auto text-lg md:text-xl leading-relaxed"
                    >
                        {isEn
                            ? "We save you time and effort, offering professional service to obtain all types of visas for any destination in the world easily and reliably."
                            : "نختصر عليك الوقت والجهد، ونقدم لك خدمة احترافية لاستخراج كافة أنواع التأشيرات لأي وجهة في العالم بكل سهولة وموثوقية."
                        }
                    </motion.p>
                </div>
            </section>

            {/* Types of Visas Section */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4 max-w-6xl">
                    <div className="text-center mb-16">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-3xl md:text-4xl font-bold text-navy mb-4"
                        >
                            {isEn ? "Types of Visas We Issue" : "أنواع التأشيرات التي نصدرها"}
                        </motion.h2>
                        <div className="w-24 h-1 bg-gold mx-auto rounded-full"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {visaTypes.map((visa, idx) => (
                            <motion.div
                                key={visa.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: visa.delay }}
                                viewport={{ once: true }}
                                className="bg-white border border-gray-100 rounded-3xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-2xl transition-all hover:-translate-y-2 group relative overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 rounded-full blur-3xl group-hover:bg-gold/10 transition-colors"></div>
                                <div className="relative z-10 flex flex-col h-full">
                                    <div className="w-16 h-16 bg-navy/5 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-gold/10 transition-transform duration-300">
                                        {visa.icon}
                                    </div>
                                    <h3 className="text-2xl font-bold text-navy mb-4 group-hover:text-gold transition-colors">{visa.title}</h3>
                                    <p className="text-gray-600 mb-6 leading-relaxed line-clamp-2">{visa.description}</p>

                                    <div className="space-y-3 mb-8 flex-1">
                                        {visa.features.map((feature, i) => (
                                            <div key={i} className="flex items-center gap-3">
                                                <div className="w-5 h-5 rounded-full bg-green/10 flex items-center justify-center shrink-0">
                                                    <CheckCircle2 className="w-3.5 h-3.5 text-green" />
                                                </div>
                                                <span className="text-sm font-medium text-gray-700">{feature}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <Link href={`/${lang}/contact`} className="inline-flex items-center gap-2 text-gold font-bold hover:text-navy transition-colors w-fit">
                                        {isEn ? "Apply Now" : "اطلب التأشيرة الآن"}
                                        <svg className={`w-5 h-5 ${isEn ? "" : "rotate-180"} group-hover:translate-x-1 transition-transform`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                        </svg>
                                    </Link>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose Us CTA */}
            <section className="py-20 bg-gray-50 border-t border-gray-100">
                <div className="container mx-auto px-4 max-w-6xl">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="bg-navy rounded-[3rem] p-8 md:p-16 relative overflow-hidden shadow-2xl"
                    >
                        <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-l from-gold/20 to-transparent mix-blend-overlay"></div>
                        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-gold rounded-full opacity-20 blur-3xl"></div>

                        <div className="grid md:grid-cols-2 gap-12 items-center relative z-10">
                            <div>
                                <span className="text-gold font-bold mb-4 block">
                                    {isEn ? "Why choose us for your visa?" : "لماذا تختارنا لاستخراج تأشيرتك؟"}
                                </span>
                                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                                    {isEn ? "We handle all the complex details and procedures." : "نتولى عنك كافة التفاصيل والإجراءات المعقدة"}
                                </h2>
                                <p className="text-gray-300 mb-8 leading-relaxed">
                                    {isEn
                                        ? "Our expert team is up-to-date with all embassy changes, minimizing rejection chances and speeding up issuance."
                                        : "فريقنا من الخبراء مطلع على كافة التحديثات المستمرة في متطلبات السفارات والقنصليات، مما يضمن تقليل احتمالية الرفض بشكل كبير وتسريع عملية الإصدار."
                                    }
                                </p>
                                <ul className="space-y-4 mb-8">
                                    <li className="flex items-center gap-3 text-white">
                                        <ShieldCheck className="text-gold w-6 h-6" /> {isEn ? "Certified document translation" : "ترجمة معتمدة للوثائق"}
                                    </li>
                                    <li className="flex items-center gap-3 text-white">
                                        <ShieldCheck className="text-gold w-6 h-6" /> {isEn ? "Confirmed preliminary flight & hotel bookings" : "حجوزات طيران وفنادق مؤكدة مبدئياً"}
                                    </li>
                                    <li className="flex items-center gap-3 text-white">
                                        <ShieldCheck className="text-gold w-6 h-6" /> {isEn ? "Accurate embassy form filling" : "تعبئة استمارات السفارة بدقة تامة"}
                                    </li>
                                </ul>
                                <Link
                                    href={`/${lang}/contact`}
                                    className="bg-gold hover:bg-gold-light text-white px-8 py-4 rounded-full font-bold text-lg inline-block transition-transform hover:scale-105 shadow-xl"
                                >
                                    {isEn ? "Contact a Visa Consultant" : "تواصل مع مستشار التأشيرات"}
                                </Link>
                            </div>

                            <div className="hidden md:block">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-4">
                                        <img src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=800&auto=format&fit=crop" alt="passports" className="w-full h-48 object-cover rounded-3xl" />
                                        <div className="bg-white p-6 rounded-3xl">
                                            <p className="text-4xl font-black text-navy mb-2">+50</p>
                                            <p className="text-gray-600 font-medium">{isEn ? "Embassies We Work With" : "سفارة نتعامل معها"}</p>
                                        </div>
                                    </div>
                                    <div className="space-y-4 pt-8">
                                        <div className="bg-gold p-6 rounded-3xl text-white shadow-xl shadow-gold/20">
                                            <p className="text-4xl font-black mb-2">98%</p>
                                            <p className="text-white/90 font-medium">{isEn ? "Visa Acceptance Rate" : "نسبة قبول التأشيرات"}</p>
                                        </div>
                                        <img src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=800&auto=format&fit=crop" alt="airplane" className="w-full h-48 object-cover rounded-3xl" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* How it works */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-4 max-w-6xl">
                    <div className="text-center mb-16">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-3xl md:text-4xl font-bold text-navy mb-4"
                        >
                            {isEn ? "Visa Application Steps" : "خطوات استخراج التأشيرة"}
                        </motion.h2>
                        <div className="w-24 h-1 bg-gold mx-auto rounded-full mb-6"></div>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            {isEn
                                ? "A simplified and clear process that guarantees you get your visa as quickly as possible."
                                : "عملية مبسطة وواضحة تضمن لك الحصول على تأشيرتك بأسرع وقت ممكن"
                            }
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {processSteps.map((step, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="relative group"
                            >
                                {index < processSteps.length - 1 && (
                                    <div className={`hidden lg:block absolute top-12 ${isEn ? '-right-4' : '-left-4'} w-full h-[2px] bg-gradient-to-l from-gold/50 to-transparent -z-10`} />
                                )}
                                <div className="bg-white border-2 border-gray-50 rounded-3xl p-8 hover:border-gold/30 transition-all duration-300 shadow-sm hover:shadow-xl hover:-translate-y-2 relative h-full">
                                    <div className="absolute top-4 left-4 text-7xl font-black text-gray-50 group-hover:text-gold/5 transition-colors select-none z-0">
                                        {step.step}
                                    </div>
                                    <div className="relative z-10">
                                        <div className="w-16 h-16 rounded-2xl bg-navy flex items-center justify-center shadow-lg shadow-navy/20 mb-6 group-hover:scale-110 group-hover:bg-gold transition-all duration-300">
                                            {step.icon}
                                        </div>
                                        <h3 className="text-xl font-bold text-navy mb-3">{step.title}</h3>
                                        <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    )
}
