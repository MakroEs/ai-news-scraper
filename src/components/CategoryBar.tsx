"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";
import { Zap, Brain, Globe, Cpu, Rocket, Shield, Scale, Microscope, AppWindow, ChevronDown, ChevronUp } from "lucide-react";
import { AICategory } from "@/lib/newsData";
import { useState } from "react";

export default function CategoryBar() {
    const { t } = useTranslation();
    const router = useRouter();
    const searchParams = useSearchParams();
    const [isExpanded, setIsExpanded] = useState(false);

    const currentCategory = (searchParams.get("cat") || 'All') as AICategory | 'All';

    const categories = [
        { id: 'All', key: 'All', icon: Zap, color: 'text-white' },
        { id: 'Yapay Zekâ', key: 'Yapay Zekâ', icon: Brain, color: 'text-neon-blue' },
        { id: 'Ürün & Platformlar', key: 'Ürün & Platformlar', icon: Globe, color: 'text-neon-cyan' },
        { id: 'Donanım & Çipler', key: 'Donanım & Çipler', icon: Cpu, color: 'text-neon-purple' },
        { id: 'Start-up & Yatırım', key: 'Start-up & Yatırım', icon: Rocket, color: 'text-green-400' },
        { id: 'Güvenlik & Gizlilik', key: 'Güvenlik & Gizlilik', icon: Shield, color: 'text-red-400' },
        { id: 'Regülasyon & Politika', key: 'Regülasyon & Politika', icon: Scale, color: 'text-amber-400' },
        { id: 'Araştırma & Bilim', key: 'Araştırma & Bilim', icon: Microscope, color: 'text-indigo-400' },
        { id: 'Uygulamalar', key: 'Uygulamalar', icon: AppWindow, color: 'text-pink-400' },
        { id: 'Türkiye Gündemi', key: 'Türkiye Gündemi', icon: Zap, color: 'text-red-500' },
    ];

    const visibleCategories = isExpanded ? categories : categories.slice(0, 5);

    const handleCategoryClick = (id: string) => {
        const params = new URLSearchParams(searchParams);
        if (id === 'All') {
            params.delete('cat');
        } else {
            params.set('cat', id);
        }
        router.push(`/?${params.toString()}`, { scroll: false });
    };

    return (
        <div className="w-full bg-black/40 border-b border-white/5 backdrop-blur-md sticky top-[64px] md:top-[80px] z-30 transition-all duration-300">
            <div className="container mx-auto px-4 py-4 md:py-6">
                <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3 w-full max-w-full">
                    {visibleCategories.map((cat, idx) => {
                        const Icon = cat.icon;
                        const isActive = currentCategory === cat.id;
                        const label = t(`categories.${cat.key}`);
                        return (
                            <button
                                key={`cat-${cat.id}-${idx}`}
                                onClick={() => handleCategoryClick(cat.id)}
                                title={label}
                                className={cn(
                                    "flex items-center gap-2 px-3 md:px-6 py-2 md:py-3 rounded-full border transition-all duration-500 group max-w-[140px] md:max-w-[220px]",
                                    isActive
                                        ? 'bg-white/10 border-neon-cyan text-white shadow-[0_0_20px_rgba(79,254,253,0.3)] scale-105'
                                        : 'bg-white/5 border-white/10 text-gray-400 hover:border-white/30 hover:bg-white/10 hover:text-gray-300'
                                )}
                            >
                                <Icon className={cn("w-3.5 h-3.5 md:w-4 md:h-4 shrink-0", isActive ? cat.color : "text-gray-500")} />
                                <span className="text-[9px] md:text-[11px] font-bold tracking-[0.05em] md:tracking-[0.1em] uppercase truncate">
                                    {label}
                                </span>
                            </button>
                        );
                    })}

                    <button
                        onClick={() => setIsExpanded(!isExpanded)}
                        className="flex items-center gap-2 px-4 py-2 md:py-3 rounded-full border border-white/5 bg-white/5 text-neon-purple hover:bg-white/10 transition-all duration-300 text-[9px] md:text-[11px] font-bold uppercase tracking-widest"
                    >
                        {isExpanded ? (
                            <>
                                <span>{t('common.showLess')}</span>
                                <ChevronUp className="w-3 h-3 md:w-4 md:h-4" />
                            </>
                        ) : (
                            <>
                                <span>{t('common.showMore')}</span>
                                <ChevronDown className="w-3 h-3 md:w-4 md:h-4" />
                            </>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
}
