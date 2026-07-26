import React, { useState } from 'react';
import { ViewState } from '../types';
import { newsFeed } from '../data/newsFeed';
import { Newspaper, Flame, Zap, Shield, ExternalLink, RefreshCw, Filter } from 'lucide-react';

interface NewsFeedViewProps {
  onNavigate: (view: ViewState, slug?: string) => void;
}

export const NewsFeedView: React.FC<NewsFeedViewProps> = ({ onNavigate }) => {
  const [impactFilter, setImpactFilter] = useState<string>('All');
  const [autoRefresh, setAutoRefresh] = useState(true);

  const filteredNews = newsFeed.filter(item => {
    if (impactFilter === 'All') return true;
    return item.impactScore === impactFilter;
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-semibold">
            <Flame className="w-3.5 h-3.5" />
            <span>24/7 Real-Time AI News Stream</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white font-display">
            Breaking AI News Ticker
          </h1>
          <p className="text-xs sm:text-sm text-slate-400">
            Real-time developments from OpenAI, Google DeepMind, Anthropic, Meta AI, and hardware labs.
          </p>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-slate-400" />
            <span className="text-slate-400 font-medium">Filter Impact:</span>
            {['All', 'Major', 'High'].map(score => (
              <button
                key={score}
                onClick={() => setImpactFilter(score)}
                className={`px-3 py-1 rounded-lg font-semibold transition-all ${
                  impactFilter === score
                    ? 'bg-rose-600 text-white shadow'
                    : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                {score}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setAutoRefresh(!autoRefresh)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border font-semibold transition-all ${
                autoRefresh
                  ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                  : 'bg-slate-950 text-slate-400 border-slate-800'
              }`}
            >
              <RefreshCw className={`w-3.5 h-3.5 ${autoRefresh ? 'animate-spin' : ''}`} />
              <span>{autoRefresh ? 'Live Auto-Stream On' : 'Stream Paused'}</span>
            </button>
          </div>
        </div>

        {/* News Stream Timeline */}
        <div className="space-y-4">
          {filteredNews.map((news) => (
            <div
              key={news.id}
              className="group p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-rose-500/40 transition-all space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                    news.impactScore === 'Major'
                      ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                      : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                  }`}>
                    {news.impactScore} Impact
                  </span>
                  <span className="font-semibold text-cyan-400">{news.category}</span>
                </div>
                <div className="text-slate-400 font-mono text-[11px] flex items-center gap-2">
                  <span>Source: {news.source}</span>
                  <span>•</span>
                  <span>{news.timestamp}</span>
                </div>
              </div>

              <h2 className="text-lg font-bold text-white group-hover:text-rose-300 transition-colors font-display">
                {news.title}
              </h2>

              <p className="text-xs text-slate-300 leading-relaxed">
                {news.summary}
              </p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};
