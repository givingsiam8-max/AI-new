import React, { useEffect } from 'react';
import { ViewState, Article } from '../types';
import { aiTools } from '../data/aiTools';
import { categories } from '../data/categories';

interface SEOHeadProps {
  currentView: ViewState;
  currentArticle?: Article;
  selectedCategory?: string;
  selectedToolSlug?: string;
}

export const SEOHead: React.FC<SEOHeadProps> = ({
  currentView,
  currentArticle,
  selectedCategory,
  selectedToolSlug,
}) => {
  useEffect(() => {
    let title = 'AI Daily Hub – Latest AI News, Tools, Tutorials & Benchmarks';
    let description =
      'AI Daily Hub publishes fresh Artificial Intelligence news, ChatGPT, Gemini & Claude updates, 50+ AI tools directory, deep learning tutorials, and prompt engineering guides every day.';
    let keywords =
      'Artificial Intelligence, AI News, AI Tools, ChatGPT, Google Gemini, Claude AI, OpenAI, Machine Learning, Deep Learning, Prompt Engineering, AI Coding, Generative AI, Robotics, Computer Vision';
    let canonicalUrl = 'https://aidailyhub.com/';
    let ogType = 'website';
    let ogImage = 'https://aidailyhub.com/images/gemini_ai_hero.jpg';
    let jsonLdData: any[] = [];

    const siteUrl = 'https://aidailyhub.com';

    // Base Website & Organization Schema
    const baseWebsiteSchema = {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      name: 'AI Daily Hub',
      url: siteUrl,
      description: 'Daily source for Artificial Intelligence news, tools, research, tutorials, and benchmarks.',
      publisher: {
        '@type': 'Organization',
        '@id': `${siteUrl}/#organization`,
        name: 'AI Daily Hub Editorial Team',
        url: siteUrl,
        logo: {
          '@type': 'ImageObject',
          url: `${siteUrl}/images/gemini_ai_hero.jpg`,
          width: 1200,
          height: 630,
        },
        sameAs: [
          'https://twitter.com/aidailyhub',
          'https://github.com/aidailyhub',
          'https://linkedin.com/company/aidailyhub',
        ],
      },
      potentialAction: {
        '@type': 'SearchAction',
        target: `${siteUrl}/?search={search_term_string}`,
        'query-input': 'required name=search_term_string',
      },
    };

    const organizationSchema = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      '@id': `${siteUrl}/#organization`,
      name: 'AI Daily Hub',
      url: siteUrl,
      logo: `${siteUrl}/images/gemini_ai_hero.jpg`,
      description: 'Leading digital publication for Artificial Intelligence news, enterprise LLM reviews, and developer tutorials.',
      sameAs: [
        'https://twitter.com/aidailyhub',
        'https://github.com/aidailyhub',
        'https://linkedin.com/company/aidailyhub',
      ],
    };

    // View specific Metadata & Schema logic
    switch (currentView) {
      case 'home': {
        title = 'AI Daily Hub – Latest AI News, Tools, Tutorials & Benchmarks 2026';
        description =
          'Stay ahead in Artificial Intelligence with daily breaking AI news, ChatGPT 4o & Gemini 3.6 Flash benchmarks, Claude 3.7 guides, 50+ AI tools directory, and prompt engineering tutorials.';
        canonicalUrl = `${siteUrl}/`;
        
        const homeBreadcrumb = {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: siteUrl,
            },
          ],
        };

        const homeFaqSchema = {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'What is AI Daily Hub?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'AI Daily Hub is a premier digital publication covering daily Artificial Intelligence news, foundation model benchmarks (ChatGPT, Gemini, Claude, DeepSeek), AI software directories, and developer tutorials.',
              },
            },
            {
              '@type': 'Question',
              name: 'How often is AI Daily Hub updated?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'AI Daily Hub publishes breaking news, tool reviews, research breakdowns, and tutorials daily.',
              },
            },
            {
              '@type': 'Question',
              name: 'Which AI models are covered on AI Daily Hub?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'We provide in-depth coverage and side-by-side comparisons for OpenAI ChatGPT (GPT-4o, o1), Google Gemini (1.5 Pro, 3.6 Flash), Anthropic Claude (3.5 Sonnet, 3.7), DeepSeek, Midjourney, ElevenLabs, and open-source models.',
              },
            },
          ],
        };

        jsonLdData = [baseWebsiteSchema, organizationSchema, homeBreadcrumb, homeFaqSchema];
        break;
      }

      case 'article': {
        if (currentArticle) {
          title = `${currentArticle.title} | AI Daily Hub`;
          description = currentArticle.summary.substring(0, 160);
          keywords = `${currentArticle.tags.join(', ')}, ${currentArticle.category}, Artificial Intelligence, AI News 2026`;
          canonicalUrl = `${siteUrl}/article/${currentArticle.slug}`;
          ogType = 'article';
          ogImage = currentArticle.featuredImage.startsWith('http')
            ? currentArticle.featuredImage
            : `${siteUrl}${currentArticle.featuredImage}`;

          const articleBreadcrumb = {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'Home',
                item: siteUrl,
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: currentArticle.category,
                item: `${siteUrl}/blog?category=${encodeURIComponent(currentArticle.category)}`,
              },
              {
                '@type': 'ListItem',
                position: 3,
                name: currentArticle.title,
                item: canonicalUrl,
              },
            ],
          };

          const articleSchema = {
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            '@id': `${canonicalUrl}#article`,
            isPartOf: {
              '@type': 'WebPage',
              '@id': canonicalUrl,
            },
            headline: currentArticle.title,
            description: currentArticle.summary,
            image: [ogImage],
            datePublished: new Date(currentArticle.publishDate).toISOString(),
            dateModified: new Date(currentArticle.updatedDate || currentArticle.publishDate).toISOString(),
            author: {
              '@type': 'Person',
              name: currentArticle.author.name,
              jobTitle: currentArticle.author.role,
              image: currentArticle.author.avatar,
            },
            publisher: {
              '@type': 'Organization',
              name: 'AI Daily Hub',
              logo: {
                '@type': 'ImageObject',
                url: `${siteUrl}/images/gemini_ai_hero.jpg`,
              },
            },
            mainEntityOfPage: {
              '@type': 'WebPage',
              '@id': canonicalUrl,
            },
            keywords: currentArticle.tags.join(', '),
            articleSection: currentArticle.category,
            wordCount: currentArticle.content.split(/\s+/).length,
          };

          jsonLdData = [baseWebsiteSchema, organizationSchema, articleBreadcrumb, articleSchema];
        }
        break;
      }

      case 'blog': {
        const catName = selectedCategory && selectedCategory !== 'All' ? selectedCategory : 'All Categories';
        title = `AI Articles & Deep Dives (${catName}) | AI Daily Hub`;
        description = `Explore expert AI articles, model benchmark analysis, prompt engineering guides, and deep dives in ${catName}.`;
        keywords = `${catName}, AI Blog, ChatGPT tutorials, Gemini guide, Claude Sonnet reviews, Artificial Intelligence insights`;
        canonicalUrl = `${siteUrl}/blog`;

        const blogBreadcrumb = {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: siteUrl,
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Articles',
              item: canonicalUrl,
            },
          ],
        };

        jsonLdData = [baseWebsiteSchema, organizationSchema, blogBreadcrumb];
        break;
      }

      case 'tools': {
        title = '50+ Best AI Tools Directory 2026 – AI Daily Hub';
        description =
          'Discover and compare the best Artificial Intelligence tools for coding, text generation, image creation, voice, video, research, and productivity.';
        keywords =
          'AI Tools Directory, Best AI Tools 2026, ChatGPT, Google Gemini, Claude AI, Cursor IDE, Midjourney, ElevenLabs, Perplexity AI, Runway Gen-3';
        canonicalUrl = `${siteUrl}/tools`;

        const toolsBreadcrumb = {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: siteUrl,
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'AI Tools Directory',
              item: canonicalUrl,
            },
          ],
        };

        // Add ItemList of top tools for Schema indexing
        const toolListSchema = {
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: 'Top Rated AI Tools Directory 2026',
          itemListElement: aiTools.slice(0, 10).map((tool, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            item: {
              '@type': 'SoftwareApplication',
              name: tool.name,
              applicationCategory: 'BusinessApplication',
              operatingSystem: 'Web, Cloud, iOS, Android',
              description: tool.tagline,
              aggregateRating: {
                '@type': 'AggregateRating',
                ratingValue: tool.rating.toString(),
                ratingCount: tool.reviewCount.toString(),
                bestRating: '5',
                worstRating: '1',
              },
            },
          })),
        };

        jsonLdData = [baseWebsiteSchema, organizationSchema, toolsBreadcrumb, toolListSchema];
        break;
      }

      case 'news': {
        title = 'Breaking AI News & Live Market Updates | AI Daily Hub';
        description =
          'Live updates on major artificial intelligence breakthroughs, OpenAI announcements, Google AI research, Anthropic models, robotics, and regulatory news.';
        keywords =
          'AI News, Breaking AI News, OpenAI News, Google AI News, Anthropic News, DeepSeek News, AI Startups, AI Regulation';
        canonicalUrl = `${siteUrl}/news`;

        const newsBreadcrumb = {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: siteUrl,
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'AI News',
              item: canonicalUrl,
            },
          ],
        };

        jsonLdData = [baseWebsiteSchema, organizationSchema, newsBreadcrumb];
        break;
      }

      case 'tutorials': {
        title = 'Step-by-Step AI Tutorials & Prompt Engineering | AI Daily Hub';
        description =
          'Comprehensive AI guides, hands-on tutorials for prompt engineering, building AI apps with Gemini API, fine-tuning LLMs, and agentic workflows.';
        keywords =
          'AI Tutorials, Prompt Engineering Guides, Build AI Apps, Gemini API Tutorial, ChatGPT Guide, Fine-tuning LLMs, Agentic Workflows';
        canonicalUrl = `${siteUrl}/tutorials`;

        const tutorialBreadcrumb = {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: siteUrl,
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Tutorials',
              item: canonicalUrl,
            },
          ],
        };

        jsonLdData = [baseWebsiteSchema, organizationSchema, tutorialBreadcrumb];
        break;
      }

      case 'comparisons': {
        title = 'ChatGPT vs Gemini vs Claude 3.7 Side-by-Side Comparison 2026';
        description =
          'In-depth head-to-head comparison matrix for ChatGPT (GPT-4o), Google Gemini 3.6 Flash, Anthropic Claude 3.7 Sonnet, DeepSeek, and Cursor.';
        keywords =
          'ChatGPT vs Gemini, Claude vs ChatGPT, Gemini vs Claude 3.7, AI LLM Comparison, Best AI Model 2026, Foundation Model Benchmarks';
        canonicalUrl = `${siteUrl}/comparisons`;

        const comparisonBreadcrumb = {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: siteUrl,
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'AI Comparisons',
              item: canonicalUrl,
            },
          ],
        };

        jsonLdData = [baseWebsiteSchema, organizationSchema, comparisonBreadcrumb];
        break;
      }

      case 'privacy':
      case 'terms':
      case 'about': {
        const pageTitleName = currentView.charAt(0).toUpperCase() + currentView.slice(1);
        title = `${pageTitleName} Policy | AI Daily Hub`;
        description = `Official ${pageTitleName} page for AI Daily Hub - transparent policies, publication standards, and copyright terms.`;
        canonicalUrl = `${siteUrl}/${currentView}`;
        jsonLdData = [baseWebsiteSchema, organizationSchema];
        break;
      }

      default: {
        jsonLdData = [baseWebsiteSchema, organizationSchema];
        break;
      }
    }

    // Update DOM Head Elements
    document.title = title;

    const setMeta = (name: string, content: string, isProperty = false) => {
      const selector = isProperty ? `meta[property="${name}"]` : `meta[name="${name}"]`;
      let element = document.querySelector(selector);
      if (!element) {
        element = document.createElement('meta');
        if (isProperty) {
          element.setAttribute('property', name);
        } else {
          element.setAttribute('name', name);
        }
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    const setCanonical = (href: string) => {
      let link: HTMLLinkElement | null = document.querySelector('link[rel="canonical"]');
      if (!link) {
        link = document.createElement('link');
        link.setAttribute('rel', 'canonical');
        document.head.appendChild(link);
      }
      link.setAttribute('href', href);
    };

    // Set core meta tags
    setMeta('description', description);
    setMeta('keywords', keywords);
    setMeta('robots', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
    setCanonical(canonicalUrl);

    // Set Open Graph tags
    setMeta('og:title', title, true);
    setMeta('og:description', description, true);
    setMeta('og:url', canonicalUrl, true);
    setMeta('og:type', ogType, true);
    setMeta('og:image', ogImage, true);
    setMeta('og:site_name', 'AI Daily Hub', true);
    setMeta('og:locale', 'en_US', true);

    // Set Twitter tags
    setMeta('twitter:card', 'summary_large_image');
    setMeta('twitter:title', title);
    setMeta('twitter:description', description);
    setMeta('twitter:image', ogImage);
    setMeta('twitter:site', '@aidailyhub');

    // Update Schema.org JSON-LD Script tag
    let jsonLdScript = document.getElementById('json-ld-dynamic');
    if (!jsonLdScript) {
      jsonLdScript = document.createElement('script');
      jsonLdScript.setAttribute('id', 'json-ld-dynamic');
      jsonLdScript.setAttribute('type', 'application/ld+json');
      document.head.appendChild(jsonLdScript);
    }
    jsonLdScript.textContent = JSON.stringify(jsonLdData);

  }, [currentView, currentArticle, selectedCategory, selectedToolSlug]);

  return null;
};
