import { Component } from '@angular/core';
import { SEOData, SeoService } from './seo.service';

@Component({
  selector: 'app-project-management-blog',
  imports: [],
  templateUrl: './project-management-blog.component.html',
  styleUrl: './project-management-blog.component.css'
})
export class ProjectManagementBlogComponent {
  constructor (private seoService: SeoService) { }

  ngOnInit(): void {
    this.setSEOData();
    this.addStructuredData();
  }

  ngOnDestroy(): void {
    this.seoService.clearSEOTags();
    this.removeStructuredData();
  }

  private setSEOData(): void {
    const seoData: SEOData = {
      title: 'Project Management Tools Guide: Benefits & Oracle Primavera Insights | PM Insights',
      description: 'Comprehensive guide to project management tools. Learn benefits, advantages, and discover why Oracle Primavera P6 is the leading enterprise solution for complex projects.',
      keywords: [
        'project management tools',
        'Oracle Primavera P6',
        'project management software',
        'enterprise project management',
        'project planning tools',
        'team collaboration software',
        'construction project management',
        'project scheduling',
        'resource management',
        'project portfolio management',
        'Gantt charts',
        'Kanban boards',
        'project tracking',
        'risk management tools',
        'project management benefits'
      ],
      author: 'Project Management Insights',
      type: 'article'
    };

    this.seoService.setSEOData(seoData);
    this.seoService.setCanonicalUrl();
  }

  private addStructuredData(): void {
    const structuredData = this.seoService.generateStructuredData();
    
    // Remove existing structured data
    this.removeStructuredData();

    // Add new structured data
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(structuredData);
    script.id = 'blog-structured-data';
    document.head.appendChild(script);
  }

  private removeStructuredData(): void {
    const existingScript = document.getElementById('blog-structured-data');
    if (existingScript) {
      existingScript.remove();
    }
  }
}
