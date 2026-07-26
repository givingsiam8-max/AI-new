import React, { useState } from 'react';
import { ViewState } from '../types';
import { categories } from '../data/categories';
import { Sparkles, Mail, Rss, Globe, Check, Send, Shield, Lock, FileText, HelpCircle, Heart } from 'lucide-react';

interface FooterProps {
  onNavigate: (view: ViewState, slug?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-400 text-sm mt-auto">
      {/* Newsletter Bar */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950/40 to-slate-900 border-b border-slate-800 py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h3 className="text-xl font-bold text-white font-display flex items-center justify-center md:justify-start gap-2">
              <Mail className="w-5 h-5 text-blue-400" />
              Subscribe to AI Daily Executive Briefing
            </h3>
            <p className="text-slate-400 text-xs sm:text-sm max-w-xl">
              Get fresh AI research, curated tools, prompt templates, and industry benchmarks delivered to your inbox every morning.
            </p>
          </div>

          <form onSubmit={handleSubscribe} className="flex items-center gap-2 w-full md:w-auto max-w-md">
            {subscribed ? (
              <div className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-medium text-xs w-full justify-center">
                <Check className="w-4 h-4 text-emerald-400" />
                <span>Subscribed successfully! Welcome to AI Daily Hub.</span>
              </div>
            ) : (
              <>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address..."
                  required
                  className="px-3.5 py-2.5 rounded-lg bg-slate-900 border border-slate-700 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-blue-500 w-full md:w-72"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs whitespace-nowrap shadow-md shadow-blue-600/20 transition-all flex items-center gap-1.5"
                >
                  <span>Subscribe</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </>
            )}
          </form>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => onNavigate('home')}>
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-cyan-400 p-0.5 flex items-center justify-center">
                <div className="w-full h-full bg-slate-950 rounded-[7px] flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-cyan-400" />
                </div>
              </div>
              <span className="font-extrabold text-lg text-white font-display">
                AI Daily <span className="text-cyan-400">Hub</span>
              </span>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              AI Daily Hub is the definitive publication for Artificial Intelligence updates, model benchmarks, prompt engineering guides, and AI software reviews. Built for software engineers, research analysts, and enterprise leaders.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href="/rss.xml"
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-amber-400 border border-slate-800 transition-colors flex items-center gap-1.5 text-xs font-mono"
              >
                <Rss className="w-3.5 h-3.5 text-amber-400" />
                <span>RSS Feed</span>
              </a>
              <button
                onClick={() => onNavigate('sitemap')}
                className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-cyan-400 border border-slate-800 transition-colors flex items-center gap-1.5 text-xs font-mono"
              >
                <Globe className="w-3.5 h-3.5 text-cyan-400" />
                <span>XML Sitemap</span>
              </button>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="text-white font-semibold text-xs tracking-wider uppercase mb-3">Explore Hub</h4>
            <ul className="space-y-2 text-xs">
              <li><button onClick={() => onNavigate('home')} className="hover:text-white transition-colors">Home Page</button></li>
              <li><button onClick={() => onNavigate('blog')} className="hover:text-white transition-colors">Latest AI Articles</button></li>
              <li><button onClick={() => onNavigate('tools')} className="hover:text-white transition-colors">AI Tools Directory</button></li>
              <li><button onClick={() => onNavigate('news')} className="hover:text-white transition-colors">Breaking News Ticker</button></li>
              <li><button onClick={() => onNavigate('tutorials')} className="hover:text-white transition-colors">Tutorials & Guides</button></li>
              <li><button onClick={() => onNavigate('comparisons')} className="hover:text-white transition-colors">Model Head-to-Head</button></li>
            </ul>
          </div>

          {/* Categories Cloud */}
          <div>
            <h4 className="text-white font-semibold text-xs tracking-wider uppercase mb-3">Popular Topics</h4>
            <ul className="space-y-2 text-xs">
              {categories.slice(0, 6).map((cat) => (
                <li key={cat.id}>
                  <button onClick={() => onNavigate('blog')} className="hover:text-white transition-colors">
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Editorial */}
          <div>
            <h4 className="text-white font-semibold text-xs tracking-wider uppercase mb-3">Editorial & Legal</h4>
            <ul className="space-y-2 text-xs">
              <li><button onClick={() => onNavigate('about')} className="hover:text-white transition-colors">About AI Daily Hub</button></li>
              <li><button onClick={() => onNavigate('contact')} className="hover:text-white transition-colors">Contact Editorial Team</button></li>
              <li><button onClick={() => onNavigate('privacy')} className="hover:text-white transition-colors">Privacy Policy</button></li>
              <li><button onClick={() => onNavigate('cookie')} className="hover:text-white transition-colors">Cookie Policy</button></li>
              <li><button onClick={() => onNavigate('terms')} className="hover:text-white transition-colors">Terms and Conditions</button></li>
              <li><button onClick={() => onNavigate('disclaimer')} className="hover:text-white transition-colors">Disclaimer</button></li>
              <li><button onClick={() => onNavigate('dmca')} className="hover:text-white transition-colors">DMCA Takedown</button></li>
              <li><button onClick={() => onNavigate('write-for-us')} className="hover:text-white transition-colors">Write For Us</button></li>
              <li><button onClick={() => onNavigate('advertise')} className="hover:text-white transition-colors">Advertise & Partnerships</button></li>
              <li><button onClick={() => onNavigate('faq')} className="hover:text-white transition-colors">Frequently Asked Questions</button></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 mt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>© {new Date().getFullYear()} AI Daily Hub. All Rights Reserved. Production Ready Publication.</p>
          <div className="flex items-center gap-1 text-slate-400">
            <span>Optimized for Search Engines & PWA</span>
            <span className="text-slate-400">•</span>
            <span>100/100 Core Web Vitals</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
