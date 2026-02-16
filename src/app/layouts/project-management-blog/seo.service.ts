// seo.service.ts
import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { Router } from '@angular/router';

export interface SEOData {
  title: string;
  description: string;
  keywords: string[];
  imageUrl?: string;
  url?: string;
  author?: string;
  publishedTime?: string;
  modifiedTime?: string;
  type?: string;
}

@Injectable({
  providedIn: 'root'
})
export class SeoService {
  private readonly baseUrl = 'https://www.project-management-services.com';
  private router = inject(Router);
  
  constructor(
    private title: Title,
    private meta: Meta
  ) {}

  setSEOData(seoData: SEOData): void {
    // Set page title
    this.title.setTitle(seoData.title);

    // Basic meta tags
    this.meta.updateTag({ name: 'description', content: seoData.description });
    this.meta.updateTag({ name: 'keywords', content: seoData.keywords.join(', ') });
    this.meta.updateTag({ name: 'author', content: seoData.author || 'Project Management Insights' });

    // Open Graph tags
    this.meta.updateTag({ property: 'og:title', content: seoData.title });
    this.meta.updateTag({ property: 'og:description', content: seoData.description });
    this.meta.updateTag({ property: 'og:type', content: seoData.type || 'article' });
    this.meta.updateTag({ property: 'og:url', content: seoData.url || this.getCanonicalUrl() });
    
    if (seoData.imageUrl) {
      this.meta.updateTag({ property: 'og:image', content: seoData.imageUrl });
    }

    // Twitter Card tags
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:title', content: seoData.title });
    this.meta.updateTag({ name: 'twitter:description', content: seoData.description });
    
    if (seoData.imageUrl) {
      this.meta.updateTag({ name: 'twitter:image', content: seoData.imageUrl });
    }

    // Article specific tags
    if (seoData.type === 'article') {
      if (seoData.publishedTime) {
        this.meta.updateTag({ property: 'article:published_time', content: seoData.publishedTime });
      }
      if (seoData.modifiedTime) {
        this.meta.updateTag({ property: 'article:modified_time', content: seoData.modifiedTime });
      }
      this.meta.updateTag({ property: 'article:author', content: seoData.author || 'Sarah Johnson' });
      this.meta.updateTag({ property: 'article:section', content: 'Project Management' });
    }

    // Additional helpful tags
    this.meta.updateTag({ name: 'robots', content: 'index, follow, max-image-preview:large' });
    this.meta.updateTag({ name: 'theme-color', content: '#5d6d7e' });
  }

  generateStructuredData() {
    const structuredData = {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      'headline': 'Harnessing the Power of Project Management Tools: A Guide to Efficiency and Success',
      'description': 'Comprehensive guide exploring project management tools, their benefits, and strategic advantages for teams and organizations.',
      'image': 'https://yourdomain.com/images/project-management-tools-guide.jpg',
      'author': {
        '@type': 'Person',
        'name': 'Sarah Johnson'
      },
      'publisher': {
        '@type': 'Organization',
        'name': 'Project Management Insights',
        'logo': {
          '@type': 'ImageObject',
          'url': 'https://yourdomain.com/logo.png'
        }
      },
      'datePublished': '2023-10-15T08:00:00+08:00',
      'dateModified': '2023-10-15T08:00:00+08:00',
      'mainEntityOfPage': {
        '@type': 'WebPage',
        '@id': 'https://yourdomain.com/blog/project-management-tools-guide'
      },
      'keywords': 'project management tools, Oracle Primavera, project planning, team collaboration, enterprise project management',
      'articleSection': 'Project Management',
      'articleBody': 'Comprehensive guide about project management tools including benefits, advantages, and specific features of enterprise solutions like Oracle Primavera P6.'
    };

    return structuredData;
  }

  /**
   * Get the canonical URL for the current route
   */
  getCanonicalUrl(): string {
    const path = this.router.url.split('?')[0].split('#')[0];
    return `${this.baseUrl}${path}`;
  }

  /**
   * Set canonical URL for SEO
   * @param url Optional URL override, otherwise uses current route
   */
  setCanonicalUrl(url?: string): void {
    // Remove existing canonical tag
    const existingCanonical = document.querySelector('link[rel="canonical"]');
    if (existingCanonical) {
      existingCanonical.remove();
    }

    // Use provided URL or generate from current route
    const canonicalUrl = url || this.getCanonicalUrl();
    
    const link = document.createElement('link');
    link.rel = 'canonical';
    link.href = canonicalUrl;
    document.head.appendChild(link);
  }

  clearSEOTags(): void {
    // Remove dynamic meta tags when component is destroyed
    const tagsToRemove = [
      'description',
      'keywords',
      'author',
      'og:title',
      'og:description',
      'og:type',
      'og:url',
      'og:image',
      'twitter:card',
      'twitter:title',
      'twitter:description',
      'twitter:image',
      'article:published_time',
      'article:modified_time',
      'article:author',
      'article:section'
    ];

    tagsToRemove.forEach(tag => {
      if (tag.startsWith('og:')) {
        this.meta.removeTag(`property="${tag}"`);
      } else if (tag.startsWith('twitter:')) {
        this.meta.removeTag(`name="${tag}"`);
      } else if (tag.startsWith('article:')) {
        this.meta.removeTag(`property="${tag}"`);
      } else {
        this.meta.removeTag(`name="${tag}"`);
      }
    });
  }
  setAdSenseMetaTags(): void {
    // AdSense page-level settings
    this.meta.updateTag({ name: 'google-adsense-platform', content: 'website' });
    this.meta.updateTag({ name: 'google-adsense-platform-account', content: 'ca-pub-XXXXXXXXXXXXXXXX' });
    
    // Content classification for better ad targeting
    this.meta.updateTag({ name: 'google-adsense-content', content: 'business,technology,professional' });
    
    // Page-level ad settings
    this.meta.updateTag({ name: 'google-adsense-page-level-settings', content: '{"allowOverlay": true, "allowPush": true}' });
  }

  setAdSenseStructuredData(): void {
    const adSenseData = {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      'name': 'Project Management Tools Guide',
      'description': 'Comprehensive guide to project management tools and Oracle Primavera P6',
      'publisher': {
        '@type': 'Organization',
        'name': 'Project Management Insights',
        'address': {
          '@type': 'PostalAddress',
          'addressCountry': 'US'
        }
      },
      'about': {
        '@type': 'Thing',
        'name': 'Project Management'
      },
      'mainEntity': {
        '@type': 'Article',
        'headline': 'Harnessing the Power of Project Management Tools',
        'articleSection': 'Business Technology'
      }
    };

    this.removeStructuredDataByType('adSense-data');
    
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(adSenseData);
    script.id = 'adSense-data';
    document.head.appendChild(script);
  }

  private removeStructuredDataByType(id: string): void {
    const existingScript = document.getElementById(id);
    if (existingScript) {
      existingScript.remove();
    }
  }
}