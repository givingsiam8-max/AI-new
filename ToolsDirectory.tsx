import React, { useState, useMemo } from 'react';
import { AITool, ViewState } from '../types';
import { aiTools } from '../data/aiTools';
import { categories } from '../data/categories';
import {
  SlidersHorizontal,
  Search,
  Star,
  ExternalLink,
  CheckCircle2,
  XCircle,
  Bookmark,
  Sparkles,
  DollarSign,
  Filter,
  Layers,
  ArrowRight
} from 'lucide-react';

interface ToolsDirectoryProps {
  onNavigate: (view: ViewState, slug?: string) => void;
  savedToolIds: string[];
  onToggleSaveTool: (toolId: string) => void;
}

export const ToolsDirectory: React.FC<ToolsDirectoryProps> = ({
  onNavigate,
  savedToolIds,
  onToggleSaveTool,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedPricing, setSelectedPricing] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'rating' | 'reviews' | 'newest'>('rating');
  const [selectedToolModal, setSelectedToolModal] = useState<AITool | null>(null);

  // Filtered & Sorted Tools List
  const filteredTools = useMemo(() => {
    return aiTools.filter((tool) => {
      const matchesCategory = selectedCategory === 'All' || tool.category === selectedCategory;
      const matchesPricing = selectedPricing === 'All' || tool.pricing === selectedPricing;
      const matchesSearch =
        tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tool.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tool.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchesCategory && matchesPricing && matchesSearch;
    }).sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'reviews') return b.reviewCount - a.reviewCount;
      if (sortBy === 'newest') return new Date(b.launchDate).getTime() - new Date(a.launchDate).getTime();
      return 0;
    });
  }, [selectedCategory, selectedPricing, searchQuery, sortBy]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Curated & Tested AI Software Directory</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white font-display tracking-tight">
            Trending AI Tools & Applications (2026)
          </h1>
          <p className="text-sm text-slate-300 leading-relaxed">
            Discover, evaluate, and benchmark top generative AI tools across LLMs, coding assistants, voice cloning, video synthesis, and enterprise productivity.
          </p>
        </div>

        {/* Filters Bar */}
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-4 shadow-xl">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            
            {/* Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter tools by name, tag, or stack..."
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
              />
            </div>

            {/* Pricing Filter */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-400 font-medium whitespace-nowrap">Pricing:</span>
              <select
                value={selectedPricing}
                onChange={(e) => setSelectedPricing(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-blue-500"
              >
                <option value="All">All Pricing Models</option>
                <option value="Freemium">Freemium</option>
                <option value="Free">100% Free</option>
                <option value="Paid">Paid Only</option>
              </select>
            </div>

            {/* Sorting */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-400 font-medium whitespace-nowrap">Sort By:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-blue-500"
              >
                <option value="rating">Highest Rated</option>
                <option value="reviews">Most Reviewed</option>
                <option value="newest">Newly Launched</option>
              </select>
            </div>

          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-800/80">
            <button
              onClick={() => setSelectedCategory('All')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                selectedCategory === 'All'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              All Tools ({aiTools.length})
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.name)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  selectedCategory === cat.name
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Tools Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTools.map((tool) => {
            const isSaved = savedToolIds.includes(tool.id);
            return (
              <div
                key={tool.id}
                className="group relative flex flex-col bg-slate-900 border border-slate-800 hover:border-cyan-500/40 rounded-2xl p-5 space-y-4 hover:shadow-xl hover:shadow-cyan-500/5 transition-all duration-300"
              >
                {/* Tool Header */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={tool.logo}
                      alt={tool.name}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="w-12 h-12 rounded-xl object-cover border border-slate-700 bg-slate-950 p-0.5"
                    />
                    <div>
                      <h3 className="font-bold text-white text-base group-hover:text-cyan-400 transition-colors font-display">
                        {tool.name}
                      </h3>
                      <div className="flex items-center gap-2 text-xs text-slate-400">
                        <span className="text-amber-400 font-bold flex items-center gap-0.5">
                          <Star className="w-3.5 h-3.5 fill-current" />
                          {tool.rating}
                        </span>
                        <span>({tool.reviewCount.toLocaleString()} reviews)</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => onToggleSaveTool(tool.id)}
                      className={`p-2 rounded-lg transition-all ${
                        isSaved ? 'bg-blue-600 text-white' : 'bg-slate-950 text-slate-400 hover:text-white'
                      }`}
                      title={isSaved ? 'Remove Bookmark' : 'Bookmark Tool'}
                    >
                      <Bookmark className="w-3.5 h-3.5 fill-current" />
                    </button>
                  </div>
                </div>

                {/* Tagline & Badges */}
                <p className="text-xs text-slate-300 leading-relaxed line-clamp-2">
                  {tool.tagline}
                </p>

                <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                  <span className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20 font-semibold">
                    {tool.pricing}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700">
                    {tool.category}
                  </span>
                </div>

                {/* Key Features */}
                <div className="space-y-1.5 pt-2 border-t border-slate-800/80 text-xs text-slate-300">
                  {tool.features.slice(0, 2).map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-1.5 truncate">
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                      <span className="truncate">{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Footer Buttons */}
                <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2 mt-auto">
                  <button
                    onClick={() => setSelectedToolModal(tool)}
                    className="px-3 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 text-slate-300 text-xs font-semibold border border-slate-800 transition-colors"
                  >
                    View Breakdown
                  </button>
                  <a
                    href={tool.url}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md shadow-blue-600/20 transition-all flex items-center gap-1"
                  >
                    <span>Visit Tool</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Detailed Tool Breakdown Modal */}
        {selectedToolModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full p-6 space-y-5 max-h-[90vh] overflow-y-auto">
              
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={selectedToolModal.logo}
                    alt={selectedToolModal.name}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-14 h-14 rounded-2xl object-cover border border-slate-700"
                  />
                  <div>
                    <h2 className="text-xl font-bold text-white font-display">{selectedToolModal.name}</h2>
                    <p className="text-xs text-slate-400">{selectedToolModal.pricingDetails}</p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedToolModal(null)}
                  className="p-1.5 rounded-lg bg-slate-950 text-slate-400 hover:text-white border border-slate-800"
                >
                  ✕
                </button>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                {selectedToolModal.description}
              </p>

              {/* Pros & Cons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/20 space-y-1.5">
                  <h4 className="font-bold text-emerald-400 uppercase tracking-wider text-[11px]">Key Strengths (Pros)</h4>
                  <ul className="space-y-1 text-slate-300">
                    {selectedToolModal.pros.map((pro, idx) => (
                      <li key={idx} className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span>{pro}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-3 rounded-xl bg-rose-950/30 border border-rose-500/20 space-y-1.5">
                  <h4 className="font-bold text-rose-400 uppercase tracking-wider text-[11px]">Limitations (Cons)</h4>
                  <ul className="space-y-1 text-slate-300">
                    {selectedToolModal.cons.map((con, idx) => (
                      <li key={idx} className="flex items-center gap-1.5">
                        <XCircle className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                        <span>{con}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action */}
              <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                <span className="text-xs text-slate-400">Launch Date: {selectedToolModal.launchDate}</span>
                <a
                  href={selectedToolModal.url}
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs shadow-lg shadow-blue-600/30 transition-all flex items-center gap-1.5"
                >
                  <span>Visit {selectedToolModal.name}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
};
