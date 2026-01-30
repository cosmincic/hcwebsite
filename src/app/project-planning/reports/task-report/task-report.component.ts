import { Component, DestroyRef, OnInit, ViewChild, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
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
import { TaskRestserviceService } from '../task-restservice.service';
import { XerUploadStateService } from '../xer-upload-state.service';
import { environment } from '../../../../../environment';
import { registerLicense } from '@syncfusion/ej2-base';
registerLicense(environment.syncfusionLicenseKey);



@Component({
  selector: 'app-task-report',
  standalone: true,
  imports: [GridAllModule],
  templateUrl: './task-report.component.html',
  styleUrl: './task-report.component.css',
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
export class TaskReportComponent implements OnInit {

  @ViewChild('grid') grid!: GridComponent;

  public taskReportData: any[] = [];
  public columns: ColumnModel[] = [];
  public toolbar: Object[] = ['ColumnChooser', 'ExcelExport', 'CsvExport'];
  public pageSettings: PageSettingsModel = {
    pageSize: 20,
    pageSizes: [10, 20, 50, 100]
  };

  constructor(
    private taskService: TaskRestserviceService,
    private xerUploadState: XerUploadStateService,
    private route: ActivatedRoute,
    private destroyRef: DestroyRef

  ) {}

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
        this.taskReportData = [];
        this.columns = [];
        return;
      }

      this.taskService.loadTaskReport(file).subscribe({
        next: (data: any[]) => {
          this.taskReportData = data ?? [];
          this.columns = this.buildColumnsFromData(this.taskReportData);
          console.log('Loaded from backend:', this.taskReportData.length);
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
    } else if (id.includes('csvexport')) {
      this.grid.csvExport();
    }
  }

  
  private buildColumnsFromData(data: any[]): ColumnModel[] {
    if (!data.length) return [];

    const sample = data[0];

    const keys = Object.keys(sample);

    // Required first columns (in this exact order)
    const activityIdKey = this.findKey(keys, [
      'activity id',
      'activityid',
      'activity object id',
      'activityobjectid',
      'task unique id',
      'taskuniqueid',
      'task id',
      'taskid'
    ]);

    const activityNameKey = this.findKey(keys, [
      'activity name',
      'activityname',
      'task name',
      'taskname',
      'name'
    ]);

    const resourceIdKey = this.findKey(keys, [
      'resource id',
      'resourceid',
      'resource unique id',
      'resourceuniqueid'
    ]);

    const resourceNameKey = this.findKey(keys, [
      'resource name',
      'resourcename'
    ]);

    const firstKeys: string[] = [activityIdKey, activityNameKey, resourceIdKey, resourceNameKey]
      .filter((k): k is string => !!k);

    // A few extra “high-signal” columns (keep this small)
    const extraGroups: string[][] = [
      ['wbs'],
      ['planned target start date', 'planned start date', 'planned start', 'plannedstart', 'start'],
      ['planned finish', 'planned finish date', 'plannedfinish', 'finish'],
      ['actual start date', 'actual start', 'actualstart'],
      ['actual finish date', 'actual finish', 'actualfinish'],
      ['percentage work complete', 'percent complete', 'percentcomplete', 'work complete'],
      ['critical path', 'criticalpath']
    ];

    const maxExtraVisible = 4;
    const extraKeys: string[] = [];
    for (const group of extraGroups) {
      if (extraKeys.length >= maxExtraVisible) break;
      const found = this.findKey(keys, group);
      if (found && !firstKeys.includes(found) && !extraKeys.includes(found)) {
        extraKeys.push(found);
      }
    }

    const orderedKeys = [
      ...firstKeys,
      ...extraKeys,
      ...keys.filter(k => !firstKeys.includes(k) && !extraKeys.includes(k))
    ];

    const visibleKeys = new Set([...firstKeys, ...extraKeys]);

    return orderedKeys.map((key): ColumnModel => ({
      field: key,
      headerText: this.humanize(key),
      width: 140,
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
    // fallback: allow substring match (helps with vendor-specific naming)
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
    return /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/.test(value);
  }

  private humanize(value: string): string {
    return value
      .replace(/([a-z])([A-Z])/g, '$1 $2')
      .replace(/^./, c => c.toUpperCase());
  }
}
