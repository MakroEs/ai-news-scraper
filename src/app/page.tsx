"use client";

import Background from "@/components/Background";
import Hero from "@/components/Hero";
import NewsFeed from "@/components/NewsFeed";
import Footer from "@/components/Footer";
import TrendingTicker from "@/components/TrendingTicker";
import CategoryBar from "@/components/CategoryBar";
import { useTranslation } from "react-i18next";
import { AICategory } from "@/lib/newsData";
import { motion, AnimatePresence } from "framer-motion";
import { Zap } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function HomeContent() {
  const { t } = useTranslation();
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";
  const selectedCategory = (searchParams.get("cat") || 'All') as AICategory | 'All';

  return (
    <main className="min-h-screen relative flex flex-col">
      <Background />

      <Hero />

      <TrendingTicker />

      <CategoryBar />

      <section id="news-content" className="relative z-10 pt-16 pb-20 px-4 md:px-8 scroll-mt-24">
        <div className="container mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory + query}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <div className="mb-14 flex items-center justify-between">
                <div>
                  <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-4 tracking-tighter">
                    {t(`categories.${selectedCategory}`)}
                  </h2>
                  <div className="h-1.5 w-24 bg-gradient-to-r from-neon-blue via-neon-purple to-transparent rounded-full" />
                </div>

                {query && (
                  <div className="hidden md:block text-right">
                    <span className="text-gray-500 font-mono text-xs uppercase tracking-widest block mb-1">
                      {t('newsFeed.searchContext')}
                    </span>
                    <span className="text-neon-cyan font-bold tracking-tight">
                      "{query}" {t('newsFeed.activeFilter')}
                    </span>
                  </div>
                )}
              </div>

              <NewsFeed category={selectedCategory} />
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <section className="relative z-10 py-32 px-4 md:px-8 border-t border-white/5 overflow-hidden">
        <div className="absolute inset-0 bg-neon-blue/5 blur-3xl rounded-full translate-y-1/2 pointer-events-none" />
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <span className="text-neon-purple font-mono text-xs font-bold tracking-[0.3em] uppercase mb-6 block">
                {t('common.infrastructure')}
              </span>
              <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-8 tracking-tighter leading-[1.05]">
                {t('common.pipelineTitle')}
              </h2>
              <p className="text-gray-400 text-lg mb-10 leading-relaxed max-w-xl">
                {t('common.pipelineDesc')}
              </p>

              <div className="space-y-6">
                {[
                  { step: '01', title: t('common.step1Title'), desc: t('common.step1Desc') },
                  { step: '02', title: t('common.step2Title'), desc: t('common.step2Desc') },
                  { step: '03', title: t('common.step3Title'), desc: t('common.step3Desc') }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-6 group hover:translate-x-2 transition-transform duration-300">
                    <span className="text-neon-cyan font-mono text-xl font-bold opacity-30 group-hover:opacity-100 transition-opacity">{item.step}</span>
                    <div>
                      <h4 className="text-white font-bold mb-1 tracking-tight">{item.title}</h4>
                      <p className="text-gray-500 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative group">
              <div className="absolute inset-0 bg-neon-cyan/10 blur-[120px] rounded-full group-hover:bg-neon-cyan/20 transition-all duration-700" />
              <div className="relative glass-card p-1 aspect-video rounded-3xl border-neon-cyan/30 overflow-hidden shadow-2xl shadow-neon-blue/10">
                <div className="absolute inset-0 bg-black/40" />
                <div className="h-full w-full flex flex-col items-center justify-center p-12 text-center">
                  <Zap className="w-16 h-16 text-neon-cyan mb-6 animate-pulse" />
                  <h5 className="text-2xl font-bold text-white mb-4">{t('common.pipelineActive')}</h5>
                  <div className="flex gap-2">
                    <div className="px-3 py-1 bg-green-500/20 text-green-400 border border-green-500/30 rounded text-[10px] font-mono tracking-widest uppercase">{t('common.autonomous')}</div>
                    <div className="px-3 py-1 bg-neon-blue/20 text-neon-blue border border-neon-blue/30 rounded text-[10px] font-mono tracking-widest uppercase">{t('common.verified')}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

export default function Home() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="w-10 h-10 border-2 border-neon-blue border-t-transparent rounded-full animate-spin" />
      </div>
    }>
      <HomeContent />
    </Suspense>
  );
}
