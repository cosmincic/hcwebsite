
import { Component, Input, OnInit, OnDestroy } from '@angular/core';
import { EditService, GanttModule, ToolbarService } from "@syncfusion/ej2-angular-gantt";
import { environment } from '../../../../environment';
import { registerLicense } from '@syncfusion/ej2-base';
import { SeoService, SEOData } from '../../layouts/project-management-blog/seo.service';
registerLicense(environment.syncfusionLicenseKey);

@Component({
  selector: 'app-planning-component',
  imports: [GanttModule, ],
  providers: [EditService, ToolbarService],
  templateUrl: './planning-component.component.html',
  styleUrl: './planning-component.component.css'
})
export class PlanningComponentComponent implements OnInit, OnDestroy {
  @Input() data: Object[] = [];


  public toolbarOptions: string[] = ['Add', 'Edit', 'Delete', 'Update', 'Cancel', 'ExpandAll', 'CollapseAll', 'Search'];

  public columnSettings: Object[] = [
    { field: 'taskId', headerText: 'ID', width: 60, textAlign: 'Right' },
    { field: 'taskName', headerText: 'Task Name', width: 250 },
    { field: 'startDate', headerText: 'Start Date', width: 100, format: { skeleton: 'yMd', type: 'date' } },
    { field: 'finishText', headerText: 'End Date', width: 100, format: { skeleton: 'yMd', type: 'date' } },
    { field: 'durationHours', headerText: 'Duration (hours)', width: 120, textAlign: 'Right' },
    { field: 'progress', headerText: 'Progress (%)', width: 100, textAlign: 'Right' }
  ];

  public editOptions: Object = {
    allowAdding: true,
    allowEditing: true,
    allowDeleting: true,
    allowTaskbarEditing: true,
    mode: 'Dialog'
  };

  public taskSettings: Object = {
    id: 'taskId',
    name: 'taskName',
    startDate: 'startDate',
    endDate: 'finishText',
    duration: 'durationHours',
    progress: 'progress',
    child: 'subtasks',
    dependency: 'predecessor'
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
