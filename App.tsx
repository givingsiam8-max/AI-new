import React, { useState, useEffect } from 'react';
import { ViewState, Article } from './types';
import { articles } from './data/articles';
import { categories } from './data/categories';
import { aiTools } from './data/aiTools';

import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { ArticleCard } from './components/ArticleCard';
import { ArticleReader } from './components/ArticleReader';
import { ToolsDirectory } from './components/ToolsDirectory';
import { NewsFeedView } from './components/NewsFeedView';
import { ComparisonsView } from './components/ComparisonsView';
import { AIAssistantModal } from './components/AIAssistantModal';
import { SearchModal } from './components/SearchModal';
import { SavedModal } from './components/SavedModal';
import { LegalPages } from './components/LegalPages';
import { SEOHead } from './components/SEOHead';

import { Sparkles, SlidersHorizontal, ArrowRight, Zap, Flame, Newspaper, BookOpen } from 'lucide-react';

export function App() {
  const [currentView, setCurrentView] = useState<ViewState>('home');
  const [selectedArticleSlug, setSelectedArticleSlug] = useState<string>('gemini-3-6-flash-developer-benchmark-2026');
  
  // Theme & Bookmarks State
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [savedArticles, setSavedArticles] = useState<Article[]>(() => {
    try {
      const stored = localStorage.getItem('aidailyhub_saved_articles');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [savedToolIds, setSavedToolIds] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem('aidailyhub_saved_tools');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  // Modal States
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [isAssistantOpen, setIsAssistantOpen] = useState<boolean>(false);
  const [isSavedOpen, setIsSavedOpen] = useState<boolean>(false);

  // Category Filter for Articles Page
  const [selectedBlogCategory, setSelectedBlogCategory] = useState<string>('All');

  // PWA Prompt Listener
  const [deferredPwaPrompt, setDeferredPwaPrompt] = useState<any>(null);

  useEffect(() => {
    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPwaPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    return () => window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
  }, []);

  const handleInstallPwa = () => {
    if (deferredPwaPrompt) {
      deferredPwaPrompt.prompt();
      deferredPwaPrompt.userChoice.then(() => {
        setDeferredPwaPrompt(null);
      });
    }
  };

  // Sync Bookmarks to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem('aidailyhub_saved_articles', JSON.stringify(savedArticles));
    } catch {}
  }, [savedArticles]);

  useEffect(() => {
    try {
      localStorage.setItem('aidailyhub_saved_tools', JSON.stringify(savedToolIds));
    } catch {}
  }, [savedToolIds]);

  // View Navigation
  const handleNavigate = (view: ViewState, slug?: string) => {
    setCurrentView(view);
    if (slug) {
      setSelectedArticleSlug(slug);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Bookmark Toggles
  const handleToggleSaveArticle = (article: Article) => {
    if (savedArticles.some((a) => a.id === article.id)) {
      setSavedArticles(savedArticles.filter((a) => a.id !== article.id));
    } else {
      setSavedArticles([...savedArticles, article]);
    }
  };

  const handleToggleSaveTool = (toolId: string) => {
    if (savedToolIds.includes(toolId)) {
      setSavedToolIds(savedToolIds.filter((id) => id !== toolId));
    } else {
      setSavedToolIds([...savedToolIds, toolId]);
    }
  };

  // Selected Article Data
  const currentArticle = articles.find((a) => a.slug === selectedArticleSlug) || articles[0];

  // Articles for Blog List View
  const filteredArticles = selectedBlogCategory === 'All'
    ? articles
    : articles.filter((a) => a.category === selectedBlogCategory);

  return (
    <div className={`min-h-screen flex flex-col font-sans transition-colors duration-300 ${darkMode ? 'dark bg-slate-950 text-slate-100' : 'bg-slate-950 text-slate-100'}`}>
      
      {/* Dynamic SEO Head Management */}
      <SEOHead
        currentView={currentView}
        currentArticle={currentArticle}
        selectedCategory={selectedBlogCategory}
      />

      {/* Header */}
      <Header
        currentView={currentView}
        onNavigate={handleNavigate}
        savedCount={savedArticles.length + savedToolIds.length}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenAssistant={() => setIsAssistantOpen(true)}
        onOpenBookmarks={() => setIsSavedOpen(true)}
        darkMode={darkMode}
        onToggleTheme={() => setDarkMode(!darkMode)}
        deferredPwaPrompt={deferredPwaPrompt}
        onInstallPwa={handleInstallPwa}
      />

      {/* Main Content Router */}
      <main className="flex-1">
        
        {/* VIEW 1: HOME PAGE */}
        {currentView === 'home' && (
          <div className="space-y-12 pb-16">
            <HeroSection
              onNavigate={handleNavigate}
              onOpenSearch={() => setIsSearchOpen(true)}
              onOpenAssistant={() => setIsAssistantOpen(true)}
            />

            {/* Featured Articles Section */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
              <div className="flex items-end justify-between border-b border-slate-800 pb-4">
                <div>
                  <div className="text-xs font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4" />
                    <span>Daily Insights</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-display">
                    Featured AI Articles & Research
                  </h2>
                </div>

                <button
                  onClick={() => handleNavigate('blog')}
                  className="hidden sm:flex items-center gap-1.5 text-xs font-bold text-cyan-400 hover:text-cyan-300 transition-colors"
                >
                  <span>Explore All Articles ({articles.length})</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Primary Featured Article Card Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {articles.map((art) => (
                  <ArticleCard
                    key={art.id}
                    article={art}
                    onNavigate={handleNavigate}
                    isSaved={savedArticles.some((a) => a.id === art.id)}
                    onToggleSave={handleToggleSaveArticle}
                  />
                ))}
              </div>
            </section>

            {/* AI Tools Preview Teaser Section */}
            <section className="bg-slate-900/60 border-y border-slate-800 py-12 px-4 sm:px-6 lg:px-8">
              <div className="max-w-7xl mx-auto space-y-6">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <div className="text-xs font-bold text-blue-400 uppercase tracking-wider flex items-center gap-1.5">
                      <SlidersHorizontal className="w-4 h-4" />
                      <span>Software Benchmark Directory</span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-display">
                      Verified AI Tools & Foundation Models
                    </h2>
                  </div>

                  <button
                    onClick={() => handleNavigate('tools')}
                    className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs shadow-lg shadow-blue-600/20 transition-all flex items-center gap-1.5"
                  >
                    <span>Browse 50+ AI Tools</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {aiTools.slice(0, 4).map((tool) => (
                    <div
                      key={tool.id}
                      onClick={() => handleNavigate('tools')}
                      className="p-4 rounded-xl bg-slate-950 border border-slate-800 hover:border-blue-500/40 cursor-pointer transition-all space-y-2"
                    >
                      <div className="flex items-center gap-3">
                        <img src={tool.logo} alt={tool.name} className="w-10 h-10 rounded-lg object-cover" />
                        <div>
                          <h4 className="font-bold text-white text-sm font-display">{tool.name}</h4>
                          <span className="text-[10px] text-cyan-400 font-semibold">{tool.pricing}</span>
                        </div>
                      </div>
                      <p className="text-xs text-slate-400 line-clamp-2">{tool.tagline}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Quick Interactive Model Head-to-Head Banner */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="p-8 rounded-3xl bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 border border-blue-500/30 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
                <div className="space-y-2 text-center md:text-left">
                  <span className="px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-bold border border-blue-500/30">
                    2026 Model Matrix
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-display">
                    ChatGPT 4o vs Gemini 3.6 Flash vs Claude 3.7
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
                    Compare latency, SWE-bench coding capability, needle retrieval accuracy, and pricing per 1M context tokens.
                  </p>
                </div>

                <button
                  onClick={() => handleNavigate('comparisons')}
                  className="px-6 py-3 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm shadow-xl shadow-cyan-500/20 transition-all whitespace-nowrap"
                >
                  View Head-to-Head
                </button>
              </div>
            </section>
          </div>
        )}

        {/* VIEW 2: BLOG & TUTORIALS LIST VIEW */}
        {(currentView === 'blog' || currentView === 'tutorials') && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <h1 className="text-3xl sm:text-5xl font-extrabold text-white font-display">
                {currentView === 'tutorials' ? 'AI Tutorials & Prompt Masterclasses' : 'All Artificial Intelligence Articles'}
              </h1>
              <p className="text-xs sm:text-sm text-slate-400">
                Explore verified technical benchmarks, architectural breakdowns, and step-by-step developer guides.
              </p>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              <button
                onClick={() => setSelectedBlogCategory('All')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  selectedBlogCategory === 'All'
                    ? 'bg-blue-600 text-white shadow'
                    : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                All Topics ({articles.length})
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedBlogCategory(cat.name)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    selectedBlogCategory === cat.name
                      ? 'bg-blue-600 text-white shadow'
                      : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                  }`}
                >
                  {cat.name} ({cat.count})
                </button>
              ))}
            </div>

            {/* Articles Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredArticles.map((art) => (
                <ArticleCard
                  key={art.id}
                  article={art}
                  onNavigate={handleNavigate}
                  isSaved={savedArticles.some((a) => a.id === art.id)}
                  onToggleSave={handleToggleSaveArticle}
                />
              ))}
            </div>
          </div>
        )}

        {/* VIEW 3: SINGLE ARTICLE READER */}
        {currentView === 'article' && (
          <ArticleReader
            article={currentArticle}
            onNavigate={handleNavigate}
            isSaved={savedArticles.some((a) => a.id === currentArticle.id)}
            onToggleSave={handleToggleSaveArticle}
            savedArticles={savedArticles}
          />
        )}

        {/* VIEW 4: AI TOOLS DIRECTORY */}
        {currentView === 'tools' && (
          <ToolsDirectory
            onNavigate={handleNavigate}
            savedToolIds={savedToolIds}
            onToggleSaveTool={handleToggleSaveTool}
          />
        )}

        {/* VIEW 5: BREAKING NEWS */}
        {currentView === 'news' && <NewsFeedView onNavigate={handleNavigate} />}

        {/* VIEW 6: COMPARISONS */}
        {currentView === 'comparisons' && <ComparisonsView onNavigate={handleNavigate} />}

        {/* LEGAL & EDITORIAL PAGES */}
        {[
          'privacy',
          'cookie',
          'terms',
          'disclaimer',
          'dmca',
          'write-for-us',
          'advertise',
          'about',
          'contact',
          'faq',
          'sitemap',
        ].includes(currentView) && (
          <LegalPages view={currentView} onNavigate={handleNavigate} />
        )}

      </main>

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Modals & Triggers */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onNavigate={handleNavigate}
      />

      <AIAssistantModal
        isOpen={isAssistantOpen}
        onClose={() => setIsAssistantOpen(false)}
      />

      <SavedModal
        isOpen={isSavedOpen}
        onClose={() => setIsSavedOpen(false)}
        savedArticles={savedArticles}
        onRemoveArticle={handleToggleSaveArticle}
        savedToolIds={savedToolIds}
        onRemoveTool={handleToggleSaveTool}
        onNavigate={handleNavigate}
      />

    </div>
  );
}

export default App;
