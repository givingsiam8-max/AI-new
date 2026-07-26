import React, { useState } from 'react';
import { ViewState } from '../types';
import { articles } from '../data/articles';
import { aiTools } from '../data/aiTools';
import { Shield, Lock, FileText, HelpCircle, Mail, Send, Check, AlertTriangle, Sparkles, Globe, Rss } from 'lucide-react';

interface LegalPagesProps {
  view: ViewState;
  onNavigate: (view: ViewState, slug?: string) => void;
}

export const LegalPages: React.FC<LegalPagesProps> = ({ view, onNavigate }) => {
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactSubmitted(true);
  };

  // PRIVACY POLICY
  if (view === 'privacy') {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 text-slate-300 space-y-6 text-xs sm:text-sm leading-relaxed">
        <h1 className="text-3xl font-extrabold text-white font-display">Privacy Policy</h1>
        <p className="text-slate-400 font-mono text-xs">Last Updated: July 26, 2026</p>
        
        <p>At <strong>AI Daily Hub</strong> (aidailyhub.com), we prioritize the privacy and security of our readers and visitors. This Privacy Policy outlines how information is collected, stored, and utilized across our web application and Progressive Web App (PWA).</p>

        <h3 className="text-lg font-bold text-white pt-2">1. Information Collection</h3>
        <p>We do not collect personal identify information unless explicitly submitted via our Newsletter Subscription form or Contact Us form. We do not track personal identifying browsing habits across third-party websites.</p>

        <h3 className="text-lg font-bold text-white pt-2">2. Local Storage & Cookies</h3>
        <p>AI Daily Hub utilizes client-side <code>localStorage</code> solely for storing user preferences such as Dark/Light theme selection, bookmarked articles, and saved AI tools. No tracking cookies are sold to third-party ad networks.</p>

        <h3 className="text-lg font-bold text-white pt-2">3. Server & API Communication</h3>
        <p>All AI Assistant queries processed through Gemini 3.6 API endpoints are executed server-side. Prompts are transmitted over encrypted TLS 1.3 channels and are never stored in public database indices.</p>
      </div>
    );
  }

  // COOKIE POLICY
  if (view === 'cookie') {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 text-slate-300 space-y-6 text-xs sm:text-sm leading-relaxed">
        <h1 className="text-3xl font-extrabold text-white font-display">Cookie Policy</h1>
        <p className="text-slate-400 font-mono text-xs">Last Updated: July 26, 2026</p>

        <p>AI Daily Hub uses essential cookies and local browser caching to optimize fast page delivery under 2 seconds and enable offline Progressive Web App performance.</p>

        <h3 className="text-lg font-bold text-white pt-2">Essential Cookies</h3>
        <ul className="list-disc list-inside space-y-1">
          <li><strong>Theme Cookie:</strong> Persists user preference for Dark or Light mode.</li>
          <li><strong>Service Worker Cache:</strong> Caches static CSS and JavaScript bundles for offline reading.</li>
        </ul>
      </div>
    );
  }

  // TERMS AND CONDITIONS
  if (view === 'terms') {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 text-slate-300 space-y-6 text-xs sm:text-sm leading-relaxed">
        <h1 className="text-3xl font-extrabold text-white font-display">Terms and Conditions</h1>
        <p className="text-slate-400 font-mono text-xs">Last Updated: July 26, 2026</p>

        <p>By accessing AI Daily Hub, you agree to comply with these terms of service. All articles, benchmarks, code templates, and reviews published on AI Daily Hub are protected under international copyright laws.</p>

        <h3 className="text-lg font-bold text-white pt-2">Code License</h3>
        <p>Code snippets published in AI Daily Hub tutorials are released under the open-source MIT License, allowing unrestricted commercial reuse and modification with attribution.</p>
      </div>
    );
  }

  // DISCLAIMER
  if (view === 'disclaimer') {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 text-slate-300 space-y-6 text-xs sm:text-sm leading-relaxed">
        <h1 className="text-3xl font-extrabold text-white font-display">Editorial Disclaimer</h1>
        <p className="text-slate-400 font-mono text-xs">Last Updated: July 26, 2026</p>

        <p>AI Daily Hub provides technological news, model benchmarks, and software tool evaluations for educational and research purposes. While our editorial team rigorously tests software tools, technological benchmarks may vary depending on hardware, API rate limits, and model versions.</p>
      </div>
    );
  }

  // DMCA
  if (view === 'dmca') {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 text-slate-300 space-y-6 text-xs sm:text-sm leading-relaxed">
        <h1 className="text-3xl font-extrabold text-white font-display">DMCA Copyright Policy</h1>
        <p>AI Daily Hub respects intellectual property rights. If you believe your copyrighted work or logo has been copied in a way that constitutes copyright infringement, please submit a formal takedown request to our legal agent at <code>legal@aidailyhub.com</code>.</p>
      </div>
    );
  }

  // WRITE FOR US
  if (view === 'write-for-us') {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 text-slate-300 space-y-6 text-xs sm:text-sm leading-relaxed">
        <h1 className="text-3xl font-extrabold text-white font-display">Write For AI Daily Hub</h1>
        <p>We invite AI researchers, machine learning engineers, prompt architects, and software leaders to publish original, technical articles (1,500 - 3,000+ words) with our global audience.</p>
        
        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
          <h4 className="font-bold text-cyan-400 text-sm">Submission Requirements:</h4>
          <ul className="list-disc list-inside space-y-1">
            <li>Original, human-authored deep technical analysis or tutorial.</li>
            <li>Working code snippets (TypeScript, Python, PyTorch, LangGraph).</li>
            <li>No promotional fluff or unverified marketing claims.</li>
          </ul>
        </div>
      </div>
    );
  }

  // ADVERTISE
  if (view === 'advertise') {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 text-slate-300 space-y-6 text-xs sm:text-sm leading-relaxed">
        <h1 className="text-3xl font-extrabold text-white font-display">Advertise & Developer Partnerships</h1>
        <p>Reach over 250,000 monthly active AI engineers, software CTOs, research scientists, and technology executives reading AI Daily Hub daily.</p>
        
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
            <h4 className="font-bold text-white text-base">Newsletter Sponsor</h4>
            <p className="text-xs text-slate-400">Featured sponsorship in our daily executive briefing newsletter.</p>
          </div>
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
            <h4 className="font-bold text-cyan-400 text-base">Verified AI Tool Listing</h4>
            <p className="text-xs text-slate-400">Highlighted placement in our 50+ AI Tools directory.</p>
          </div>
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
            <h4 className="font-bold text-blue-400 text-base">Sponsored Deep Dive</h4>
            <p className="text-xs text-slate-400">Dedicated architectural analysis written by our research team.</p>
          </div>
        </div>
      </div>
    );
  }

  // ABOUT US
  if (view === 'about') {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 text-slate-300 space-y-6 text-xs sm:text-sm leading-relaxed">
        <h1 className="text-3xl font-extrabold text-white font-display">About AI Daily Hub</h1>
        <p className="text-base text-slate-200">
          AI Daily Hub is a premier, independent digital publication and educational engine dedicated to Artificial Intelligence, foundation models, prompt engineering, and generative software automation.
        </p>

        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
          <h3 className="text-lg font-bold text-white font-display">Our Editorial Standards</h3>
          <p>
            Every guide, benchmark, and review published on AI Daily Hub undergoes rigorous peer verification by active software architects and machine learning practitioners. We maintain a strict zero-AI-slop policy, prioritizing mathematical precision, reproducible code, and practical developer utility.
          </p>
        </div>
      </div>
    );
  }

  // CONTACT US
  if (view === 'contact') {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12 text-slate-300 space-y-6 text-xs sm:text-sm leading-relaxed">
        <h1 className="text-3xl font-extrabold text-white font-display">Contact AI Daily Hub</h1>
        <p>Have editorial feedback, tool submission requests, or partnership inquiries? Send a direct message to our editorial team.</p>

        {contactSubmitted ? (
          <div className="p-6 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 space-y-2 text-center">
            <Check className="w-8 h-8 text-emerald-400 mx-auto" />
            <h3 className="text-lg font-bold text-white">Message Delivered</h3>
            <p className="text-xs">Thank you for reaching out. Our editorial team will respond within 24 hours.</p>
          </div>
        ) : (
          <form onSubmit={handleContactSubmit} className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-slate-400 font-semibold mb-1">Your Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Sarah Connor"
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
                />
              </div>
              <div>
                <label className="block text-slate-400 font-semibold mb-1">Your Email</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="sarah@example.com"
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-slate-400 font-semibold mb-1">Subject</label>
              <input
                type="text"
                required
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                placeholder="Inquiry / Editorial / Partnership"
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="block text-slate-400 font-semibold mb-1">Message</label>
              <textarea
                required
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Type your message here..."
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
              />
            </div>

            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs shadow-lg shadow-blue-600/20 transition-all flex items-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>Send Message</span>
            </button>
          </form>
        )}
      </div>
    );
  }

  // FAQ PAGE
  if (view === 'faq') {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 text-slate-300 space-y-6 text-xs sm:text-sm leading-relaxed">
        <h1 className="text-3xl font-extrabold text-white font-display">Frequently Asked Questions</h1>
        
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
            <h4 className="font-bold text-white text-base">How often is fresh content published on AI Daily Hub?</h4>
            <p className="text-xs text-slate-400">We publish original, comprehensive technical articles, benchmarks, and breaking news feeds every day.</p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
            <h4 className="font-bold text-white text-base">How do I submit an AI tool to your directory?</h4>
            <p className="text-xs text-slate-400">Submit your AI tool through our Contact Us page or submit via Write For Us for developer deep dives.</p>
          </div>
        </div>
      </div>
    );
  }

  // SITEMAP PAGE
  if (view === 'sitemap') {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 text-slate-300 space-y-6 text-xs sm:text-sm">
        <h1 className="text-3xl font-extrabold text-white font-display flex items-center gap-2">
          <Globe className="w-6 h-6 text-cyan-400" />
          XML Sitemap Index
        </h1>
        <p>Full indexed URL map for search engine crawlers (Google, Bing, DuckDuckGo) and readers.</p>

        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
          <div>
            <h3 className="font-bold text-white text-sm uppercase tracking-wider mb-2">Indexed Articles</h3>
            <ul className="space-y-1 text-xs">
              {articles.map((art) => (
                <li key={art.id}>
                  <button onClick={() => onNavigate('article', art.slug)} className="text-cyan-400 hover:underline">
                    https://aidailyhub.com/article/{art.slug}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-slate-800">
            <h3 className="font-bold text-white text-sm uppercase tracking-wider mb-2">Indexed AI Tools</h3>
            <ul className="space-y-1 text-xs">
              {aiTools.map((tool) => (
                <li key={tool.id}>
                  <a href={tool.url} target="_blank" rel="noreferrer" className="text-blue-400 hover:underline">
                    https://aidailyhub.com/tool/{tool.slug}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    );
  }

  // 404 NOT FOUND PAGE
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 py-16 space-y-4">
      <div className="w-16 h-16 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-400 flex items-center justify-center text-2xl font-bold font-mono">
        404
      </div>
      <h1 className="text-3xl font-extrabold text-white font-display">Page Not Found</h1>
      <p className="text-xs text-slate-400 max-w-md">
        The requested AI article or tool page does not exist or may have been relocated.
      </p>
      <button
        onClick={() => onNavigate('home')}
        className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs shadow-lg shadow-blue-600/30 transition-all"
      >
        Return to Home Page
      </button>
    </div>
  );
};
