"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Header({ dict, lang }: { dict: Record<string, string>, lang: string }) {
    const pathname = usePathname() || `/${lang}`;
    const isHome = pathname === `/${lang}` || pathname === `/${lang}/`;
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const switchLanguage = () => {
        const newLang = lang === 'ar' ? 'en' : 'ar';
        const purePath = pathname.replace(`/${lang}`, '') || '/';
        return `/${newLang}${purePath === '/' ? '' : purePath}`;
    };

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: dict.home, href: `/${lang}` },
        { name: dict.services, href: `/${lang}/services` },
        { name: dict.hajj, href: `/${lang}/hajj` },
        { name: dict.umrah, href: `/${lang}/umrah` },
        { name: dict.visas, href: `/${lang}/visas` },
        { name: dict.contact, href: `/${lang}/contact` },
    ];

    return (
        <header
            className={`fixed top-0 w-full z-50 transition-all duration-300 ease-in-out border-b ${isScrolled
                ? "bg-navy/95 backdrop-blur-md shadow-lg border-white/10 py-3"
                : (isHome ? "bg-transparent border-transparent py-5" : "bg-white border-gray-100 py-3 shadow-sm")
                }`}
        >
            <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
                <div className="flex items-center justify-between">
                    {/* Logo (Right side in RTL) */}
                    <Link href={`/${lang}`} className="flex items-center gap-2">
                        <div className="w-48 h-12 relative flex items-center">
                            <Image
                                src={lang === 'en' ? '/logoenglish.png' : '/brand-logo-v2.png'}
                                alt={dict.home || "وكالة مناسك الحج للسفر والسياحة"}
                                fill
                                className="object-contain"
                                priority
                            />
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className={`font-medium transition-colors ${isScrolled
                                    ? "text-gray-300 hover:text-gold"
                                    : (isHome ? "text-white/90 hover:text-gold" : "text-navy hover:text-gold")
                                    }`}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </nav>

                    {/* CTA Button & Language Switcher */}
                    <div className="hidden md:flex items-center gap-4">
                        <Link
                            href={switchLanguage()}
                            className={`text-sm font-bold px-3 py-1 rounded-full border transition-colors ${isScrolled
                                ? "border-gray-400 text-gray-400 hover:text-white hover:border-white"
                                : (isHome ? "border-white/50 text-white hover:border-white" : "border-navy/50 text-navy hover:text-gold hover:border-gold")
                                }`}
                        >
                            {lang === 'ar' ? 'EN' : 'عربي'}
                        </Link>

                        <Link
                            href={`/${lang}/contact`}
                            className="bg-gold hover:bg-gold-light text-white px-6 py-2 rounded-full font-medium transition-colors shadow-md hover:shadow-lg"
                        >
                            {dict.bookNow}
                        </Link>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button
                        className={`md:hidden p-2 transition-colors ${isScrolled ? "text-white" : (isHome ? "text-white" : "text-navy")}`}
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="md:hidden absolute top-full left-0 w-full px-4 pt-2"
                    >
                        <div className="bg-white rounded-2xl p-4 shadow-xl border border-gray-100 flex flex-col gap-4">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className="text-navy hover:text-gold font-medium py-2 border-b border-gray-50 last:border-0"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <Link
                                href={switchLanguage()}
                                className="text-navy font-bold text-center py-2 border-b border-gray-50"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                {lang === 'ar' ? 'English' : 'عربي'}
                            </Link>

                            <Link
                                href={`/${lang}/contact`}
                                className="bg-gold text-white text-center py-3 rounded-xl font-medium mt-2"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                {dict.bookNow}
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
