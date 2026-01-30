import { Component, DestroyRef, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
// import { ColumnChooserService, PageService, SortService, FilterService } from '@syncfusion/ej2-angular-grids';
// import { ToolbarService, ExcelExportService } from '@syncfusion/ej2-angular-pivotview';
import { TaskRestserviceService } from '../task-restservice.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { environment } from '../../../../../environment';
import { registerLicense } from '@syncfusion/ej2-base';
import {
  GridAllModule,
  GridComponent,
  ColumnModel,
  PageSettingsModel,
  ToolbarService,
  ColumnChooserService,
  ExcelExportService,
  PageService,
  SortService,
  FilterService,
  GroupService
} from '@syncfusion/ej2-angular-grids';
import { XerUploadStateService } from '../xer-upload-state.service';
registerLicense(environment.syncfusionLicenseKey);


@Component({
  selector: 'app-project-xer-planning',
  standalone: true,
  imports: [GridAllModule],
  templateUrl: './project-xer-planning.component.html',
  styleUrl: './project-xer-planning.component.css',
  providers: [
      ToolbarService,
      ColumnChooserService,
      ExcelExportService,
      PageService,
      SortService,
      FilterService,
      GroupService
    ]
})
export class ProjectXerPlanningComponent {
    
    constructor(
      private taskService: TaskRestserviceService,
      private xerUploadState: XerUploadStateService,
      private route: ActivatedRoute,
      private destroyRef: DestroyRef
  ) {}

  public projectData: any[] = [];

  public columns: ColumnModel[] = [];

  public toolbar: Object[] = ['ColumnChooser', 'ExcelExport', 'CsvExport'];

  public pageSettings: PageSettingsModel = {
    pageSize: 20,
    pageSizes: [10, 20, 50, 100]
  };
  
  @ViewChild('grid') grid!: GridComponent;
  
  ngOnInit(): void {
    this.route.queryParamMap
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(params => {
        const sessionId = params.get('sessionId');

        if (sessionId) {
          console.log('sessionId:', sessionId);
        }

        const file = this.xerUploadState.getFile();
        if (!file) {
          console.warn('No XER file available. Please upload a project first.');
          this.projectData = [];
          return;
        }

        this.taskService
          .loadProjectReport(file)
          .subscribe({
            next: data => {
              this.projectData = data ?? [];

              this.columns = this.buildColumnsFromData(this.projectData);

              console.log(
                'Loaded project data:',
                this.projectData.length
              );
            },
            error: err => console.error('HTTP error', err)
          });
      });
  }

  toolbarClick(args: any): void {
    if (!this.grid) return;

    const id = (args?.item?.id || '').toLowerCase();

    if (id.includes('excelexport')) {
      this.grid.excelExport();
    }

    if (id.includes('csvexport')) {
      this.grid.csvExport();
    }
  }

  private buildColumnsFromData(data: any[]): ColumnModel[] {
    if (!Array.isArray(data) || data.length === 0) return [];

    const sample = data[0] ?? {};
    const keys = Object.keys(sample);

    const projectNameKey = this.findKey(keys, [
      'project name',
      'projectname',
      'name',
      'proj name',
      'projname'
    ]);

    const projectCodeKey = this.findKey(keys, [
      'project code',
      'projectcode',
      'project id',
      'projectid',
      'proj id',
      'projid',
      'code',
      'short name',
      'shortname',
      'proj short name',
      'projshortname'
    ]);

    const startDateKey = this.findKey(keys, [
      'start date',
      'startdate',
      'start'
    ]);

    const plannedStartDateKey = this.findKey(keys, [
      'planned start date',
      'planned start',
      'plannedstartdate',
      'plannedstart'
    ]);

    const totalActivitiesKey = this.findKey(keys, [
      'total activities',
      'totalactivities',
      'activity count',
      'activitycount',
      'activities',
      'number of activities',
      'num activities',
      'numactivities'
    ]);

    const firstKeys = [
      projectNameKey,
      projectCodeKey,
      startDateKey,
      plannedStartDateKey,
      totalActivitiesKey
    ].filter((k): k is string => !!k);

    const orderedKeys = [
      ...firstKeys,
      ...keys.filter(k => !firstKeys.includes(k))
    ];

    const visibleKeys = new Set(firstKeys);

    return orderedKeys.map((key): ColumnModel => ({
      field: key,
      headerText: this.humanize(key),
      width: visibleKeys.has(key) ? 180 : 150,
      visible: visibleKeys.has(key),
      showInColumnChooser: true,
      type: this.detectType(sample[key])
    }));
  }

  private findKey(keys: string[], candidates: string[]): string | undefined {
    const candidateNorms = candidates.map(c => this.normalizeKey(c));
    for (const key of keys) {
      const keyNorm = this.normalizeKey(key);
      if (candidateNorms.includes(keyNorm)) return key;
    }
    for (const key of keys) {
      const keyNorm = this.normalizeKey(key);
      if (candidateNorms.some(c => keyNorm.includes(c))) return key;
    }
    return undefined;
  }

  private normalizeKey(value: string): string {
    return value.toLowerCase().replace(/[^a-z0-9]/g, '');
  }

  private detectType(value: any): 'string' | 'number' | 'boolean' | 'datetime' {
    if (typeof value === 'number') return 'number';
    if (typeof value === 'boolean') return 'boolean';
    if (typeof value === 'string' && this.isIsoDate(value)) return 'datetime';
    return 'string';
  }

  private isIsoDate(value: string): boolean {
    return /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(value);
  }

  private humanize(value: string): string {
    return value
      .replace(/([a-z])([A-Z])/g, '$1 $2')
      .replace(/^./, c => c.toUpperCase());
  }
}
