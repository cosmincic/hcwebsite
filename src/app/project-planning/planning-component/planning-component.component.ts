import {
  Component,
  Input,
  OnInit,
  OnDestroy,
  ViewChild
} from '@angular/core';
import { CommonModule } from '@angular/common';

import {
  GanttComponent,
  GanttModule,
  EditService,
  ToolbarService,
  ExcelExportService,
  PdfExportService,
  SelectionService,
  FilterService,
  SortService,
} from '@syncfusion/ej2-angular-gantt';

import { environment } from '../../../../environment';
import { registerLicense } from '@syncfusion/ej2-base';

import { SeoService, SEOData } from '../../layouts/project-management-blog/seo.service';

registerLicense(environment.syncfusionLicenseKey);

@Component({
  selector: 'app-planning-component',
  standalone: true,
  imports: [CommonModule, GanttModule],
  providers: [
    EditService,
    ToolbarService,
    ExcelExportService,
    PdfExportService,
    SelectionService,
    FilterService,
    SortService
  ],
  templateUrl: './planning-component.component.html',
  styleUrl: './planning-component.component.css'
})
export class PlanningComponentComponent implements OnInit, OnDestroy {

  @ViewChild('ganttObject', { static: false })
  public ganttObject!: GanttComponent;

  @Input()
  data: Object[] = [];

  public reportTitle = 'Project Planning Overview';
  public reportDescription =
    'Review the imported schedule as an interactive Gantt chart. Use search and export tools to analyze the plan and share outputs.';

  /* -------------------- Toolbar -------------------- */

  public toolbarOptions: any[] = [
    'Add',
    'Edit',
    'Delete',
    'Update',
    'Cancel',
    'ExpandAll',
    'CollapseAll',
    'Search',
    'ExcelExport',
    'CsvExport',
    'PdfExport'
  ];

  public showFileMenu = false;
  public showReportsMenu = false;

  /* -------------------- Toolbar click handler -------------------- */

  public toolbarButtonClick(args: any): void {
    if (!args?.item?.id) {
      return;
    }

    switch (args.item.id) {
      case 'GanttExport_excelexport':
        this.ganttObject.excelExport();
        break;

      case 'GanttExport_pdfexport':
        this.ganttObject.pdfExport();
        break;

      case 'GanttExport_csvexport':
        this.ganttObject.csvExport();
        break;
    }
  }

  /* -------------------- Gantt configuration -------------------- */

  public searchSettings = {
    fields: ['taskName']
  };

  public columnSettings: Object[] = [
    { field: 'taskId', headerText: 'ID', width: 60, textAlign: 'Right' },
    { field: 'taskName', headerText: 'Task Name', width: 250 },
    {
      field: 'startDate',
      headerText: 'Start Date',
      width: 120,
      format: { skeleton: 'yMd', type: 'date' }
    },
    {
      field: 'finishText',
      headerText: 'End Date',
      width: 120,
      format: { skeleton: 'yMd', type: 'date' }
    },
    {
      field: 'durationHours',
      headerText: 'Duration (hours)',
      width: 150,
      textAlign: 'Right'
    },
    {
      field: 'progress',
      headerText: 'Progress (%)',
      width: 130,
      textAlign: 'Right'
    }
  ];

  public editOptions = {
    allowAdding: true,
    allowEditing: true,
    allowDeleting: true,
    allowTaskbarEditing: true,
    mode: 'Dialog'
  };

  public taskSettings = {
    id: 'taskId',
    name: 'taskName',
    startDate: 'startDate',
    endDate: 'finishText',
    duration: 'durationHours',
    progress: 'progress',
    child: 'subtasks',
    dependency: 'predecessor'
  };

  /* -------------------- Lifecycle -------------------- */

  constructor(private seoService: SeoService) {}

  ngOnInit(): void {
    const seoData: SEOData = {
      title: 'Project Planning Gantt Chart | Oracle Primavera',
      description:
        'Visualize and manage your project tasks with our interactive Gantt chart, fully integrated with Oracle Primavera project data.',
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
