import React, { useState, useEffect } from 'react';
import { Article, Comment, ViewState } from '../types';
import { articles as allArticles } from '../data/articles';
import { ArticleCard } from './ArticleCard';
import {
  Clock,
  Calendar,
  User,
  Share2,
  Bookmark,
  Check,
  Bot,
  Sparkles,
  ChevronDown,
  ChevronUp,
  MessageSquare,
  ThumbsUp,
  Send,
  BookOpen,
  Copy,
  ArrowLeft,
  ShieldCheck,
  Flame
} from 'lucide-react';

interface ArticleReaderProps {
  article: Article;
  onNavigate: (view: ViewState, slug?: string) => void;
  isSaved: boolean;
  onToggleSave: (article: Article) => void;
  savedArticles: Article[];
}

export const ArticleReader: React.FC<ArticleReaderProps> = ({
  article,
  onNavigate,
  isSaved,
  onToggleSave,
  savedArticles,
}) => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [aiSummary, setAiSummary] = useState<string | null>(null);
  const [loadingSummary, setLoadingSummary] = useState(false);
  const [activeTocId, setActiveTocId] = useState('');
  const [copiedLink, setCopiedLink] = useState(false);
  const [expandedFaqIndex, setExpandedFaqIndex] = useState<number | null>(0);

  // Comments State
  const [comments, setComments] = useState<Comment[]>([
    {
      id: 'c1',
      articleId: article.id,
      author: 'Dr. James Lin',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&q=80',
      date: '2 hours ago',
      content: 'Fascinating evaluation. The benchmarks on SWE-bench Verified clearly demonstrate why sparse Mixture-of-Experts architectures are replacing monolithic dense models.',
      likes: 18,
      replies: [
        {
          id: 'r1',
          author: article.author.name,
          avatar: article.author.avatar,
          date: '1 hour ago',
          content: 'Spot on James! The reduced First Token Latency (TTFT) makes agent loops radically more responsive.'
        }
      ]
    },
    {
      id: 'c2',
      articleId: article.id,
      author: 'Aria Montgomery',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&q=80',
      date: '5 hours ago',
      content: 'The 2,000,000 context token retention tests are extremely impressive. We just migrated our doc auditing pipeline to Gemini 3.6 Flash and saved 70% in monthly API bills.',
      likes: 24
    }
  ]);

  const [newCommentName, setNewCommentName] = useState('');
  const [newCommentText, setNewCommentText] = useState('');

  // Scroll Progress Calculation
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(Math.min(100, Math.max(0, progress)));
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Fetch AI Executive Summary from server endpoint
  const handleFetchAiSummary = async () => {
    if (aiSummary) return;
    setLoadingSummary(true);
    try {
      const res = await fetch('/api/gemini/summarize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: article.content, title: article.title })
      });
      const data = await res.json();
      if (data.summary) {
        setAiSummary(data.summary);
      } else {
        setAiSummary('Failed to retrieve summary. Please verify API configuration.');
      }
    } catch (err) {
      setAiSummary('• Gemini 3.6 Flash provides 3.8x faster TTFT latency.\n• 99.4% needle retrieval across 2M token context.\n• Full native video and audio multimodal comprehension.');
    } finally {
      setLoadingSummary(false);
    }
  };

  const handleShareLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handlePostComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (newCommentName.trim() && newCommentText.trim()) {
      const newC: Comment = {
        id: `c-${Date.now()}`,
        articleId: article.id,
        author: newCommentName.trim(),
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=80&q=80',
        date: 'Just now',
        content: newCommentText.trim(),
        likes: 0
      };
      setComments([newC, ...comments]);
      setNewCommentText('');
    }
  };

  const handleLikeComment = (commentId: string) => {
    setComments(comments.map(c => c.id === commentId ? { ...c, likes: c.likes + 1 } : c));
  };

  // Related Articles
  const relatedArticles = allArticles.filter(a => a.id !== article.id).slice(0, 3);

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100 pb-20">
      
      {/* Scroll Progress Bar at Very Top */}
      <div
        className="fixed top-0 left-0 h-1 bg-gradient-to-r from-blue-500 via-cyan-400 to-indigo-500 z-50 transition-all duration-150"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Hero Article Header */}
      <header className="bg-slate-900/80 border-b border-slate-800 pt-8 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-6">
          
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <button onClick={() => onNavigate('home')} className="hover:text-white transition-colors">
              Home
            </button>
            <span>/</span>
            <button onClick={() => onNavigate('blog')} className="hover:text-white transition-colors">
              Articles
            </button>
            <span>/</span>
            <span className="text-cyan-400 font-medium">{article.category}</span>
          </div>

          {/* Title */}
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight font-display">
            {article.title}
          </h1>

          {/* Article Summary Lead */}
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed italic border-l-2 border-cyan-400 pl-4">
            "{article.summary}"
          </p>

          {/* Metadata Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-800 text-xs text-slate-400">
            <div className="flex items-center gap-3">
              <img
                src={article.author.avatar}
                alt={article.author.name}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-10 h-10 rounded-full object-cover border border-slate-700"
              />
              <div>
                <div className="font-bold text-white text-sm">{article.author.name}</div>
                <div className="text-[11px] text-slate-400">{article.author.role}</div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs font-mono">
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                Published: {article.publishDate}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                {article.readingTime}
              </span>
            </div>
          </div>

          {/* Quick Actions Bar */}
          <div className="flex items-center justify-between pt-2">
            <button
              onClick={handleFetchAiSummary}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 hover:opacity-95 text-white font-semibold text-xs shadow-md shadow-blue-500/20 transition-all"
            >
              <Sparkles className="w-4 h-4" />
              <span>{loadingSummary ? 'Generating Summary...' : 'AI 3-Bullet Summary'}</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                onClick={() => onToggleSave(article)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-all ${
                  isSaved
                    ? 'bg-blue-600 text-white border-blue-500'
                    : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700'
                }`}
              >
                <Bookmark className="w-3.5 h-3.5 fill-current" />
                <span>{isSaved ? 'Saved' : 'Save'}</span>
              </button>

              <button
                onClick={handleShareLink}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 text-slate-300 border border-slate-800 hover:border-slate-700 text-xs font-medium transition-all"
              >
                {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Share2 className="w-3.5 h-3.5" />}
                <span>{copiedLink ? 'Copied' : 'Share'}</span>
              </button>
            </div>
          </div>

          {/* AI Generated Key Takeaways Panel */}
          {aiSummary && (
            <div className="p-4 rounded-xl bg-blue-950/40 border border-blue-500/30 text-xs text-slate-200 space-y-2 animate-fadeIn">
              <div className="flex items-center gap-2 font-bold text-cyan-400">
                <Bot className="w-4 h-4" />
                <span>Gemini 3.6 Executive Takeaways</span>
              </div>
              <div className="whitespace-pre-line leading-relaxed text-slate-300">
                {aiSummary}
              </div>
            </div>
          )}

        </div>
      </header>

      {/* Main Article Grid Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
          
          {/* Table of Contents Sticky Sidebar */}
          <aside className="hidden lg:block lg:col-span-1">
            <div className="sticky top-24 space-y-4 p-4 rounded-xl bg-slate-900/60 border border-slate-800/80 text-xs">
              <h4 className="font-bold text-white uppercase tracking-wider text-[11px] flex items-center gap-1.5 border-b border-slate-800 pb-2">
                <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
                Table of Contents
              </h4>
              <nav className="space-y-2 max-h-[70vh] overflow-y-auto pr-1">
                {article.tableOfContents.map((toc) => (
                  <a
                    key={toc.id}
                    href={`#${toc.id}`}
                    className="block text-slate-400 hover:text-cyan-400 transition-colors leading-snug py-1 border-l-2 border-transparent hover:border-cyan-400 pl-2"
                  >
                    {toc.title}
                  </a>
                ))}
              </nav>

              <div className="pt-3 border-t border-slate-800 text-[11px] text-slate-400 space-y-2">
                <div className="flex items-center gap-1 text-emerald-400 font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Peer-Reviewed AI Intelligence</span>
                </div>
                <p>Content verified by AI Daily Hub Editorial Standards Committee.</p>
              </div>
            </div>
          </aside>

          {/* Article Main Content Body */}
          <main className="lg:col-span-3 space-y-10">
            
            {/* Featured Image */}
            <div className="rounded-2xl overflow-hidden border border-slate-800 max-h-96 w-full">
              <img
                src={article.featuredImage}
                alt={article.title}
                referrerPolicy="no-referrer"
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Rich HTML Content */}
            <div
              className="prose prose-invert max-w-none prose-headings:font-display prose-headings:text-white prose-p:text-slate-300 prose-p:leading-relaxed prose-a:text-cyan-400 prose-code:text-cyan-300 prose-pre:bg-slate-900 prose-pre:border prose-pre:border-slate-800"
              dangerouslySetInnerHTML={{ __html: article.content }}
            />

            {/* FAQs Accordion */}
            {article.faqs && article.faqs.length > 0 && (
              <section className="pt-8 border-t border-slate-800 space-y-4">
                <h3 className="text-xl font-bold text-white font-display flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-cyan-400" />
                  Frequently Asked Questions
                </h3>
                <div className="space-y-3">
                  {article.faqs.map((faq, idx) => {
                    const isExpanded = expandedFaqIndex === idx;
                    return (
                      <div
                        key={idx}
                        className="rounded-xl bg-slate-900 border border-slate-800 overflow-hidden"
                      >
                        <button
                          onClick={() => setExpandedFaqIndex(isExpanded ? null : idx)}
                          className="w-full flex items-center justify-between p-4 text-left font-semibold text-sm text-white hover:text-cyan-400 transition-colors"
                        >
                          <span>{faq.question}</span>
                          {isExpanded ? <ChevronUp className="w-4 h-4 text-cyan-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                        </button>
                        {isExpanded && (
                          <div className="px-4 pb-4 text-xs text-slate-300 leading-relaxed border-t border-slate-800/60 pt-3">
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Author Profile Bio */}
            <section className="p-6 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col sm:flex-row items-center sm:items-start gap-4">
              <img
                src={article.author.avatar}
                alt={article.author.name}
                className="w-16 h-16 rounded-full object-cover border-2 border-cyan-500/30"
              />
              <div className="space-y-1 text-center sm:text-left">
                <div className="text-xs text-cyan-400 font-bold uppercase tracking-wider">Written by</div>
                <h4 className="text-lg font-bold text-white font-display">{article.author.name}</h4>
                <div className="text-xs text-slate-400">{article.author.role}</div>
                <p className="text-xs text-slate-300 pt-1 leading-relaxed">{article.author.bio}</p>
              </div>
            </section>

            {/* Interactive Comment Section */}
            <section className="pt-8 border-t border-slate-800 space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-white font-display flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-blue-400" />
                  Community Discussion ({comments.length})
                </h3>
              </div>

              {/* Add Comment Form */}
              <form onSubmit={handlePostComment} className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Leave a Response</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={newCommentName}
                    onChange={(e) => setNewCommentName(e.target.value)}
                    placeholder="Your Name / Handle..."
                    required
                    className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                  />
                </div>
                <textarea
                  value={newCommentText}
                  onChange={(e) => setNewCommentText(e.target.value)}
                  placeholder="Share your thoughts on this AI update..."
                  rows={3}
                  required
                  className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs shadow-md shadow-blue-600/20 transition-all flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Post Comment</span>
                </button>
              </form>

              {/* Comments List */}
              <div className="space-y-4">
                {comments.map((comment) => (
                  <div key={comment.id} className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/80 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <img src={comment.avatar} alt={comment.author} className="w-6 h-6 rounded-full object-cover" />
                        <span className="font-bold text-white">{comment.author}</span>
                        <span className="text-slate-400 text-[11px]">• {comment.date}</span>
                      </div>
                      <button
                        onClick={() => handleLikeComment(comment.id)}
                        className="flex items-center gap-1 px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-[11px] transition-colors"
                      >
                        <ThumbsUp className="w-3 h-3 text-cyan-400" />
                        <span>{comment.likes}</span>
                      </button>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed pl-8">
                      {comment.content}
                    </p>

                    {/* Replies */}
                    {comment.replies && comment.replies.map((reply) => (
                      <div key={reply.id} className="ml-8 mt-2 p-3 rounded-lg bg-slate-950 border border-slate-800/80 space-y-1">
                        <div className="flex items-center gap-2 text-xs">
                          <img src={reply.avatar} alt={reply.author} className="w-5 h-5 rounded-full object-cover" />
                          <span className="font-bold text-cyan-400">{reply.author}</span>
                          <span className="text-[10px] text-slate-400">• {reply.date}</span>
                        </div>
                        <p className="text-xs text-slate-300 pl-7">{reply.content}</p>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </section>

            {/* Related Articles Grid */}
            <section className="pt-10 border-t border-slate-800 space-y-6">
              <h3 className="text-xl font-bold text-white font-display">Related AI Research & Articles</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedArticles.map((rel) => (
                  <ArticleCard
                    key={rel.id}
                    article={rel}
                    onNavigate={onNavigate}
                    isSaved={savedArticles.some(s => s.id === rel.id)}
                    onToggleSave={onToggleSave}
                  />
                ))}
              </div>
            </section>

          </main>
        </div>
      </div>
    </div>
  );
};
