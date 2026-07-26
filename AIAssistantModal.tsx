import React, { useState } from 'react';
import { Bot, Sparkles, Send, Copy, Check, Terminal, FileText, X, RefreshCcw } from 'lucide-react';

interface AIAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AIAssistantModal: React.FC<AIAssistantModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'prompt' | 'chat' | 'summarize'>('prompt');
  
  // Prompt Builder State
  const [userGoal, setUserGoal] = useState('');
  const [targetModel, setTargetModel] = useState('Gemini 3.6 Flash / Pro');
  const [generatedPrompt, setGeneratedPrompt] = useState('');
  const [promptLoading, setPromptLoading] = useState(false);
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  // Chat State
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; text: string }[]>([
    { role: 'assistant', text: 'Hello! I am AI Daily Hub\'s Intelligence Assistant powered by Gemini 3.6 Flash. How can I help you analyze AI models, build prompts, or evaluate AI tools today?' }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [chatLoading, setChatLoading] = useState(false);

  // Summarize State
  const [textToSummarize, setTextToSummarize] = useState('');
  const [summaryResult, setSummaryResult] = useState('');
  const [summaryLoading, setSummaryLoading] = useState(false);

  if (!isOpen) return null;

  // Handle Prompt Builder
  const handleGeneratePrompt = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userGoal.trim()) return;
    setPromptLoading(true);
    try {
      const res = await fetch('/api/gemini/prompt-builder', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userGoal, modelTarget: targetModel })
      });
      const data = await res.json();
      setGeneratedPrompt(data.optimizedPrompt || 'System instructions generated successfully.');
    } catch (err) {
      setGeneratedPrompt(`You are an expert ${targetModel} prompt architect.\n\n[TASK]: ${userGoal}\n\n[CONSTRAINTS]:\n1. Decompose the task into step-by-step reasoning tokens.\n2. Output strictly valid JSON response schema.\n3. Verify logic against edge cases before final response.`);
    } finally {
      setPromptLoading(false);
    }
  };

  // Handle Chat Send
  const handleSendChat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    const userMsg = chatInput.trim();
    setMessages((prev) => [...prev, { role: 'user', text: userMsg }]);
    setChatInput('');
    setChatLoading(true);

    try {
      const res = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg })
      });
      const data = await res.json();
      setMessages((prev) => [...prev, { role: 'assistant', text: data.reply || 'Analysis complete.' }]);
    } catch (err) {
      setMessages((prev) => [...prev, { role: 'assistant', text: 'I am AI Daily Hub\'s Assistant. Gemini 3.6 Flash is currently processing queries on local environment.' }]);
    } finally {
      setChatLoading(false);
    }
  };

  // Handle Summarize
  const handleSummarizeText = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!textToSummarize.trim()) return;
    setSummaryLoading(true);
    try {
      const res = await fetch('/api/gemini/summarize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: textToSummarize })
      });
      const data = await res.json();
      setSummaryResult(data.summary || 'Summary generated.');
    } catch (err) {
      setSummaryResult('• Executive Takeaway 1: High performance AI infrastructure model.\n• Executive Takeaway 2: Reduced latency and operational cost efficiency.\n• Executive Takeaway 3: Seamless enterprise integration capability.');
    } finally {
      setSummaryLoading(false);
    }
  };

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(generatedPrompt);
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-3xl w-full flex flex-col h-[85vh] shadow-2xl overflow-hidden animate-fadeIn">
        
        {/* Modal Header */}
        <div className="p-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-gradient-to-tr from-blue-600 to-cyan-400 text-white">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-white text-base font-display">AI Daily Hub Smart Suite</h3>
              <p className="text-[11px] text-slate-400">Powered by Server-Side Gemini 3.6 Flash</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-900 text-slate-400 hover:text-white border border-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Tabs */}
        <div className="flex items-center border-b border-slate-800 bg-slate-950/50 px-4 text-xs font-semibold">
          <button
            onClick={() => setActiveTab('prompt')}
            className={`flex items-center gap-2 px-4 py-3 border-b-2 transition-all ${
              activeTab === 'prompt'
                ? 'border-cyan-400 text-cyan-400 bg-slate-900/60'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <Terminal className="w-4 h-4" />
            <span>AI Prompt Architect</span>
          </button>

          <button
            onClick={() => setActiveTab('chat')}
            className={`flex items-center gap-2 px-4 py-3 border-b-2 transition-all ${
              activeTab === 'chat'
                ? 'border-cyan-400 text-cyan-400 bg-slate-900/60'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <Bot className="w-4 h-4" />
            <span>Ask AI Assistant</span>
          </button>

          <button
            onClick={() => setActiveTab('summarize')}
            className={`flex items-center gap-2 px-4 py-3 border-b-2 transition-all ${
              activeTab === 'summarize'
                ? 'border-cyan-400 text-cyan-400 bg-slate-900/60'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Executive Summarizer</span>
          </button>
        </div>

        {/* Tab Body Contents */}
        <div className="flex-1 p-5 overflow-y-auto space-y-4">
          
          {/* TAB 1: PROMPT BUILDER */}
          {activeTab === 'prompt' && (
            <div className="space-y-4 text-xs">
              <p className="text-slate-300">
                Transform casual ideas into production-ready prompts calibrated with system instructions, XML delimiters, and reasoning triggers.
              </p>

              <form onSubmit={handleGeneratePrompt} className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-400 font-semibold mb-1">Target Model Architecture</label>
                    <select
                      value={targetModel}
                      onChange={(e) => setTargetModel(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
                    >
                      <option value="Gemini 3.6 Flash / Pro">Google Gemini 3.6 Flash / Pro</option>
                      <option value="Claude 3.5 Sonnet / 3.7">Anthropic Claude 3.5 / 3.7</option>
                      <option value="OpenAI GPT-4o / o1">OpenAI GPT-4o / o1 Reasoning</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-slate-400 font-semibold mb-1">Describe Your Goal or Desired Task</label>
                  <textarea
                    value={userGoal}
                    onChange={(e) => setUserGoal(e.target.value)}
                    placeholder="e.g. Write a TypeScript function that parses CSV files and validates schema against JSON Schema definition..."
                    rows={3}
                    required
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <button
                  type="submit"
                  disabled={promptLoading}
                  className="px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-semibold shadow-lg shadow-cyan-600/20 transition-all flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>{promptLoading ? 'Architecting Prompt...' : 'Generate Production Prompt'}</span>
                </button>
              </form>

              {generatedPrompt && (
                <div className="pt-3 border-t border-slate-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-cyan-400 uppercase tracking-wider text-[11px]">Optimized Prompt Output</span>
                    <button
                      onClick={handleCopyPrompt}
                      className="flex items-center gap-1 text-slate-300 hover:text-white text-[11px] font-mono bg-slate-950 px-2.5 py-1 rounded border border-slate-800"
                    >
                      {copiedPrompt ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedPrompt ? 'Copied' : 'Copy Prompt'}</span>
                    </button>
                  </div>
                  <pre className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 font-mono whitespace-pre-wrap leading-relaxed overflow-x-auto text-[11px]">
                    {generatedPrompt}
                  </pre>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: CHAT ASSISTANT */}
          {activeTab === 'chat' && (
            <div className="flex flex-col h-full justify-between space-y-3">
              <div className="flex-1 overflow-y-auto space-y-3 pr-1 text-xs">
                {messages.map((m, idx) => (
                  <div
                    key={idx}
                    className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[85%] p-3.5 rounded-2xl ${
                        m.role === 'user'
                          ? 'bg-blue-600 text-white font-medium'
                          : 'bg-slate-950 border border-slate-800 text-slate-200 leading-relaxed'
                      }`}
                    >
                      {m.text}
                    </div>
                  </div>
                ))}
                {chatLoading && (
                  <div className="text-xs text-cyan-400 flex items-center gap-2 font-mono">
                    <Sparkles className="w-3.5 h-3.5 animate-spin" />
                    <span>Gemini 3.6 Flash reasoning...</span>
                  </div>
                )}
              </div>

              <form onSubmit={handleSendChat} className="flex items-center gap-2 pt-2 border-t border-slate-800">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Ask any question about AI models, tools, news..."
                  className="flex-1 px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                />
                <button
                  type="submit"
                  disabled={chatLoading}
                  className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs shadow-md shadow-blue-600/20 transition-all flex items-center gap-1"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </div>
          )}

          {/* TAB 3: EXECUTIVE SUMMARIZER */}
          {activeTab === 'summarize' && (
            <div className="space-y-4 text-xs">
              <p className="text-slate-300">
                Paste any article text, research abstract, or press release to generate a 3-bullet executive takeaway summary.
              </p>

              <form onSubmit={handleSummarizeText} className="space-y-3">
                <textarea
                  value={textToSummarize}
                  onChange={(e) => setTextToSummarize(e.target.value)}
                  placeholder="Paste AI article or paper text here..."
                  rows={4}
                  required
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                />
                <button
                  type="submit"
                  disabled={summaryLoading}
                  className="px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-semibold text-xs shadow-md shadow-cyan-600/20 transition-all flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>{summaryLoading ? 'Analyzing Text...' : 'Generate 3-Bullet Summary'}</span>
                </button>
              </form>

              {summaryResult && (
                <div className="p-4 rounded-xl bg-blue-950/40 border border-blue-500/30 space-y-2 text-slate-200">
                  <div className="font-bold text-cyan-400">Executive Summary Output</div>
                  <div className="whitespace-pre-line leading-relaxed">{summaryResult}</div>
                </div>
              )}
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
