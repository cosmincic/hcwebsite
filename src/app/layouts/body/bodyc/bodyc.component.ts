
import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { SeoService, SEOData } from '../../project-management-blog/seo.service';

@Component({
  selector: 'app-bodyc',
  imports: [],
  templateUrl: './bodyc.component.html',
  styleUrl: './bodyc.component.css'
})
export class BodycComponent implements OnInit, OnDestroy {
    constructor (private readonly router: Router, private seoService: SeoService){}

    ngOnInit(): void {
      const seoData: SEOData = {
        title: 'Project Management Dashboard | Oracle Primavera',
        description: 'Access your project management dashboard, navigate to reports, upload files, and manage your Oracle Primavera projects efficiently.',
        keywords: [
          'project dashboard',
          'Primavera',
          'project management',
          'reports',
          'file upload'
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

    navigateToProjectUpload() {
      this.router.navigate(['/project-viewer']);
    }

    public navigateToP6EPPMReportsComponent() {
      this.router.navigate(['/p6-reports'])
    }

    navigateToContact() {
      this.router.navigate(['/contact'])
    }

    navigateToTechnicalSupport() {
      console.log("navigate");
      this.router.navigate(['/p6-eppm-technical-support']);
    }

    navigateToIntegration() {
      this.router.navigate(['/p6eppm-integration']);
    }

    navigateToTimeSheet() {
      this.router.navigate(['/time-app']);
    }
}
