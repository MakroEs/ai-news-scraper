"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

import { useTranslation } from "react-i18next";

export default function Hero() {
    const { t } = useTranslation();
    return (
        <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
            {/* Abstract Glowing Center (The "Brain" Placeholder) */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-[500px] h-[500px] bg-neon-purple/20 rounded-full blur-[100px] animate-pulse-slow" />
                <div className="absolute w-[300px] h-[300px] bg-neon-blue/20 rounded-full blur-[80px]" />
            </div>

            <div className="container relative z-10 mx-auto px-4 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="inline-flex items-center gap-2 px-3 py-1 mb-8 rounded-full bg-neon-cyan/10 border border-neon-cyan/20"
                >
                    <div className="w-2 h-2 rounded-full bg-neon-cyan animate-pulse" />
                    <span className="text-[10px] md:text-xs font-mono text-neon-cyan tracking-widest uppercase">
                        {t('hero.badge')}
                    </span>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="font-display font-bold text-5xl md:text-7xl lg:text-9xl tracking-tighter text-white mb-6"
                >
                    {t('hero.titlePrefix')} <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple text-glow">{t('hero.titleSuffix')}</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="max-w-2xl mx-auto text-lg md:text-xl text-gray-400 mb-10 leading-relaxed"
                >
                    {t('hero.description')}
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="flex flex-col md:flex-row items-center justify-center gap-4"
                >
                    <button
                        onClick={() => document.getElementById('news-content')?.scrollIntoView({ behavior: 'smooth' })}
                        className="px-8 py-4 bg-neon-blue text-black font-bold rounded-full hover:bg-neon-cyan transition-colors duration-300 flex items-center gap-2 group"
                    >
                        {t('hero.startReading')}
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                </motion.div>
            </div>
        </section>
    );
}
