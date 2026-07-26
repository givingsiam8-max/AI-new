import { NewsItem } from '../types';

export const newsFeed: NewsItem[] = [
  {
    id: 'news-1',
    title: 'Anthropic Unveils Claude 3.7 Hybrid Reasoning & Instant Thinking Mode',
    category: 'Claude AI',
    source: 'Anthropic Research',
    timestamp: '15 minutes ago',
    summary: 'Claude 3.7 introduces a dynamic thinking budget system, allowing developers to configure reasoning latency vs precision for complex mathematical and agentic tasks.',
    impactScore: 'Major',
    url: '#'
  },
  {
    id: 'news-2',
    title: 'Google Expands Gemini 3.6 Flash Context Window to 5 Million Tokens in Vertex AI',
    category: 'Google Gemini',
    source: 'Google Cloud Blog',
    timestamp: '1 hour ago',
    summary: 'Developers can now process entire codebases containing up to 100,000 lines or 10 hours of video in a single zero-shot API prompt.',
    impactScore: 'Major',
    url: '#'
  },
  {
    id: 'news-3',
    title: 'OpenAI Releases Realtime Voice WebRTC API for Low-Latency Conversational Apps',
    category: 'OpenAI',
    source: 'OpenAI DevDay',
    timestamp: '3 hours ago',
    summary: 'The new Realtime API enables sub-300ms speech-to-speech interaction via direct WebRTC browser connections without intermediary server websocket bridges.',
    impactScore: 'High',
    url: '#'
  },
  {
    id: 'news-4',
    title: 'Cursor IDE Passes 1 Million Active Software Engineers with New Agent Mode',
    category: 'Coding Assistants',
    source: 'TechCrunch',
    timestamp: '5 hours ago',
    summary: 'Cursor Agent Mode allows developer prompts to automatically inspect git diffs, execute unit tests, fix failing assertions, and open clean pull requests.',
    impactScore: 'High',
    url: '#'
  },
  {
    id: 'news-5',
    title: 'Meta Open-Sources Llama 4 Scout: 400B Parameter Model Outperforming GPT-4o in Code',
    category: 'Machine Learning',
    source: 'Meta AI Hub',
    timestamp: '8 hours ago',
    summary: 'Llama 4 Scout features open weights, Apache 2.0 commercial licensing, and specialized FP8 quantized checkpoints for single-GPU enterprise deployments.',
    impactScore: 'Major',
    url: '#'
  },
  {
    id: 'news-6',
    title: 'NVIDIA Announces Blackwell Ultra GB300 Chips for 10x Faster LLM Inference',
    category: 'Hardware & AI',
    source: 'NVIDIA Newsroom',
    timestamp: '12 hours ago',
    summary: 'The GB300 NVL72 rack system delivers 1.4 exaflops of AI compute and liquid cooling designed specifically for 1-trillion parameter reasoning architectures.',
    impactScore: 'High',
    url: '#'
  }
];
