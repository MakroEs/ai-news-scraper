"use client";

import { useState, useMemo, useEffect, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, Globe, Zap, Brain, Cpu, Rocket, Shield, Scale, Microscope, AppWindow } from "lucide-react";
import { useTranslation } from "react-i18next";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { AICategory, getAllNews, getCategory, matchesSearch } from "@/lib/newsData";

export default function NavClient() {
    const { t, i18n } = useTranslation();
    const router = useRouter();
    const searchParams = useSearchParams();

    const searchQuery = searchParams.get("q") || "";
    const [localSearch, setLocalSearch] = useState(searchQuery);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        const params = new URLSearchParams(searchParams);
        if (localSearch) {
            params.set("q", localSearch);
        } else {
            params.delete("q");
        }
        router.push(`/?${params.toString()}`, { scroll: false });
    };

    const toggleLanguage = () => {
        const nextLang = i18n.language === "tr" ? "en" : "tr";
        i18n.changeLanguage(nextLang);
    };

    return (
        <div className="flex items-center justify-between gap-8 w-full relative">
            {/* Left: Branding */}
            <Link href="/" className="flex items-center gap-2 group shrink-0">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center p-1 shadow-[0_0_15px_rgba(0,240,255,0.3)] group-hover:shadow-[0_0_25px_rgba(0,240,255,0.5)] transition-all">
                    <Zap className="w-5 h-5 text-white fill-current" />
                </div>
                <div className="flex flex-col">
                    <span className="text-xl md:text-2xl font-display font-bold tracking-tighter text-white group-hover:text-neon-cyan transition-colors leading-none">
                        {t('header.title')}
                    </span>
                    <span className="text-[10px] text-gray-500 font-mono tracking-widest uppercase opacity-70 mt-1">
                        {t('header.tagline')}
                    </span>
                </div>
            </Link>

            {/* Right: Actions */}
            <div className="flex items-center gap-4 shrink-0">
                <form onSubmit={handleSearch} className="relative hidden sm:block">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
                    <input
                        type="text"
                        placeholder={t('header.searchPlaceholder')}
                        className="bg-white/5 border border-white/10 rounded-full py-2 pl-9 pr-4 text-xs text-white focus:outline-none focus:border-neon-blue/50 w-32 md:w-48 focus:w-64 transition-all duration-500"
                        value={localSearch}
                        onChange={(e) => setLocalSearch(e.target.value)}
                    />
                </form>

                <button
                    onClick={toggleLanguage}
                    className="flex items-center gap-2 text-[10px] font-bold text-gray-300 hover:text-white transition-all border border-white/10 px-3 py-2 rounded-xl bg-white/5 group min-w-[65px] justify-center"
                >
                    <Globe className="w-3.5 h-3.5 text-neon-purple group-hover:rotate-12 transition-transform" />
                    {i18n.language.toUpperCase()}
                </button>
            </div>
        </div>
    );
}
