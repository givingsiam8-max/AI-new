import React, { useState } from 'react';
import { ViewState } from '../types';
import { comparisons } from '../data/comparisons';
import { Bot, Check, Sparkles, Award, ShieldCheck, HelpCircle } from 'lucide-react';

interface ComparisonsViewProps {
  onNavigate: (view: ViewState, slug?: string) => void;
}

export const ComparisonsView: React.FC<ComparisonsViewProps> = ({ onNavigate }) => {
  const [selectedCompId, setSelectedCompId] = useState<string>(comparisons[0].id);

  const activeComp = comparisons.find(c => c.id === selectedCompId) || comparisons[0];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold">
            <Bot className="w-3.5 h-3.5" />
            <span>Side-by-Side Model & IDE Benchmarks</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white font-display">
            AI Head-to-Head Comparisons
          </h1>
          <p className="text-xs sm:text-sm text-slate-300">
            Unbiased architectural breakdowns evaluating foundation model intelligence, context window performance, and developer ergonomics.
          </p>
        </div>

        {/* Comparison Selector Tabs */}
        <div className="flex flex-wrap justify-center gap-3">
          {comparisons.map((comp) => (
            <button
              key={comp.id}
              onClick={() => setSelectedCompId(comp.id)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                selectedCompId === comp.id
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20 border border-blue-500'
                  : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {comp.title}
            </button>
          ))}
        </div>

        {/* Tools Cards Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {activeComp.tools.map((tool, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {tool.logo && (
                      <img
                        src={tool.logo}
                        alt={tool.name}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="w-8 h-8 rounded-lg object-cover border border-slate-700"
                      />
                    )}
                    <h3 className="text-base font-bold text-white font-display">{tool.name}</h3>
                  </div>
                  <span className="px-2.5 py-1 rounded-md text-[10px] font-bold bg-blue-500/10 text-cyan-400 border border-blue-500/20">
                    {tool.badge}
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">{tool.summary}</p>
              </div>

              <div className="pt-3 border-t border-slate-800 text-xs">
                <span className="text-slate-400 font-semibold block mb-1">Best For:</span>
                <span className="text-cyan-300 font-medium">{tool.bestFor}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Editorial Verdict Box */}
        <div className="p-6 rounded-2xl bg-gradient-to-r from-blue-950/60 via-slate-900 to-indigo-950/60 border border-blue-500/30 space-y-2 shadow-xl">
          <div className="flex items-center gap-2 text-cyan-400 font-bold text-sm uppercase tracking-wider">
            <Award className="w-5 h-5" />
            <span>AI Daily Hub Editorial Verdict</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
            {activeComp.verdict}
          </p>
        </div>

        {/* Comparison Matrix Table */}
        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
          <h3 className="text-lg font-bold text-white font-display">Detailed Benchmark Feature Matrix</h3>
          
          <div className="space-y-6">
            {activeComp.criteria.map((crit, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-slate-950 border border-slate-800/80 space-y-3">
                <div>
                  <h4 className="font-bold text-white text-sm">{crit.featureName}</h4>
                  <p className="text-xs text-slate-400">{crit.description}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2 text-xs">
                  {Object.entries(crit.scores).map(([toolName, score]) => (
                    <div key={toolName} className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 space-y-1">
                      <div className="text-[11px] font-semibold text-slate-400">{toolName}</div>
                      <div className="font-bold text-cyan-400">{score}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
