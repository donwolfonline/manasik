"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

export default function Testimonials({ lang = "ar" }: { lang?: string }) {
    const isEn = lang === "en";

    const testimonials = isEn ? [
        {
            id: 1,
            name: "Ahmed Abdullah",
            role: "Hajj Pilgrim 1444 AH",
            text: "An unforgettable experience, the organization was wonderful and the services exceeded expectations. The team's attention to the smallest details made our trip easy and very comfortable.",
            rating: 5,
        },
        {
            id: 2,
            name: "Fatima Abdulrahman",
            role: "Umrah Pilgrim",
            text: "I thank Manasik Al-Hajj Agency for their sincerity and professionalism. The hotels were very close to the Haram and the reception was of the highest quality.",
            rating: 5,
        },
        {
            id: 3,
            name: "Mohammed Al-Yousef",
            role: "Family Umrah Program",
            text: "The agency's role was immense in facilitating my mother's Umrah. They provided wheelchairs and professional companions. Very happy with the service.",
            rating: 5,
        },
    ] : [
        {
            id: 1,
            name: "أحمد عبدالله",
            role: "حاج لعام 1444هـ",
            text: "تجربة لا تُنسى، التنظيم كان رائعاً والخدمات فاقت التوقعات. اهتمام الفريق بأدق التفاصيل جعل رحلتنا ميسرة ومريحة جداً.",
            rating: 5,
        },
        {
            id: 2,
            name: "فاطمة عبدالرحمن",
            role: "معتمرة",
            text: "أشكر وكالة مناسك الحج على صدقهم واحترافيتهم. الفنادق كانت قريبة جداً من الحرم والاستقبال كان في مستوى راقٍ وعالي الجودة.",
            rating: 5,
        },
        {
            id: 3,
            name: "محمد اليوسف",
            role: "برنامج العمرة العائلية",
            text: "فضل الوكالة كان كبيراً بعد الله في تيسير عمرة الوالدة، وفروا لنا كراسي متحركة ومرافقين محترفين. سعيد جداً بالتعامل معكم.",
            rating: 5,
        },
    ];

    return (
        <section className="py-24 bg-gray-50 relative overflow-hidden">
            <div className="container mx-auto px-4 max-w-6xl">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-bold text-navy mb-4"
                    >
                        {isEn ? <>What Our <span className="text-gold">Clients Say</span></> : <>ماذا يقول <span className="text-gold">عملاؤنا</span></>}
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-gray-600 max-w-2xl mx-auto text-lg"
                    >
                        {isEn
                            ? "We are proud of the trust of thousands of pilgrims who chose us as partners for their spiritual journey."
                            : "نفخر بثقة ألوف الحجاج والمعتمرين الذين اختارونا شركاء لرحلتهم الإيمانية."
                        }
                    </motion.p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={testimonial.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.15 }}
                            className="bg-white rounded-3xl p-8 shadow-md border border-gray-100 relative"
                        >
                            <Quote className="absolute top-6 right-6 w-12 h-12 text-gold/10" />

                            <div className="flex gap-1 mb-6">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                    <Star key={i} className="w-5 h-5 fill-gold text-gold" />
                                ))}
                            </div>

                            <p className="text-gray-600 leading-relaxed mb-8 italic">
                                &quot;{testimonial.text}&quot;
                            </p>

                            <div className="flex items-center gap-4 mt-auto">
                                <div className="w-12 h-12 rounded-full bg-navy/5 flex items-center justify-center text-navy font-bold text-xl">
                                    {testimonial.name.charAt(0)}
                                </div>
                                <div>
                                    <h4 className="font-bold text-navy">{testimonial.name}</h4>
                                    <p className="text-gray-500 text-sm">{testimonial.role}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
