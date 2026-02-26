"use client";

import { motion } from "framer-motion";
import { Plane, Building, FileText, HeartHandshake } from "lucide-react";

export default function Services({ lang = "ar" }: { lang?: string }) {
    const isEn = lang === "en";

    const services = isEn ? [
        {
            id: 1,
            title: "Hajj & Umrah",
            description: "Organizing comprehensive trips for the guests of God, facilitating all procedures and services to ensure the performance of rituals with ease and peace of mind.",
            icon: <HeartHandshake className="w-8 h-8 text-gold" />,
            delay: 0.1,
        },
        {
            id: 2,
            title: "Ticket Reservations",
            description: "Providing ticket reservations (air and sea) to the best destinations at competitive prices.",
            icon: <Plane className="w-8 h-8 text-gold" />,
            delay: 0.2,
        },
        {
            id: 3,
            title: "Visas & Processing",
            description: "Processing family visit procedures, obtaining work visas, and issuing tourist visas for various countries worldwide.",
            icon: <FileText className="w-8 h-8 text-gold" />,
            delay: 0.3,
        },
        {
            id: 4,
            title: "Specialized Services",
            description: "Providing consultations and opportunities to apply for scholarships abroad, and coordinating medical trips to the best certified destinations.",
            icon: <Building className="w-8 h-8 text-gold" />,
            delay: 0.4,
        },
    ] : [
        {
            id: 1,
            title: "الحج والعمرة",
            description: "تنظيم رحلات متكاملة لضيوف الرحمن، وتسهيل كافة الإجراءات والخدمات لضمان أداء المناسك بكل يسر وطمأنينة.",
            icon: <HeartHandshake className="w-8 h-8 text-gold" />,
            delay: 0.1,
        },
        {
            id: 2,
            title: "حجوزات التذاكر",
            description: "توفير حجوزات تذاكر (طيران وبحر) لأفضل الوجهات وبأسعار تنافسية.",
            icon: <Plane className="w-8 h-8 text-gold" />,
            delay: 0.2,
        },
        {
            id: 3,
            title: "التأشيرات وتخليص المعاملات",
            description: "تخليص وإنجاز إجراءات الزيارات العائلية، استخراج تأشيرات العمل، وإصدار التأشيرات السياحية لمختلف دول العالم.",
            icon: <FileText className="w-8 h-8 text-gold" />,
            delay: 0.3,
        },
        {
            id: 4,
            title: "خدمات متخصصة",
            description: "تقديم استشارات وفرص للتقديم على المنح الدراسية في الخارج، وتنسيق وتسهيل رحلات العلاج في أفضل الوجهات الطبية المعتمدة.",
            icon: <Building className="w-8 h-8 text-gold" />,
            delay: 0.4,
        },
    ];

    return (
        <section id="services" className="py-24 bg-gray-50 relative">
            <div className="container mx-auto px-4 max-w-6xl">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-bold text-navy mb-4"
                    >
                        {isEn ? <>Our <span className="text-gold">Featured</span> Services</> : <>خدماتنا <span className="text-gold">المميزة</span></>}
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-gray-600 max-w-2xl mx-auto text-lg"
                    >
                        {isEn
                            ? "We strive to provide comprehensive and integrated services to ensure your comfort and peace of mind during the performance of rituals."
                            : "نحرص على تقديم خدمات شاملة ومتكاملة لضمان راحتكم وطمأنينتكم خلال أداء المناسك."
                        }
                    </motion.p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {services.map((service) => (
                        <motion.div
                            key={service.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: service.delay }}
                            className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-shadow border border-gray-100 group"
                        >
                            <div className="w-16 h-16 bg-gold/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-gold transition-colors">
                                <div className="group-hover:text-white transition-colors">
                                    {service.icon}
                                </div>
                            </div>
                            <h3 className="text-xl font-bold text-navy mb-3">{service.title}</h3>
                            <p className="text-gray-600 leading-relaxed text-sm">
                                {service.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
