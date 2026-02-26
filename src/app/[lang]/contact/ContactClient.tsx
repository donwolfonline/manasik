"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin } from "lucide-react";
import React from 'react';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function ContactClient({ lang, dict }: { lang: string, dict: any }) {
    const isEn = lang === 'en';
    const t = dict.contact_page; // Assuming dictionary will be updated, or using fallback if not fully populated

    return (
        <div className="flex-1 w-full pb-20">
            {/* Hero Section */}
            <section className="bg-navy py-16 px-4 relative overflow-hidden">
                <div className="absolute inset-0 z-0 opacity-10 mix-blend-overlay">
                    <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
                        <defs>
                            <pattern id="contact-pattern" width="40" height="40" patternUnits="userSpaceOnUse">
                                <circle cx="20" cy="20" r="2" fill="#fff" />
                            </pattern>
                        </defs>
                        <rect width="100%" height="100%" fill="url(#contact-pattern)" />
                    </svg>
                </div>
                <div className="container mx-auto max-w-6xl text-center relative z-10">
                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-bold text-white mb-6"
                    >
                        {isEn ? <>Contact <span className="text-gold">Us</span></> : <>تواصل <span className="text-gold">معنا</span></>}
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-gray-300 max-w-2xl mx-auto text-lg leading-relaxed"
                    >
                        {isEn
                            ? "We are happy to serve you and answer all your inquiries around the clock. Manasik Al-Hajj Agency — your constant companion on every journey."
                            : "نسعد بخدمتكم والإجابة على كافة استفساراتكم على مدار الساعة. وكالة مناسك الحج.. رفيقك الدائم في كل رحلة."
                        }
                    </motion.p>
                </div>
            </section>

            <section className="py-20 flex-grow relative z-10 -mt-10">
                <div className="container mx-auto max-w-6xl px-4">
                    <div className="grid lg:grid-cols-2 gap-12">

                        {/* Contact Info Cards */}
                        <div className="space-y-6">
                            <motion.h2
                                initial={{ opacity: 0, x: isEn ? -20 : 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="text-3xl font-bold text-navy mb-8 mt-10 lg:mt-0"
                            >
                                {isEn ? "Direct Contact Information" : "معلومات التواصل المباشر"}
                            </motion.h2>

                            {[
                                {
                                    icon: <Phone className="w-8 h-8 text-gold" />,
                                    title: isEn ? "Phone Numbers (24/7)" : "أرقام الهواتف (24/7)",
                                    content: (
                                        <div className="text-gray-600 space-y-2 text-lg font-medium" dir="ltr">
                                            <a href="tel:0555382537" className="block hover:text-gold transition-colors">0555382537</a>
                                            <a href="tel:0912519957" className="block hover:text-gold transition-colors">0912519957</a>
                                            <a href="tel:0111177618" className="block hover:text-gold transition-colors">0111177618</a>
                                        </div>
                                    ),
                                    delay: 0.1
                                },
                                {
                                    icon: <Mail className="w-8 h-8 text-gold" />,
                                    title: isEn ? "Email" : "البريد الإلكتروني",
                                    content: (
                                        <a href="mailto:mnassk24@gmail.com" className="text-gray-600 block hover:text-gold transition-colors text-lg" dir="ltr">
                                            mnassk24@gmail.com
                                        </a>
                                    ),
                                    delay: 0.2
                                },
                                {
                                    icon: <MapPin className="w-8 h-8 text-gold" />,
                                    title: isEn ? "Address" : "العنوان",
                                    content: (
                                        <p className="text-gray-600 text-lg leading-relaxed">
                                            {isEn ? "Kingdom of Saudi Arabia, Makkah Al-Mukarramah." : "المملكة العربية السعودية، مكة المكرمة."}
                                        </p>
                                    ),
                                    delay: 0.3
                                }
                            ].map((info, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: info.delay }}
                                    viewport={{ once: true }}
                                    whileHover={{ scale: 1.02 }}
                                    className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 flex items-start gap-6 hover:shadow-xl hover:border-gold/30 transition-all cursor-pointer group"
                                >
                                    <div className="w-16 h-16 rounded-2xl bg-gold/10 flex items-center justify-center shrink-0 group-hover:bg-gold transition-colors">
                                        {React.cloneElement(info.icon, { className: "w-8 h-8 text-gold group-hover:text-white transition-colors" })}
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-navy mb-2 group-hover:text-gold transition-colors">
                                            {info.title}
                                        </h3>
                                        {info.content}
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Contact Form */}
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl border border-gray-100 relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 rounded-full blur-3xl"></div>
                            <h2 className="text-3xl font-bold text-navy mb-8 relative z-10">
                                {isEn ? "Send Your Inquiry" : "أرسل استفسارك"}
                            </h2>
                            <form className="space-y-6 relative z-10">
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-navy font-bold mb-2">{isEn ? "Full Name" : "الاسم الكريم"}</label>
                                        <input type="text" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 focus:bg-white transition-all shadow-sm" placeholder={isEn ? "John Smith" : "محمد صالح"} />
                                    </div>
                                    <div>
                                        <label className="block text-navy font-bold mb-2">{isEn ? "Phone Number" : "رقم الجوال"}</label>
                                        <input type="tel" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 focus:bg-white transition-all shadow-sm" placeholder={isEn ? "+1 (555) 000-0000" : "05xxxxxxxx"} dir={isEn ? "ltr" : "rtl"} />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-navy font-bold mb-2">{isEn ? "Service Required" : "نوع الخدمة المطلوبة"}</label>
                                    <select className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 focus:bg-white transition-all shadow-sm appearance-none">
                                        <option>{isEn ? "General Inquiry" : "استفسار عام"}</option>
                                        <option>{isEn ? "Hajj Package Booking" : "حجز باقة حج"}</option>
                                        <option>{isEn ? "Umrah Offers" : "عروض عمرة"}</option>
                                        <option>{isEn ? "Visas & Visit" : "تأشيرات وزيارة"}</option>
                                        <option>{isEn ? "Flight Tickets" : "تذاكر طيران"}</option>
                                        <option>{isEn ? "Scholarships & Medical Tourism" : "منح دراسية وعلاج بالخارج"}</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-navy font-bold mb-2">{isEn ? "Message" : "الرسالة"}</label>
                                    <textarea rows={4} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 focus:bg-white transition-all shadow-sm resize-none" placeholder={isEn ? "Type your inquiry here..." : "اكتب استفسارك هنا..."}></textarea>
                                </div>

                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    type="button"
                                    className="w-full bg-gradient-to-r from-gold to-gold-light text-white font-bold py-4 rounded-xl shadow-lg shadow-gold/30 transition-all text-lg"
                                >
                                    {isEn ? "Send Request" : "إرسال الطلب"}
                                </motion.button>
                            </form>
                        </motion.div>

                    </div>
                </div>
            </section>
        </div>
    );
}
