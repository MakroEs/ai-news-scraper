"use client";

import { useEffect, useState } from "react";
import { getAllNews, NewsItem, getUniqueKey, getTranslatedTitle, getRelativeTime } from "@/lib/newsData";
import { motion } from "framer-motion";
import { Zap, Clock } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function TrendingTicker() {
    const { t, i18n } = useTranslation();
    const [trending, setTrending] = useState<NewsItem[]>([]);

    useEffect(() => {
        setTrending(getAllNews().slice(0, 10));
    }, []);

    if (trending.length === 0) return null;

    return (
        <div className="w-full bg-white/[0.02] border-b border-white/5 backdrop-blur-md relative z-20 py-2.5 overflow-hidden">
            <div className="container mx-auto px-4 flex items-center">
                <div className="flex items-center gap-2 bg-neon-blue/20 text-neon-cyan px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] border border-neon-cyan/30 mr-6 shrink-0 shadow-[0_0_10px_rgba(0,243,255,0.2)]">
                    <Zap className="w-3 h-3 animate-pulse fill-current" />
                    {t('common.trending')}
                </div>

                <div className="flex overflow-hidden relative w-full">
                    <motion.div
                        className="flex gap-12 whitespace-nowrap items-center py-1"
                        animate={{ x: [0, -1000] }}
                        transition={{
                            duration: 40,
                            repeat: Infinity,
                            ease: "linear"
                        }}
                    >
                        {[...trending, ...trending, ...trending].map((item, idx) => (
                            <div key={getUniqueKey(item, idx)} className="flex items-center gap-3 group cursor-pointer">
                                <span className="text-[10px] text-neon-blue/40 font-mono font-bold">#{(idx % trending.length) + 1}</span>
                                <div className="flex items-center gap-2">
                                    <span
                                        className="text-xs text-gray-300 group-hover:text-neon-cyan transition-colors font-medium tracking-tight"
                                        title={getTranslatedTitle(item.Title, i18n.language)}
                                    >
                                        {getTranslatedTitle(item.Title, i18n.language)}
                                    </span>
                                    <span className="text-[9px] text-gray-600 font-mono flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <Clock className="w-2.5 h-2.5" />
                                        {getRelativeTime(item.Published_time, i18n.language, t)}
                                    </span>
                                </div>
                                <div className="w-1 h-1 bg-white/10 rounded-full" />
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
