"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { Twitter, Github, Linkedin, Cpu } from "lucide-react";

export default function Footer() {
    const { t } = useTranslation();
    return (
        <footer className="relative z-10 pt-24 pb-12 border-t border-white/5 bg-black/60 backdrop-blur-3xl overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-12 mb-20">
                    <div className="max-w-xl">
                        <div className="flex flex-col mb-6">
                            <span className="text-3xl font-display font-bold tracking-tighter text-white mb-1">
                                {t('header.title')}
                            </span>
                            <div className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-neon-blue shadow-[0_0_8px_rgba(0,240,255,0.8)]" />
                                <span className="text-[10px] text-neon-blue font-mono tracking-widest uppercase opacity-70">
                                    Autonomous AI Media Hub
                                </span>
                            </div>
                        </div>
                        <p className="text-gray-500 leading-relaxed text-sm max-w-md">
                            {t('footer.description')}
                        </p>
                    </div>

                    <div className="flex gap-5">
                        <a href="#" className="p-3 bg-white/5 rounded-2xl hover:bg-neon-blue hover:text-black transition-all border border-white/10 group">
                            <Twitter className="w-5 h-5 group-hover:scale-110 transition-transform" />
                        </a>
                        <a href="#" className="p-3 bg-white/5 rounded-2xl hover:bg-neon-purple hover:text-white transition-all border border-white/10 group">
                            <Github className="w-5 h-5 group-hover:scale-110 transition-transform" />
                        </a>
                    </div>
                </div>

                <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
                    <p className="text-gray-600 text-[10px] font-mono tracking-[0.2em] uppercase">
                        &copy; 2026 {t('header.title')}. {t('footer.copyright')}
                    </p>
                    <div className="flex items-center gap-6">
                        <div className="flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 ring-1 ring-white/5">
                            <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)] animate-pulse" />
                            <span className="text-[10px] font-mono text-gray-500 tracking-tighter uppercase font-bold">{t('footer.pipelineActive')}</span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
