export type ViewState =
  | 'home'
  | 'blog'
  | 'article'
  | 'tools'
  | 'news'
  | 'tutorials'
  | 'comparisons'
  | 'about'
  | 'contact'
  | 'privacy'
  | 'cookie'
  | 'terms'
  | 'disclaimer'
  | 'dmca'
  | 'advertise'
  | 'write-for-us'
  | 'faq'
  | 'sitemap'
  | 'rss'
  | '404';

export interface Author {
  name: string;
  avatar: string;
  role: string;
  bio: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface TOCItem {
  id: string;
  title: string;
  level: number;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  category: string;
  tags: string[];
  author: Author;
  publishDate: string;
  updatedDate: string;
  readingTime: string;
  featuredImage: string;
  summary: string;
  content: string; // Rich Markdown/HTML string
  tableOfContents: TOCItem[];
  faqs: FAQItem[];
  views: number;
  likes: number;
  isFeatured?: boolean;
  isTrending?: boolean;
  isEditorPick?: boolean;
  isTutorial?: boolean;
}

export interface AITool {
  id: string;
  name: string;
  slug: string;
  logo: string;
  category: string;
  tagline: string;
  description: string;
  rating: number;
  reviewCount: number;
  pricing: 'Free' | 'Freemium' | 'Paid';
  pricingDetails: string;
  url: string;
  features: string[];
  pros: string[];
  cons: string[];
  tags: string[];
  isFeatured?: boolean;
  isTrending?: boolean;
  launchDate: string;
}

export interface NewsItem {
  id: string;
  title: string;
  category: string;
  source: string;
  timestamp: string;
  summary: string;
  impactScore: 'High' | 'Medium' | 'Major';
  url: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  iconName: string;
  count: number;
  badgeColor: string;
}

export interface CommentReply {
  id: string;
  author: string;
  avatar: string;
  date: string;
  content: string;
}

export interface Comment {
  id: string;
  articleId: string;
  author: string;
  avatar: string;
  date: string;
  content: string;
  likes: number;
  replies?: CommentReply[];
}

export interface Comparison {
  id: string;
  slug: string;
  title: string;
  tools: {
    name: string;
    logo: string;
    badge: string;
    summary: string;
    bestFor: string;
  }[];
  verdict: string;
  criteria: {
    featureName: string;
    description: string;
    scores: Record<string, string>;
  }[];
}

export interface SearchFilters {
  query: string;
  category: string;
  pricing: string;
  sortBy: 'latest' | 'popular' | 'rating' | 'readingTime';
  tag: string;
}
