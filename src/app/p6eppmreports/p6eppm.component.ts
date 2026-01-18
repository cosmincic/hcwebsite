
import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router, RouterOutlet } from '@angular/router';
import { SeoService, SEOData } from '../layouts/project-management-blog/seo.service';


@Component({
  selector: 'app-p6eppm',
  imports: [RouterOutlet],
  templateUrl: './p6eppm.component.html',
  styleUrl: './p6eppm.component.css'
})
export class P6eppmComponent implements OnInit, OnDestroy {
  constructor (
    private readonly router: Router,
    private readonly activatedRoute: ActivatedRoute,
    private seoService: SeoService
 ){}

  ngOnInit(): void {
    const seoData: SEOData = {
      title: 'P6 EPPM Reports & Analytics | Oracle Primavera Reporting',
      description: 'Explore advanced reporting and analytics for Oracle Primavera P6 EPPM. Custom grid, pivot, and chart reports for project performance, resource management, and more.',
      keywords: [
        'P6 EPPM reports',
        'Primavera analytics',
        'project reporting',
        'grid reports',
        'pivot reports',
        'chart reports',
        'Oracle Primavera',
        'project management analytics'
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

  navigateToGridReports() {
    this.router.navigate(['/p6-grid-reports']);
  }
  navigateToPivotReports() {
    this.router.navigate(['/p6-pivot-reports']);
  }

  navigateToChartReports() {
    this.router.navigate(['/p6-chart-report-compareunits']);
  }
}
