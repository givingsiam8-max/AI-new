import React, { useState, useEffect } from 'react';
import { ViewState } from '../types';
import { articles } from '../data/articles';
import { aiTools } from '../data/aiTools';
import { newsFeed } from '../data/newsFeed';
import { Search, X, BookOpen, SlidersHorizontal, Newspaper, ArrowRight, CornerDownLeft } from 'lucide-react';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (view: ViewState, slug?: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose, onNavigate }) => {
  const [query, setQuery] = useState('');

  // Keyboard Event Listener for Cmd+K / Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const q = query.trim().toLowerCase();

  const matchingArticles = q
    ? articles.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.category.toLowerCase().includes(q) ||
          a.tags.some((t) => t.toLowerCase().includes(q))
      )
    : articles.slice(0, 3);

  const matchingTools = q
    ? aiTools.filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.tagline.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q)
      )
    : aiTools.slice(0, 3);

  const matchingNews = q
    ? newsFeed.filter((n) => n.title.toLowerCase().includes(q) || n.category.toLowerCase().includes(q))
    : newsFeed.slice(0, 2);

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-slate-950/80 backdrop-blur-md">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full shadow-2xl overflow-hidden animate-fadeIn space-y-0">
        
        {/* Search Header Input */}
        <div className="p-4 border-b border-slate-800 flex items-center gap-3">
          <Search className="w-5 h-5 text-cyan-400 shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search AI news, articles, models, or tools..."
            autoFocus
            className="w-full bg-transparent text-sm sm:text-base text-white placeholder-slate-500 focus:outline-none"
          />
          {query && (
            <button onClick={() => setQuery('')} className="p-1 text-slate-400 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          )}
          <kbd className="hidden sm:inline-block px-2 py-0.5 text-[10px] bg-slate-800 border border-slate-700 text-slate-400 rounded font-mono">
            ESC
          </kbd>
        </div>

        {/* Results List */}
        <div className="max-h-[60vh] overflow-y-auto p-4 space-y-6 text-xs">
          
          {/* Matching Articles */}
          {matchingArticles.length > 0 && (
            <div className="space-y-2">
              <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
                <span>Articles ({matchingArticles.length})</span>
              </div>
              <div className="space-y-1">
                {matchingArticles.map((art) => (
                  <div
                    key={art.id}
                    onClick={() => {
                      onNavigate('article', art.slug);
                      onClose();
                    }}
                    className="group p-2.5 rounded-xl bg-slate-950/60 hover:bg-slate-800 border border-slate-800/80 hover:border-cyan-500/30 flex items-center justify-between cursor-pointer transition-all"
                  >
                    <div>
                      <div className="font-bold text-slate-200 group-hover:text-cyan-400 transition-colors">
                        {art.title}
                      </div>
                      <div className="text-[11px] text-slate-400">{art.category} • {art.readingTime}</div>
                    </div>
                    <CornerDownLeft className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 shrink-0" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Matching AI Tools */}
          {matchingTools.length > 0 && (
            <div className="space-y-2">
              <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <SlidersHorizontal className="w-3.5 h-3.5 text-blue-400" />
                <span>AI Tools ({matchingTools.length})</span>
              </div>
              <div className="space-y-1">
                {matchingTools.map((tool) => (
                  <div
                    key={tool.id}
                    onClick={() => {
                      onNavigate('tools');
                      onClose();
                    }}
                    className="group p-2.5 rounded-xl bg-slate-950/60 hover:bg-slate-800 border border-slate-800/80 hover:border-blue-500/30 flex items-center justify-between cursor-pointer transition-all"
                  >
                    <div className="flex items-center gap-2.5">
                      <img src={tool.logo} alt={tool.name} className="w-6 h-6 rounded object-cover" />
                      <div>
                        <div className="font-bold text-slate-200 group-hover:text-blue-400 transition-colors">
                          {tool.name}
                        </div>
                        <div className="text-[11px] text-slate-400">{tool.category} • {tool.pricing}</div>
                      </div>
                    </div>
                    <CornerDownLeft className="w-4 h-4 text-slate-500 group-hover:text-blue-400 shrink-0" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Matching Breaking News */}
          {matchingNews.length > 0 && (
            <div className="space-y-2">
              <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <Newspaper className="w-3.5 h-3.5 text-rose-400" />
                <span>Breaking News ({matchingNews.length})</span>
              </div>
              <div className="space-y-1">
                {matchingNews.map((news) => (
                  <div
                    key={news.id}
                    onClick={() => {
                      onNavigate('news');
                      onClose();
                    }}
                    className="group p-2.5 rounded-xl bg-slate-950/60 hover:bg-slate-800 border border-slate-800/80 hover:border-rose-500/30 flex items-center justify-between cursor-pointer transition-all"
                  >
                    <div>
                      <div className="font-bold text-slate-200 group-hover:text-rose-300 transition-colors">
                        {news.title}
                      </div>
                      <div className="text-[11px] text-slate-400">{news.source} • {news.timestamp}</div>
                    </div>
                    <CornerDownLeft className="w-4 h-4 text-slate-500 group-hover:text-rose-400 shrink-0" />
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="p-3 bg-slate-950 border-t border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
          <span>Tip: Press <kbd className="px-1 bg-slate-800 rounded">⌘K</kbd> anywhere to open search</span>
          <button onClick={onClose} className="hover:text-white transition-colors">
            Close
          </button>
        </div>

      </div>
    </div>
  );
};
