import React, { useState } from 'react';
import { Article, ViewState } from '../types';
import { Clock, Eye, Heart, Bookmark, Share2, ArrowUpRight, Check, Sparkles } from 'lucide-react';

interface ArticleCardProps {
  article: Article;
  onNavigate: (view: ViewState, slug?: string) => void;
  isSaved: boolean;
  onToggleSave: (article: Article) => void;
}

export const ArticleCard: React.FC<ArticleCardProps> = ({
  article,
  onNavigate,
  isSaved,
  onToggleSave,
}) => {
  const [copied, setCopied] = useState(false);

  const handleShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    const url = `${window.location.origin}/article/${article.slug}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <article
      onClick={() => onNavigate('article', article.slug)}
      className="group relative flex flex-col bg-slate-900/90 hover:bg-slate-900 border border-slate-800/90 hover:border-blue-500/40 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300 cursor-pointer"
    >
      {/* Featured Thumbnail Image */}
      <div className="relative h-48 w-full overflow-hidden bg-slate-950">
        <img
          src={article.featuredImage}
          alt={article.title}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

        {/* Category Badge & Editor Pick Pill */}
        <div className="absolute top-3 left-3 flex items-center gap-2">
          <span className="px-2.5 py-1 rounded-md text-[11px] font-bold tracking-wide uppercase bg-slate-950/80 backdrop-blur text-cyan-400 border border-cyan-500/30">
            {article.category}
          </span>
          {article.isEditorPick && (
            <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-amber-400" />
              Editor's Pick
            </span>
          )}
        </div>

        {/* Action Buttons Top Right */}
        <div className="absolute top-3 right-3 flex items-center gap-1.5">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleSave(article);
            }}
            className={`p-2 rounded-lg backdrop-blur transition-all ${
              isSaved
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-slate-950/70 text-slate-300 hover:text-white hover:bg-slate-900'
            }`}
            title={isSaved ? 'Remove from Saved' : 'Save Article'}
          >
            <Bookmark className="w-3.5 h-3.5 fill-current" />
          </button>
          <button
            onClick={handleShare}
            className="p-2 rounded-lg bg-slate-950/70 text-slate-300 hover:text-white hover:bg-slate-900 backdrop-blur transition-all"
            title="Share Article"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Share2 className="w-3.5 h-3.5" />}
          </button>
        </div>

        {/* Reading Time Badge Bottom Left */}
        <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-xs text-slate-300 font-medium">
          <Clock className="w-3.5 h-3.5 text-slate-400" />
          <span>{article.readingTime}</span>
        </div>
      </div>

      {/* Article Body Details */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          <h3 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors leading-snug font-display line-clamp-2">
            {article.title}
          </h3>
          <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed">
            {article.summary}
          </p>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {article.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 rounded text-[10px] font-medium bg-slate-800/80 text-slate-400 border border-slate-700/50"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Author Bio & Metrics Footer */}
        <div className="pt-3 border-t border-slate-800/60 flex items-center justify-between text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <img
              src={article.author.avatar}
              alt={article.author.name}
              className="w-6 h-6 rounded-full object-cover border border-slate-700"
            />
            <span className="font-medium text-slate-300 truncate max-w-[120px]">
              {article.author.name}
            </span>
          </div>

          <div className="flex items-center gap-3 text-[11px] font-mono text-slate-400">
            <span className="flex items-center gap-1">
              <Eye className="w-3 h-3 text-slate-400" />
              {article.views.toLocaleString()}
            </span>
            <span className="flex items-center gap-1">
              <Heart className="w-3 h-3 text-rose-400" />
              {article.likes}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
};
