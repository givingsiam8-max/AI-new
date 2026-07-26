import React from 'react';
import { Article, AITool, ViewState } from '../types';
import { aiTools } from '../data/aiTools';
import { Bookmark, X, BookOpen, SlidersHorizontal, Trash2, ExternalLink } from 'lucide-react';

interface SavedModalProps {
  isOpen: boolean;
  onClose: () => void;
  savedArticles: Article[];
  onRemoveArticle: (article: Article) => void;
  savedToolIds: string[];
  onRemoveTool: (toolId: string) => void;
  onNavigate: (view: ViewState, slug?: string) => void;
}

export const SavedModal: React.FC<SavedModalProps> = ({
  isOpen,
  onClose,
  savedArticles,
  onRemoveArticle,
  savedToolIds,
  onRemoveTool,
  onNavigate,
}) => {
  if (!isOpen) return null;

  const savedTools = aiTools.filter((t) => savedToolIds.includes(t.id));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full flex flex-col h-[80vh] shadow-2xl overflow-hidden animate-fadeIn">
        
        {/* Header */}
        <div className="p-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bookmark className="w-5 h-5 text-blue-400" />
            <h3 className="font-bold text-white text-base font-display">Your Saved Reading List & Tools</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 p-5 overflow-y-auto space-y-6 text-xs">
          
          {/* Saved Articles */}
          <div className="space-y-3">
            <h4 className="font-bold text-slate-300 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
              <span>Saved Articles ({savedArticles.length})</span>
            </h4>

            {savedArticles.length === 0 ? (
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-slate-400 text-center">
                No articles saved yet. Click the bookmark icon on any article card to save it for offline reading.
              </div>
            ) : (
              <div className="space-y-2">
                {savedArticles.map((art) => (
                  <div
                    key={art.id}
                    className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between gap-3 hover:border-slate-700 transition-colors"
                  >
                    <div
                      onClick={() => {
                        onNavigate('article', art.slug);
                        onClose();
                      }}
                      className="cursor-pointer space-y-0.5"
                    >
                      <div className="font-bold text-white hover:text-cyan-400 transition-colors">{art.title}</div>
                      <div className="text-[11px] text-slate-400">{art.category} • {art.readingTime}</div>
                    </div>

                    <button
                      onClick={() => onRemoveArticle(art)}
                      className="p-2 rounded-lg bg-slate-900 text-slate-400 hover:text-rose-400 border border-slate-800"
                      title="Remove from Saved"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Saved Tools */}
          <div className="space-y-3 pt-4 border-t border-slate-800">
            <h4 className="font-bold text-slate-300 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
              <SlidersHorizontal className="w-3.5 h-3.5 text-blue-400" />
              <span>Saved AI Tools ({savedTools.length})</span>
            </h4>

            {savedTools.length === 0 ? (
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-slate-400 text-center">
                No tools bookmarked yet. Visit the AI Tools Directory to bookmark your favorite AI software.
              </div>
            ) : (
              <div className="space-y-2">
                {savedTools.map((tool) => (
                  <div
                    key={tool.id}
                    className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3">
                      <img src={tool.logo} alt={tool.name} className="w-8 h-8 rounded-lg object-cover" />
                      <div>
                        <div className="font-bold text-white">{tool.name}</div>
                        <div className="text-[11px] text-slate-400">{tool.category} • {tool.pricing}</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <a
                        href={tool.url}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 rounded-lg bg-blue-600 text-white hover:bg-blue-500"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                      <button
                        onClick={() => onRemoveTool(tool.id)}
                        className="p-2 rounded-lg bg-slate-900 text-slate-400 hover:text-rose-400 border border-slate-800"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

        {/* Footer */}
        <div className="p-3 bg-slate-950 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
          <span>Items persist in your browser's client storage</span>
          <button onClick={onClose} className="hover:text-white font-semibold">
            Done
          </button>
        </div>

      </div>
    </div>
  );
};
