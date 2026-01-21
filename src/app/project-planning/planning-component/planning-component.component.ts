
import { Component, Input, OnInit, OnDestroy, ViewChild } from '@angular/core';
import { EditService, ExcelExportService, FilterService, GanttComponent, GanttModule, PdfExportService, SelectionService, SortService, ToolbarService } from "@syncfusion/ej2-angular-gantt";
import { environment } from '../../../../environment';
import { registerLicense } from '@syncfusion/ej2-base';
import { SeoService, SEOData } from '../../layouts/project-management-blog/seo.service';
registerLicense(environment.syncfusionLicenseKey);

@Component({
  selector: 'app-planning-component',
  imports: [GanttModule, ],
  providers: [EditService,
          ToolbarService,
          ExcelExportService,
          PdfExportService,
          SelectionService,
          FilterService,
          SortService],
  templateUrl: './planning-component.component.html',
  styleUrl: './planning-component.component.css'
})
export class PlanningComponentComponent implements OnInit, OnDestroy {
  @ViewChild('ganttObject')
  public ganttObject?: GanttComponent;

  toolbarButtonClick(args: any): void {
    const id = args.item?.id as string;
    switch (id) {
      case 'GanttExport_excelexport':
        this.ganttObject?.excelExport();
        break;
      case 'GanttExport_pdfexport':
        this.ganttObject?.pdfExport();
        break;
      case 'GanttExport_csvexport':
        this.ganttObject?.csvExport();
        break;
      case 'GanttToolbar_refresh':
        this.ganttObject?.refresh();
        break;
      case 'GanttToolbar_indent':
        this.ganttObject?.indent();
        break;
      case 'GanttToolbar_outdent':
        this.ganttObject?.outdent();
        break;
      case 'GanttToolbar_zoomin':
        this.ganttObject?.zoomIn();
        break;
      case 'GanttToolbar_zoomout':
        this.ganttObject?.zoomOut();
        break;
      case 'GanttToolbar_zoomtofit':
        this.ganttObject?.fitToProject();
        break;
      case 'GanttToolbar_nexttimespan':
        this.ganttObject?.nextTimeSpan();
        break;
      case 'GanttToolbar_prevtimespan':
        this.ganttObject?.previousTimeSpan();
        break;
    }
  }


  @Input() data: Object[] = [];



  public toolbarOptions: any[] = [
    { id: 'Reports', text: 'Reports', align: 'Left' },
    { type: 'Separator', align: 'Left' },
    'Add', 'Edit', 'Delete', 'Update', 'Cancel', 'ExpandAll', 'CollapseAll', 'Search', 'ExcelExport', 'CsvExport', 'PdfExport',
    { type: 'Separator', align: 'Right' },
    { id: 'GanttToolbar_refresh', text: 'Refresh', align: 'Right' },
    { id: 'GanttToolbar_indent', text: 'Indent', align: 'Right' },
    { id: 'GanttToolbar_outdent', text: 'Outdent', align: 'Right' },
    { id: 'GanttToolbar_zoomin', text: 'ZoomIn', align: 'Right' },
    { id: 'GanttToolbar_zoomout', text: 'ZoomOut', align: 'Right' },
    { id: 'GanttToolbar_zoomtofit', text: 'ZoomToFit', align: 'Right' },
  
  ];
  public searchSettings = {
    fields: ['TaskName']
  };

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
