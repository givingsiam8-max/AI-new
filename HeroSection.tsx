import React from 'react';
import { ViewState } from '../types';
import { newsFeed } from '../data/newsFeed';
import { categories } from '../data/categories';
import { Sparkles, Search, TrendingUp, Cpu, SlidersHorizontal, Flame, ShieldCheck, Zap } from 'lucide-react';

interface HeroSectionProps {
  onNavigate: (view: ViewState, slug?: string) => void;
  onOpenSearch: () => void;
  onOpenAssistant: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onNavigate,
  onOpenSearch,
  onOpenAssistant
}) => {
  const latestNews = newsFeed[0];

  return (
    <section className="relative overflow-hidden bg-slate-950 pt-8 pb-12 border-b border-slate-800/80">
      
      {/* Background Subtle Gradient Blobs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Ticker Bar */}
        <div className="mb-6 flex items-center gap-2 p-2 sm:p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 backdrop-blur text-xs">
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-rose-500/15 border border-rose-500/30 text-rose-400 font-bold tracking-wider uppercase whitespace-nowrap">
            <Flame className="w-3.5 h-3.5 animate-bounce" />
            <span>Breaking AI News</span>
          </div>
          <div className="truncate text-slate-300 font-medium cursor-pointer hover:text-cyan-400 transition-colors" onClick={() => onNavigate('news')}>
            <span className="font-semibold text-white mr-1.5">[{latestNews.source}]</span>
            {latestNews.title}
          </div>
          <span className="ml-auto hidden md:inline-block text-slate-400 whitespace-nowrap font-mono text-[11px]">
            {latestNews.timestamp}
          </span>
        </div>

        {/* Hero Copy */}
        <div className="text-center max-w-3xl mx-auto space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold">
            <Zap className="w-3.5 h-3.5" />
            <span>Fresh AI Articles & Intelligence Published Daily</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight font-display">
            The Daily Source for <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">
              Artificial Intelligence
            </span> & Tools
          </h1>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Stay ahead with fresh AI news, foundation model benchmarks, prompt engineering masterclasses, and curated reviews of 50+ generative AI tools.
          </p>

          {/* Search Trigger Input Box */}
          <div className="pt-2 max-w-2xl mx-auto">
            <div
              onClick={onOpenSearch}
              className="group flex items-center justify-between p-2 sm:p-2.5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-blue-500/50 shadow-xl shadow-slate-950/50 cursor-pointer transition-all"
            >
              <div className="flex items-center gap-3 px-2 text-slate-400">
                <Search className="w-5 h-5 text-blue-400 group-hover:scale-110 transition-transform" />
                <span className="text-xs sm:text-sm text-slate-400">
                  Search 50+ AI tools, ChatGPT, Gemini 3.6, Claude 3.7...
                </span>
              </div>
              <div className="flex items-center gap-2">
                <kbd className="hidden sm:inline-block px-2 py-1 text-[11px] font-mono bg-slate-800 text-slate-300 rounded border border-slate-700">
                  ⌘K
                </kbd>
                <button
                  type="button"
                  className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md shadow-blue-600/30 transition-all"
                >
                  Search
                </button>
              </div>
            </div>
          </div>

          {/* Popular Categories Shortcut Pills */}
          <div className="pt-3 flex flex-wrap items-center justify-center gap-2">
            <span className="text-xs text-slate-400 font-medium mr-1">Trending Topics:</span>
            {categories.slice(0, 7).map((cat) => (
              <button
                key={cat.id}
                onClick={() => onNavigate('blog')}
                className="px-2.5 py-1 rounded-lg bg-slate-900/80 hover:bg-slate-800 border border-slate-800 text-xs text-slate-300 hover:text-white transition-all flex items-center gap-1"
              >
                <span>{cat.name}</span>
                <span className="text-[10px] text-slate-400">({cat.count})</span>
              </button>
            ))}
          </div>

          {/* Key Daily Hub Stats */}
          <div className="pt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-slate-800/60 max-w-4xl mx-auto text-left">
            <div className="p-3 rounded-xl bg-slate-900/50 border border-slate-800/60">
              <div className="text-xl sm:text-2xl font-bold text-white font-display">1,500+</div>
              <div className="text-xs text-slate-400 mt-0.5">Words Per Deep Guide</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/50 border border-slate-800/60">
              <div className="text-xl sm:text-2xl font-bold text-cyan-400 font-display">50+</div>
              <div className="text-xs text-slate-400 mt-0.5">Verified AI Tools</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/50 border border-slate-800/60">
              <div className="text-xl sm:text-2xl font-bold text-blue-400 font-display">2M+</div>
              <div className="text-xs text-slate-400 mt-0.5">Context Token Analysis</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/50 border border-slate-800/60">
              <div className="text-xl sm:text-2xl font-bold text-emerald-400 font-display">Daily</div>
              <div className="text-xs text-slate-400 mt-0.5">Fresh AI Articles</div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
