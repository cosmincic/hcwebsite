
import { Component, Input, OnInit, OnDestroy } from '@angular/core';
import { GanttModule } from "@syncfusion/ej2-angular-gantt";
import { environment } from '../../../../environment';
import { registerLicense } from '@syncfusion/ej2-base';
import { SeoService, SEOData } from '../../layouts/project-management-blog/seo.service';
registerLicense(environment.syncfusionLicenseKey);

@Component({
  selector: 'app-planning-component',
  imports: [GanttModule],
  templateUrl: './planning-component.component.html',
  styleUrl: './planning-component.component.css'
})
export class PlanningComponentComponent implements OnInit, OnDestroy {
  @Input() data: Object[] = [];
  public taskSettings: Object = {
    id: 'taskId',
    name: 'taskName',
    startDate: 'startDate',
    endDate: 'finishText', // or map to correct field if needed
    duration: 'durationHours',
    progress: 'progress',
    child: 'subtasks'
  };

  constructor(private seoService: SeoService) {}

  ngOnInit(): void {
    const seoData: SEOData = {
      title: 'Project Planning Gantt Chart | Oracle Primavera',
      description: 'Visualize and manage your project tasks with our interactive Gantt chart, fully integrated with Oracle Primavera project data.',
      keywords: [
        'Gantt chart',
        'project planning',
        'Primavera integration',
        'task management',
        'project visualization'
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
}
