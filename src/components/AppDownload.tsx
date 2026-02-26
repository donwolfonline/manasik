"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, Home, Map, MessageCircle, Plane, Building2, Navigation } from "lucide-react";

const AppleLogo = () => (
    <svg className="w-8 h-8 fill-current" viewBox="0 0 384 512">
        <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
    </svg>
);

const PlayLogo = () => (
    <svg className="w-7 h-7 fill-current" viewBox="0 0 512 512">
        <path d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1zM47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0zm425.2 225.6l-58.9-34.1-65.7 64.5 65.7 64.5 60.1-34.1c18-14.3 18-46.5-1.2-60.8zM104.6 499l280.8-161.2-60.1-60.1L104.6 499z" />
    </svg>
);

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function AppDownload({ lang, dict }: { lang: string, dict: any }) {
    const isEn = lang === 'en';
    const t = dict;

    // App Interactivity State
    const [activeTab, setActiveTab] = useState<'home' | 'map' | 'support'>('home');

    const features = [
        t.feature_1,
        t.feature_2,
        t.feature_3
    ];

    // Inner App UI Components based on state
    const renderScreen = () => {
        switch (activeTab) {
            case 'home':
                return (
                    <motion.div
                        key="home"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        className="w-full h-full flex flex-col"
                    >
                        <div className="flex justify-between items-center mb-6">
                            <div>
                                <p className="text-[#aeb5c0] text-xs mb-1">{isEn ? 'Welcome back,' : 'مرحباً بك،'}</p>
                                <h4 className="text-white font-bold text-lg">Ahmed M.</h4>
                            </div>
                            <div className="w-10 h-10 bg-[#2a3441] rounded-full flex items-center justify-center border border-[#3e4859]">
                                <span className="text-sm">🕋</span>
                            </div>
                        </div>

                        {/* Booking Card */}
                        <div className="w-full bg-gradient-to-br from-[#c59c47] to-[#a37d32] rounded-2xl p-4 shadow-lg mb-6 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/4"></div>
                            <div className="relative z-10 flex justify-between items-start mb-4">
                                <div>
                                    <p className="text-white/80 text-xs font-medium mb-1">{isEn ? 'Next Journey' : 'الرحلة القادمة'}</p>
                                    <h5 className="text-white font-bold text-lg leading-tight">{isEn ? 'Premium VIP Umrah' : 'عمرة VIP المميزة'}</h5>
                                </div>
                                <div className="bg-white/20 px-2 py-1 rounded text-[10px] text-white font-bold backdrop-blur-sm">
                                    {isEn ? '12 Days Left' : 'متبقي 12 يوم'}
                                </div>
                            </div>
                            <div className="relative z-10 flex gap-2">
                                <div className="flex-1 bg-black/20 rounded-lg p-2 backdrop-blur-sm">
                                    <p className="text-white/60 text-[10px]">{isEn ? 'Flight' : 'الطيران'}</p>
                                    <p className="text-white font-bold text-xs mt-0.5">SV 432</p>
                                </div>
                                <div className="flex-1 bg-black/20 rounded-lg p-2 backdrop-blur-sm">
                                    <p className="text-white/60 text-[10px]">{isEn ? 'Makkah Hotel' : 'فندق مكة'}</p>
                                    <p className="text-white font-bold text-xs mt-0.5 truncate">Swissôtel</p>
                                </div>
                            </div>
                        </div>

                        {/* Quick Actions */}
                        <h5 className="text-white font-bold text-sm mb-3">{isEn ? 'Quick Access' : 'وصول سريع'}</h5>
                        <div className="grid grid-cols-2 gap-3 mb-auto">
                            <div className="bg-[#2a3441] rounded-xl p-3 flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-[#344050] transition-colors">
                                <Plane className="w-5 h-5 text-[#c59c47]" />
                                <span className="text-xs text-[#aeb5c0]">{isEn ? 'Tickets' : 'التذاكر'}</span>
                            </div>
                            <div className="bg-[#2a3441] rounded-xl p-3 flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-[#344050] transition-colors">
                                <Building2 className="w-5 h-5 text-[#c59c47]" />
                                <span className="text-xs text-[#aeb5c0]">{isEn ? 'Hotels' : 'الفنادق'}</span>
                            </div>
                        </div>
                    </motion.div>
                );
            case 'map':
                return (
                    <motion.div
                        key="map"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        className="w-full h-full flex flex-col"
                    >
                        <h4 className="text-white font-bold text-lg mb-4">{isEn ? 'Live Tracking' : 'التتبع الحي'}</h4>

                        {/* Mock Map Area */}
                        <div className="flex-1 w-full bg-[#2a3441] rounded-2xl relative overflow-hidden mb-4 border border-[#3e4859]">
                            {/* Grid lines */}
                            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSA0MCAwIEwgMCAwIDAgNDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjA1KSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')]"></div>

                            {/* Route Line */}
                            <svg className="absolute inset-0 w-full h-full z-10" viewBox="0 0 100 100" preserveAspectRatio="none">
                                <motion.path
                                    initial={{ pathLength: 0 }}
                                    animate={{ pathLength: 1 }}
                                    transition={{ duration: 2, ease: "easeInOut" }}
                                    d="M 20,80 Q 50,50 80,20"
                                    fill="none"
                                    stroke="#c59c47"
                                    strokeWidth="2"
                                    strokeDasharray="4 4"
                                />
                            </svg>

                            {/* Pins */}
                            <motion.div
                                initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.5 }}
                                className="absolute bottom-[10%] left-[10%] w-3 h-3 bg-[#c59c47] rounded-full shadow-[0_0_10px_#c59c47] z-20"
                            ></motion.div>
                            <motion.div
                                initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.5 }}
                                className="absolute top-[10%] right-[10%] w-4 h-4 bg-green-500 rounded-full shadow-[0_0_10px_#22c55e] z-20 flex items-center justify-center"
                            >
                                <div className="w-2 h-2 bg-white rounded-full"></div>
                            </motion.div>

                            {/* Floating Stats */}
                            <div className="absolute bottom-3 left-3 right-3 bg-[#1a2332]/80 backdrop-blur-md rounded-xl p-3 border border-white/5 z-30">
                                <p className="text-[#aeb5c0] text-[10px] mb-1">{isEn ? 'Current Step' : 'المرحلة الحالية'}</p>
                                <div className="flex justify-between items-center">
                                    <h5 className="text-white font-bold text-sm">Jeddah Airport -&gt; Makkah</h5>
                                    <div className="w-6 h-6 bg-[#c59c47]/20 rounded-full flex items-center justify-center">
                                        <Navigation className="w-3 h-3 text-[#c59c47] rotate-45" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                );
            case 'support':
                return (
                    <motion.div
                        key="support"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        className="w-full h-full flex flex-col"
                    >
                        <h4 className="text-white font-bold text-lg mb-4">{isEn ? 'In-App Support' : 'الدعم عبر التطبيق'}</h4>

                        <div className="flex-1 overflow-hidden flex flex-col gap-3">
                            <div className="w-3/4 bg-[#2a3441] self-start rounded-2xl rounded-tl-sm p-3 border border-[#3e4859]">
                                <p className="text-white text-xs leading-relaxed">
                                    {isEn ? 'Peace be upon you! How can we assist with your Umrah journey today?' : 'السلام عليكم! كيف يمكننا مساعدتك في رحلة العمرة اليوم؟'}
                                </p>
                                <span className="text-[#aeb5c0] text-[9px] block mt-1">10:42 AM</span>
                            </div>

                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5 }}
                                className="w-3/4 bg-[#c59c47] self-end rounded-2xl rounded-tr-sm p-3 shadow-lg"
                            >
                                <p className="text-white text-xs leading-relaxed">
                                    {isEn ? 'What time is the bus leaving for Makkah?' : 'متى يغادر الباص إلى مكة؟'}
                                </p>
                                <span className="text-white/70 text-[9px] block text-right mt-1">10:45 AM</span>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 1 }}
                                className="mt-auto bg-[#2a3441] rounded-full p-2 flex items-center gap-2 border border-[#3e4859]"
                            >
                                <div className="w-6 h-6 bg-white/5 rounded-full flex items-center justify-center">
                                    <span className="text-[10px]">📎</span>
                                </div>
                                <div className="flex-1 h-4 bg-white/5 rounded-full"></div>
                                <div className="w-6 h-6 bg-[#c59c47] rounded-full flex items-center justify-center">
                                    <Navigation className="w-3 h-3 text-white rotate-90" />
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                );
        }
    };

    return (
        <section className="py-24 bg-white relative overflow-hidden">
            <div className="container mx-auto px-4 max-w-6xl relative z-10">
                <div className="flex flex-col-reverse lg:flex-row items-center gap-16 lg:gap-24">

                    {/* Text Content */}
                    <div className="w-full lg:w-1/2">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="inline-block px-5 py-2 bg-gray-100 text-gray-600 font-bold rounded-full mb-6"
                        >
                            {t.badge}
                        </motion.div>

                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight"
                        >
                            {t.title}
                        </motion.h2>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="text-gray-500 text-lg mb-10 leading-relaxed max-w-lg"
                        >
                            {t.subtitle}
                        </motion.p>

                        <div className="space-y-4 mb-12">
                            {features.map((feature, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, x: isEn ? -20 : 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.3 + (idx * 0.1) }}
                                    className="flex items-center gap-3 text-gray-700 font-medium text-lg"
                                >
                                    <CheckCircle className="w-6 h-6 text-[#c59c47] shrink-0" strokeWidth={1.5} />
                                    <span>{feature}</span>
                                </motion.div>
                            ))}
                        </div>

                        {/* Store Buttons */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.6 }}
                            className="flex flex-col sm:flex-row gap-4"
                        >
                            <button className="flex items-center justify-center gap-4 bg-[#5a6472] text-white px-8 py-4 rounded-2xl hover:bg-navy transition-all w-full sm:w-auto opacity-90 group cursor-default">
                                <AppleLogo />
                                <div className="text-left rtl:text-right">
                                    <div className="text-[10px] uppercase opacity-80 tracking-wide">{t.apple_store}</div>
                                    <div className="font-bold text-lg">App Store</div>
                                </div>
                            </button>
                            <button className="flex items-center justify-center gap-4 bg-[#5a6472] text-white px-8 py-4 rounded-2xl hover:bg-navy transition-all w-full sm:w-auto opacity-90 group cursor-default">
                                <PlayLogo />
                                <div className="text-left rtl:text-right">
                                    <div className="text-[10px] uppercase opacity-80 tracking-wide">{t.google_play}</div>
                                    <div className="font-bold text-lg">Google Play</div>
                                </div>
                            </button>
                        </motion.div>
                    </div>

                    {/* Interactive iPhone Mockup */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 30 }}
                        whileInView={{ opacity: 1, scale: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="w-full lg:w-1/2 flex justify-center lg:justify-end relative group"
                    >
                        {/* Instructional Tooltip */}
                        <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-navy text-white text-xs font-bold px-4 py-2 rounded-full shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50 animate-bounce">
                            {isEn ? '👆 Click tabs to interact!' : '👆 انقر للتفاعل!'}
                        </div>

                        {/* Phone Container */}
                        <div className="relative w-[320px] h-[660px] bg-[#1a2332] rounded-[3.5rem] border-[6px] border-gray-900 shadow-2xl overflow-hidden z-10 transition-transform duration-500">
                            {/* iPhone notch */}
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-7 bg-gray-900 rounded-b-3xl z-30"></div>

                            {/* Inner Screen Layout */}
                            <div className="absolute inset-0 pt-16 px-5 pb-5 flex flex-col bg-[#1a2332]">

                                {/* Screen Content Area */}
                                <div className="flex-1 relative overflow-hidden">
                                    <AnimatePresence mode="wait">
                                        {renderScreen()}
                                    </AnimatePresence>
                                </div>

                                {/* Bottom Tab Bar */}
                                <div className="h-16 bg-[#2a3441] rounded-2xl mt-4 flex justify-around items-center px-2 border border-[#3e4859] relative z-20 shadow-[0_-5px_20px_rgba(0,0,0,0.2)]">
                                    <button
                                        onClick={() => setActiveTab('home')}
                                        className={`flex flex-col items-center justify-center w-16 h-full transition-colors ${activeTab === 'home' ? 'text-[#c59c47]' : 'text-[#aeb5c0] hover:text-white'}`}
                                    >
                                        <Home className="w-5 h-5 mb-1" />
                                        <span className="text-[9px] font-bold">{isEn ? 'Home' : 'الرئيسية'}</span>
                                    </button>
                                    <button
                                        onClick={() => setActiveTab('map')}
                                        className={`flex flex-col items-center justify-center w-16 h-full transition-colors ${activeTab === 'map' ? 'text-[#c59c47]' : 'text-[#aeb5c0] hover:text-white'}`}
                                    >
                                        <Map className="w-5 h-5 mb-1" />
                                        <span className="text-[9px] font-bold">{isEn ? 'Map' : 'الخريطة'}</span>
                                    </button>
                                    <button
                                        onClick={() => setActiveTab('support')}
                                        className={`flex flex-col items-center justify-center w-16 h-full transition-colors ${activeTab === 'support' ? 'text-[#c59c47]' : 'text-[#aeb5c0] hover:text-white'}`}
                                    >
                                        <MessageCircle className="w-5 h-5 mb-1" />
                                        <span className="text-[9px] font-bold">{isEn ? 'Support' : 'الدعم'}</span>
                                    </button>
                                </div>

                                {/* iOS Home Indicator */}
                                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1/3 h-1 bg-white/20 rounded-full z-30"></div>
                            </div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
