import { cn } from "@/lib/utils";
import { MoveRight, Image as ImageIcon } from "lucide-react";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { useState } from "react";
import { cleanBase64 } from "@/lib/imageUtils";
import { formatDate } from "@/lib/newsData";

interface GlassCardProps {
    title: string;
    category: string;
    description: string;
    href?: string;
    className?: string;
    featured?: boolean;
    image?: string;
    source?: string;
    date?: string;
    publishedTime?: string;
}

export default function GlassCard({
    title,
    category,
    description,
    href = "#",
    className,
    featured = false,
    image,
    source,
    date,
    publishedTime,
}: GlassCardProps) {
    const { t } = useTranslation();
    const [imgError, setImgError] = useState(false);

    // Clean the image string
    const cleanedImage = cleanBase64(image);

    // Category based placeholder colors
    const getPlaceholderStyle = () => {
        const cat = category.toLowerCase();
        if (cat.includes('etik')) return 'from-neon-purple/20 to-transparent';
        if (cat.includes('teknoloji')) return 'from-neon-blue/20 to-transparent';
        return 'from-neon-cyan/20 to-transparent';
    };

    return (
        <Link
            href={href}
            prefetch={false}
            className={cn(
                "glass-card block group relative overflow-hidden ring-1 ring-white/10 hover:ring-neon-cyan/50 transition-all duration-500 rounded-3xl bg-black/20",
                featured ? "col-span-1 md:col-span-2 lg:col-span-2 row-span-2 h-[450px] md:h-[550px]" : "col-span-1 h-[380px] md:h-[420px]",
                className
            )}
        >
            {/* Image Container */}
            <div className="absolute inset-0 z-0">
                {cleanedImage && !imgError ? (
                    <div className="relative w-full h-full overflow-hidden">
                        <img
                            src={cleanedImage}
                            alt={title}
                            loading="lazy"
                            onError={() => setImgError(true)}
                            className="absolute inset-0 w-full h-full object-cover transition-all duration-1000 group-hover:scale-110 filter brightness-[0.7] contrast-[1.1] grayscale-[0.2] group-hover:grayscale-0 group-hover:brightness-[0.9]"
                        />
                        {/* Soft Sharpen Overlay */}
                        <div className="absolute inset-0 bg-black/20 backdrop-blur-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                    </div>
                ) : (
                    <div className={cn("absolute inset-0 bg-gradient-to-br flex items-center justify-center", getPlaceholderStyle())}>
                        <ImageIcon className="w-12 h-12 text-white/10" />
                    </div>
                )}
                {/* Gradient Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent z-10" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-transparent z-10" />
            </div>

            <div className="relative z-20 flex flex-col h-full justify-between p-6 md:p-8">
                <div>
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                        <div className="flex items-center gap-3">
                            <span className="inline-block px-4 py-1.5 text-[10px] font-bold tracking-[0.2em] text-neon-cyan border border-neon-cyan/30 rounded-full bg-black/60 backdrop-blur-xl uppercase shadow-lg shadow-neon-cyan/10">
                                {category}
                            </span>
                            {date && (
                                <span className="text-[10px] text-neon-blue font-mono bg-white/5 px-3 py-1.5 rounded-full backdrop-blur-md border border-white/5">
                                    {formatDate(date)}
                                </span>
                            )}
                            {publishedTime && !date && (
                                <span className="text-[10px] text-gray-400 font-mono bg-white/5 px-3 py-1.5 rounded-full backdrop-blur-md border border-white/5">
                                    {publishedTime}
                                </span>
                            )}
                        </div>

                        <div className="flex items-center gap-1.5 opacity-40 group-hover:opacity-100 transition-opacity">
                            <div className="w-1.5 h-1.5 rounded-full bg-neon-blue shadow-[0_0_5px_rgba(0,240,255,0.8)]" />
                            <span className="text-[9px] font-mono text-white/50 uppercase tracking-tighter">n8n pipeline</span>
                        </div>
                    </div>

                    <h3 className={cn(
                        "font-display font-bold leading-[1.1] mb-4 text-white group-hover:text-neon-cyan transition-colors duration-500 tracking-tight",
                        featured ? "text-3xl md:text-5xl" : "text-xl md:text-2xl"
                    )}>
                        {title}
                    </h3>

                    <p className={cn(
                        "text-gray-400 text-sm md:text-base leading-relaxed group-hover:text-gray-200 transition-colors duration-500",
                        featured ? "line-clamp-4 max-w-2xl" : "line-clamp-3"
                    )}>
                        {description}
                    </p>
                </div>

                <div className="flex items-center justify-between mt-auto pt-6 border-t border-white/5">
                    {source && (
                        <div className="flex items-center gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-neon-purple shadow-[0_0_8px_rgba(191,0,255,0.8)]" />
                            <span className="text-[10px] text-white font-bold uppercase tracking-widest opacity-70">
                                {source}
                            </span>
                        </div>
                    )}
                    <div className="flex items-center gap-2 text-neon-cyan text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all duration-500">
                        {t('newsFeed.readMore')} <MoveRight className="w-4 h-4" />
                    </div>
                </div>
            </div>
        </Link>
    );
}
