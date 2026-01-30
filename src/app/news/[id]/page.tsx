'use client'
import { use, useEffect, useState } from "react";
import { getNewsById, NewsItem, formatDate } from "@/lib/newsData";
import Background from "@/components/Background";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock, Share2, ExternalLink } from "lucide-react";
import { notFound } from "next/navigation";
import { useTranslation } from "react-i18next";

// Simple memory cache for news items
const newsCache: Record<string, NewsItem> = {};

export default function NewsDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const [news, setNews] = useState<NewsItem | null>(newsCache[id] || null);
    const { t } = useTranslation();

    useEffect(() => {
        if (newsCache[id]) {
            if (!news) setNews(newsCache[id]);
            return;
        }

        const item = getNewsById(Number(id));
        if (item) {
            newsCache[id] = item;
            setNews(item);
        } else {
            notFound();
        }
    }, [id, news]);

    if (!news) {
        return (
            <div className="min-h-screen bg-black flex flex-col items-center justify-center">
                <div className="w-12 h-12 border-4 border-neon-blue border-t-transparent rounded-full animate-spin mb-4" />
                <div className="text-gray-400 font-mono tracking-widest uppercase text-xs">{t('newsFeed.loading')}</div>
            </div>
        );
    }

    return (
        <main className="min-h-screen relative">
            <Background />
            <div className="pt-24 pb-12 container mx-auto px-4 relative z-10">
                <Link href="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-12 transition-colors group text-sm font-bold tracking-widest uppercase">
                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    {t('newsDetail.back')}
                </Link>

                <article className="max-w-5xl mx-auto">
                    <div className="mb-8 overflow-hidden rounded-[40px] glass border border-white/10 shadow-2xl bg-black/40">
                        {/* Hero Image */}
                        <div className="relative w-full h-[350px] md:h-[600px]">
                            <div
                                className="absolute inset-0 bg-cover bg-center transition-transform duration-[2s] hover:scale-105"
                                style={{
                                    backgroundImage: `url('${news.Image}')`,
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center'
                                }}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                            <div className="absolute bottom-12 left-8 md:left-12 right-12 z-20">
                                <span className="inline-block px-4 py-1.5 bg-neon-blue text-black font-bold text-[10px] rounded-full uppercase tracking-widest mb-4 shadow-[0_0_20px_rgba(0,243,255,0.4)]">
                                    {formatDate(news.Published_time) || news.Published_time}
                                </span>
                                <h1 className="text-3xl md:text-6xl font-display font-bold text-white leading-[1.05] tracking-tight">
                                    {news.Title}
                                </h1>
                            </div>
                        </div>

                        <div className="p-8 md:p-16 relative">
                            <div className="flex flex-wrap items-center gap-8 mb-12 py-6 border-b border-white/5">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-neon-blue/20 to-neon-purple/20 flex items-center justify-center border border-white/10 group">
                                        <div className="w-2 h-2 rounded-full bg-neon-cyan animate-pulse" />
                                    </div>
                                    <div>
                                        <div className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">{t('newsDetail.sourceLabel')}</div>
                                        <div className="text-white font-bold tracking-tight">{news["Source Name"]}</div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3 text-gray-400">
                                    <Calendar className="w-5 h-5 text-neon-purple/60" />
                                    <span className="text-sm font-medium">{formatDate(news.Date)}</span>
                                </div>
                                <div className="ml-auto">
                                    <Link
                                        href={news.Link}
                                        target="_blank"
                                        className="flex items-center gap-3 px-6 py-3 bg-white/5 text-white hover:bg-white hover:text-black transition-all rounded-full text-sm font-bold border border-white/10"
                                    >
                                        {t('newsDetail.originalSource')}
                                        <ExternalLink className="w-4 h-4" />
                                    </Link>
                                </div>
                            </div>

                            <div className="max-w-3xl mx-auto">
                                <p className="text-gray-300 leading-relaxed text-xl md:text-2xl mb-12 font-light">
                                    {news.Description}
                                </p>

                                <div className="p-8 rounded-3xl bg-white/5 border border-white/10 text-gray-400 italic text-sm leading-relaxed relative overflow-hidden group">
                                    <div className="absolute top-0 left-0 w-1 h-full bg-neon-purple/50" />
                                    {t('newsDetail.summaryNotice')}
                                </div>


                            </div>
                        </div>
                    </div>
                </article>
            </div>
        </main>
    );
}
