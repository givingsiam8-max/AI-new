import { Comparison } from '../types';

export const comparisons: Comparison[] = [
  {
    id: 'comp-llm-showdown',
    slug: 'chatgpt-vs-gemini-vs-claude',
    title: 'ChatGPT (GPT-4o/o1) vs Google Gemini 1.5/3.6 vs Claude 3.5/3.7 Sonnet',
    tools: [
      {
        name: 'ChatGPT (GPT-4o)',
        logo: '/images/chatgpt_hero.jpg',
        badge: 'Best All-Rounder',
        summary: 'Top choice for general daily assistance, custom GPT workflows, voice mode, and data analysis.',
        bestFor: 'General productivity, voice interactions, custom GPT creation.'
      },
      {
        name: 'Google Gemini 1.5/3.6',
        logo: '/images/gemini_ai_hero.jpg',
        badge: 'Largest Context Window',
        summary: 'Unbeatable 2M+ token context window, Google Search grounding, and native Workspace integration.',
        bestFor: 'Large document analysis, long video digestion, Google Docs/Gmail workflows.'
      },
      {
        name: 'Claude 3.5/3.7 Sonnet',
        logo: '/images/claude_hero.jpg',
        badge: '#1 for Coding & Reasoning',
        summary: 'Industry leading coding benchmarks, Artifacts UI for live code previews, and natural prose.',
        bestFor: 'Software engineering, full-stack web development, nuanced technical writing.'
      }
    ],
    verdict: 'Choose Claude 3.5/3.7 Sonnet if code quality and reasoning are paramount. Choose Gemini 1.5/3.6 if you analyze massive books, long videos, or rely heavily on Google Workspace. Choose ChatGPT if you want the best all-in-one assistant with custom GPTs, voice mode, and Python data execution.',
    criteria: [
      {
        featureName: 'Coding & Algorithm Benchmarks (SWE-bench / HumanEval)',
        description: 'Ability to solve multi-file software bugs and pass complex algorithmic challenges.',
        scores: {
          'ChatGPT (GPT-4o)': '90/100 (Strong)',
          'Google Gemini 1.5/3.6': '88/100 (Very Good)',
          'Claude 3.5/3.7 Sonnet': '97/100 (Industry Champion)'
        }
      },
      {
        featureName: 'Context Window Size & Retrieval Accuracy',
        description: 'Maximum context length and accuracy during needle-in-a-haystack retrieval.',
        scores: {
          'ChatGPT (GPT-4o)': '128K tokens',
          'Google Gemini 1.5/3.6': '2,000,000+ tokens (Unmatched)',
          'Claude 3.5/3.7 Sonnet': '200K tokens'
        }
      },
      {
        featureName: 'Multimodal Audio & Video Input',
        description: 'Native comprehension of audio files, live camera streams, and long video recordings.',
        scores: {
          'ChatGPT (GPT-4o)': 'Advanced Voice Mode & Image input',
          'Google Gemini 1.5/3.6': 'Direct Video & Audio file analysis up to 3 hours',
          'Claude 3.5/3.7 Sonnet': 'High resolution Image understanding & Computer Use'
        }
      },
      {
        featureName: 'Ecosystem & Tools',
        description: 'Integration with third-party software, extensions, and custom bot builders.',
        scores: {
          'ChatGPT (GPT-4o)': 'GPT Store, Code Interpreter, Custom GPTs',
          'Google Gemini 1.5/3.6': 'Google Drive, Gmail, Docs, Maps & YouTube',
          'Claude 3.5/3.7 Sonnet': 'Artifacts UI, Computer Use API, Projects'
        }
      }
    ]
  },
  {
    id: 'comp-coding-assistants',
    slug: 'cursor-vs-github-copilot-vs-claude-code',
    title: 'Cursor IDE vs GitHub Copilot vs Claude Code CLI',
    tools: [
      {
        name: 'Cursor IDE',
        logo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=80&q=80',
        badge: 'Best AI Editor',
        summary: 'Autonomous multi-file editing with Composer mode, instant codebase indexing, and terminal error fixing.',
        bestFor: 'Full-time developers building complex multi-file applications.'
      },
      {
        name: 'GitHub Copilot',
        logo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=80&q=80',
        badge: 'Best VS Code Extension',
        summary: 'Smooth inline autocompletion, PR summaries, multi-model selection (Claude, GPT-4o, Gemini).',
        bestFor: 'Engineers who want non-intrusive inline tab completion in standard VS Code or JetBrains.'
      },
      {
        name: 'Claude Code CLI',
        logo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=80&q=80',
        badge: 'Best Terminal Agent',
        summary: 'Terminal-native agentic coding tool that directly reads, edits, runs bash commands, and creates commits.',
        bestFor: 'Command line power users, DevOps engineers, and automated refactoring.'
      }
    ],
    verdict: 'Cursor IDE offers the slickest GUI development experience with Composer. Claude Code is ideal for command-line power users who want autonomous git/terminal execution. GitHub Copilot remains the enterprise default for seamless tab autocomplete.',
    criteria: [
      {
        featureName: 'Multi-File Edit Automation',
        description: 'Ability to orchestrate changes across 10+ files simultaneously in a single prompt.',
        scores: {
          'Cursor IDE': 'Composer Mode (Flawless)',
          'GitHub Copilot': 'Copilot Edit (Good)',
          'Claude Code CLI': 'Terminal Agent Execution (Excellent)'
        }
      },
      {
        featureName: 'Codebase Context Awareness',
        description: 'How well the AI searches and indexes symbols across the repository.',
        scores: {
          'Cursor IDE': '@Codebase semantic vector search',
          'GitHub Copilot': '#workspace indexing',
          'Claude Code CLI': 'Direct ripgrep & AST scanning'
        }
      }
    ]
  }
];
