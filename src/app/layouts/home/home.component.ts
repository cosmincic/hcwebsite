
import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { SeoService, SEOData } from '../../layouts/project-management-blog/seo.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit, OnDestroy {
  constructor(private router: Router, private seoService: SeoService) {}

  ngOnInit(): void {
    const seoData: SEOData = {
      title: 'Home | Project Management Solutions & Oracle Primavera Integrations',
      description: 'Transform your project management with powerful tools, Oracle Primavera P6 EPPM integrations, and expert support. Discover secure, real-time solutions for your enterprise projects.',
      keywords: [
        'project management',
        'Oracle Primavera',
        'P6 EPPM',
        'project integration',
        'project reporting',
        'technical support',
        'enterprise project management',
        'project security',
        'real-time data sync'
      ],
      url: window.location.href,
      author: 'Project Management Insights',
      type: 'website'
    };
    this.seoService.setSEOData(seoData);
    this.seoService.setCanonicalUrl(seoData.url);
  }

  ngOnDestroy(): void {
    this.seoService.clearSEOTags();
  }

  navigateToProducts(): void {
    this.router.navigate(['/products']);
  }

  navigateTo(route: string) {
    this.router.navigate([route]);
  }
}
