"use client";

import { useEffect, useState, useMemo } from "react";
import GlassCard from "./GlassCard";
import { useTranslation } from "react-i18next";
import { useSearchParams } from "next/navigation";
import { getAllNews, NewsItem, AICategory, getCategory, matchesSearch, getUniqueKey, getTranslatedTitle, getRelativeTime } from "@/lib/newsData";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { SearchX } from "lucide-react";

interface NewsFeedProps {
    category?: AICategory | 'All';
    gridClassName?: string;
    className?: string;
}

export default function NewsFeed({ category = 'All', gridClassName, className }: NewsFeedProps) {
    const { t, i18n } = useTranslation();
    const searchParams = useSearchParams();
    // ... (rest of the component logic truncated for instruction brevity, but I will write the full implementation in the ReplacementContent block)
    const query = searchParams.get("q") || "";

    const [allNewsItems, setAllNewsItems] = useState<NewsItem[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setAllNewsItems(getAllNews());
        const timer = setTimeout(() => setLoading(false), 500);
        return () => clearTimeout(timer);
    }, []);

    const filteredNews = useMemo(() => {
        return allNewsItems.filter(item => {
            const matchesQuery = matchesSearch(item, query);
            const itemCategory = getCategory(item);
            const matchesCategory = category === 'All' || itemCategory === category;
            return matchesQuery && matchesCategory;
        });
    }, [allNewsItems, query, category]);

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center py-20 grayscale opacity-50">
                <div className="w-12 h-12 border-2 border-neon-blue border-t-transparent rounded-full animate-spin mb-4" />
                <p className="text-gray-500 font-mono text-[10px] uppercase tracking-widest">{t('common.pipelineScanning')}</p>
            </div>
        );
    }

    if (filteredNews.length === 0) {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-24 bg-white/5 rounded-[40px] border border-white/10 backdrop-blur-xl border-dashed"
            >
                <div className="bg-white/5 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 border border-white/10">
                    <SearchX className="w-10 h-10 text-gray-500" />
                </div>
                <h3 className="text-white text-xl font-bold mb-2">
                    {query ? t('newsFeed.noResultsTitle') : t('newsFeed.noNews')}
                </h3>
                {query && (
                    <p className="text-gray-400 text-sm max-w-xs mx-auto mb-6">
                        "{query}" {t('newsFeed.noResultsMessage')}
                    </p>
                )}
                <p className="text-gray-600 text-[10px] font-mono uppercase tracking-[0.2em]">{t('common.scanComplete')}</p>
            </motion.div>
        );
    }

    return (
        <div className={cn("grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8", gridClassName, className)}>
            <AnimatePresence mode="popLayout">
                {filteredNews.map((item, idx) => (
                    <motion.div
                        key={getUniqueKey(item, idx)}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.5, delay: idx * 0.05 }}
                    >
                        <GlassCard
                            title={getTranslatedTitle(item.Title, i18n.language)}
                            category={getCategory(item)}
                            description={item.Description}
                            href={`/news/${item.Id}`}
                            image={item.Image}
                            source={item["Source Name"]}
                            publishedTime={getRelativeTime(item.Published_time, i18n.language, t)}
                            date={item.Date}
                        />
                    </motion.div>
                ))}
            </AnimatePresence>
        </div>
    );
}
