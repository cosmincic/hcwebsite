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
    private route: ActivatedRoute,
    private destroyRef: DestroyRef

  ) {}

  ngOnInit(): void {
  this.route.queryParamMap
    .pipe(takeUntilDestroyed(this.destroyRef))
    .subscribe(params => {
      const sessionId = params.get('sessionId');

      console.log('sessionId:', sessionId);

      if (!sessionId) {
        console.warn('No sessionId provided');
        return;
      }

      this.taskService.loadTaskReport(sessionId).subscribe({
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

    // Define default fields to be visible
    const defaultFields = [
      'Activity ID',
      'Activity Name',
      'WBS',
      'Planned Target Start Date',
      'Actual Start Date',
      'Planned Finish',
      'Actual Finish',
      'Critical Path'
    ];

    return Object.keys(sample).map((key): ColumnModel => ({
      field: key,
      headerText: this.humanize(key),
      width: 140,
      visible: defaultFields.includes(this.humanize(key)), // Default fields are visible
      showInColumnChooser: true,
      type: this.detectType(sample[key])
    }));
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
