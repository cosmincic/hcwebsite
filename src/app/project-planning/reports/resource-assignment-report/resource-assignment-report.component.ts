import {
  Component,
  DestroyRef,
  OnInit,
  ViewChild
} from '@angular/core';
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
  selector: 'app-resource-assignment-report',
  standalone: true,
  imports: [GridAllModule],
  templateUrl: './resource-assignment-report.component.html',
  styleUrl: './resource-assignment-report.component.css',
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
export class ResourceAssignmentReportComponent implements OnInit {

  @ViewChild('grid') grid!: GridComponent;

  public resourceAssignmentData: any[] = [];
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
          this.resourceAssignmentData = [];
          this.columns = [];
          return;
        }

        this.taskService
          .loadResourceAssignmentReport(file)
          .subscribe({
            next: data => {
              this.resourceAssignmentData = data ?? [];

              // Build columns ONLY when data exists
              if (this.resourceAssignmentData.length > 0) {
                this.columns = this.buildColumnsFromData(
                  this.resourceAssignmentData
                );
              }

              console.log(
                'Loaded resource assignments:',
                this.resourceAssignmentData.length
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

  // ---------------------------
  // Dynamic column generation
  // ---------------------------

  private buildColumnsFromData(data: any[]): ColumnModel[] {
    const sample = data[0];

    return Object.keys(sample).map(key => ({
      field: key,
      headerText: this.humanize(key),
      width: 150,
      visible: true,
      showInColumnChooser: true,
      type: this.detectType(sample[key])
    }));
  }

  private detectType(
    value: any
  ): 'string' | 'number' | 'boolean' | 'datetime' {
    if (typeof value === 'number') return 'number';
    if (typeof value === 'boolean') return 'boolean';
    if (typeof value === 'string' && this.isIsoDate(value)) {
      return 'datetime';
    }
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

// import { Component, DestroyRef, OnInit, ViewChild } from '@angular/core';
// import { ActivatedRoute } from '@angular/router';
// import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
// import {
//   GridAllModule,
//   GridComponent,
//   ColumnModel,
//   PageSettingsModel,
//   ToolbarService,
//   ColumnChooserService,
//   ExcelExportService,
//   PageService,
//   SortService,
//   FilterService,
//   GroupService
// } from '@syncfusion/ej2-angular-grids';
// import { TaskRestserviceService } from '../task-restservice.service';
// import { environment } from '../../../../../environment';
// import { registerLicense } from '@syncfusion/ej2-base';
// registerLicense(environment.syncfusionLicenseKey);

// @Component({
//   selector: 'app-resource-assignment-report',
//   standalone: true,
//   imports: [GridAllModule],
//   templateUrl: './resource-assignment-report.component.html',
//   styleUrl: './resource-assignment-report.component.css',
//   providers: [
//     ToolbarService,
//     ColumnChooserService,
//     ExcelExportService,
//     PageService,
//     SortService,
//     FilterService,
//     GroupService
//   ]
// })
// export class ResourceAssignmentReportComponent implements OnInit {

//   @ViewChild('grid') grid!: GridComponent;

//   public resourceAssignmentData: any[] = [];
//   public columns: ColumnModel[] = [
//     { field: 'RemainingLateFinish', headerText: 'Remaining Late Finish', visible: true, type: 'datetime', width: 150 },
//     { field: 'CostAccountUniqueID', headerText: 'Cost Account Unique ID', visible: true, type: 'number', width: 150 },
//     { field: 'Start', headerText: 'Start', visible: true, type: 'datetime', width: 150 },
//     { field: 'Stop', headerText: 'Stop', visible: true, type: 'string', width: 150 },
//     { field: 'RemainingLateStart', headerText: 'Remaining Late Start', visible: true, type: 'datetime', width: 150 },
//     { field: 'PercentageWorkComplete', headerText: 'Percentage Work Complete', visible: true, type: 'number', width: 150 },
//     { field: 'RemainingCost', headerText: 'Remaining Cost', visible: true, type: 'number', width: 150 },
//     { field: 'OvertimeCost', headerText: 'Overtime Cost', visible: true, type: 'number', width: 150 },
//     { field: 'ResponsePending', headerText: 'Response Pending', visible: true, type: 'boolean', width: 150 },
//     { field: 'ActivityCode', headerText: 'Activity Code', visible: true, type: 'number', width: 150 },
//     { field: 'HyperlinkAddress', headerText: 'Hyperlink Address', visible: true, type: 'string', width: 150 },
//     { field: 'HyperlinkSubAddress', headerText: 'Hyperlink Sub Address', visible: true, type: 'string', width: 150 },
//     { field: 'BudCost', headerText: 'Bud Cost', visible: true, type: 'number', width: 150 },
//     { field: 'ActualStart', headerText: 'Actual Start', visible: true, type: 'datetime', width: 150 },
//     { field: 'CreateDate', headerText: 'Create Date', visible: true, type: 'datetime', width: 150 },
//     { field: 'BaselineStart', headerText: 'Baseline Start', visible: true, type: 'datetime', width: 150 },
//     { field: 'CostVariance', headerText: 'Cost Variance', visible: true, type: 'number', width: 150 },
//     { field: 'ActivityObjectId', headerText: 'Activity Object ID', visible: true, type: 'number', width: 150 },
//     { field: 'ActualFinish', headerText: 'Actual Finish', visible: true, type: 'datetime', width: 150 },
//     { field: 'RemainingUnits', headerText: 'Remaining Units', visible: true, type: 'number', width: 150 },
//     { field: 'BaselineBudCost', headerText: 'Baseline Bud Cost', visible: true, type: 'number', width: 150 },
//     { field: 'ResourceUniqueID', headerText: 'Resource Unique ID', visible: true, type: 'number', width: 150 },
//     { field: 'CalculateCostsFromUnits', headerText: 'Calculate Costs From Units', visible: true, type: 'boolean', width: 150 },
//     { field: 'Units', headerText: 'Units', visible: true, type: 'number', width: 150 },
//     { field: 'ActivityName', headerText: 'Activity Name', visible: true, type: 'string', width: 150 },
//     { field: 'RoleUniqueID', headerText: 'Role Unique ID', visible: true, type: 'number', width: 150 },
//     { field: 'UpdateNeeded', headerText: 'Update Needed', visible: true, type: 'boolean', width: 150 },
//     { field: 'PlannedCost', headerText: 'Planned Cost', visible: true, type: 'number', width: 150 },
//     { field: 'RateIndex', headerText: 'Rate Index', visible: true, type: 'number', width: 150 },
//     { field: 'TaskUniqueID', headerText: 'Task Unique ID', visible: true, type: 'number', width: 150 },
//     { field: 'RemainingEarlyStart', headerText: 'Remaining Early Start', visible: true, type: 'datetime', width: 150 },
//     { field: 'Confirmed', headerText: 'Confirmed', visible: true, type: 'boolean', width: 150 },
//     { field: 'LinkedFields', headerText: 'Linked Fields', visible: true, type: 'boolean', width: 150 },
//     { field: 'BCWS', headerText: 'BCWS', visible: true, type: 'number', width: 150 },
//     { field: 'BCWP', headerText: 'BCWP', visible: true, type: 'number', width: 150 },
//     { field: 'RemainingOvertimeCost', headerText: 'Remaining Overtime Cost', visible: true, type: 'number', width: 150 },
//     { field: 'RemainingEarlyFinish', headerText: 'Remaining Early Finish', visible: true, type: 'datetime', width: 150 },
//     { field: 'PlannedFinish', headerText: 'Planned Finish', visible: true, type: 'datetime', width: 150 },
//     { field: 'Cost', headerText: 'Cost', visible: true, type: 'number', width: 150 },
//     { field: 'ActualCost', headerText: 'Actual Cost', visible: true, type: 'number', width: 150 },
//     { field: 'ActualOvertimeCost', headerText: 'Actual Overtime Cost', visible: true, type: 'number', width: 150 },
//     { field: 'BaselineFinish', headerText: 'Baseline Finish', visible: true, type: 'datetime', width: 150 },
//     { field: 'HyperlinkScreenTip', headerText: 'Hyperlink Screen Tip', visible: true, type: 'string', width: 150 },
//     { field: 'Finish', headerText: 'Finish', visible: true, type: 'datetime', width: 150 },
//     { field: 'Notes', headerText: 'Notes', visible: true, type: 'string', width: 150 },
//     { field: 'SV', headerText: 'SV', visible: true, type: 'number', width: 150 },
//     { field: 'ACWP', headerText: 'ACWP', visible: true, type: 'number', width: 150 },
//     { field: 'HasTimephasedData', headerText: 'Has Timephased Data', visible: true, type: 'boolean', width: 150 },
//     { field: 'PlannedStart', headerText: 'Planned Start', visible: true, type: 'datetime', width: 150 },
//     { field: 'RateSource', headerText: 'Rate Source', visible: true, type: 'string', width: 150 },
//     { field: 'UniqueID', headerText: 'Unique ID', visible: true, type: 'number', width: 150 },
//     { field: 'CV', headerText: 'CV', visible: true, type: 'number', width: 150 },
//     { field: 'ResourceRequestType', headerText: 'Resource Request Type', visible: true, type: 'string', width: 150 },
//     { field: 'VAC', headerText: 'VAC', visible: true, type: 'number', width: 150 },
//     { field: 'BaselineCost', headerText: 'Baseline Cost', visible: true, type: 'number', width: 150 },
//     { field: 'VariableRateUnits', headerText: 'Variable Rate Units', visible: true, type: 'number', width: 150 },
//     { field: 'TeamStatusPending', headerText: 'Team Status Pending', visible: true, type: 'boolean', width: 150 },
//     { field: 'CostRateTableIndex', headerText: 'Cost Rate Table Index', visible: true, type: 'number', width: 150 },
//     { field: 'Resume', headerText: 'Resume', visible: true, type: 'datetime', width: 150 },
//     { field: 'Hyperlink', headerText: 'Hyperlink', visible: true, type: 'string', width: 150 }
//   ];
//   public toolbar: Object[] = ['ColumnChooser', 'ExcelExport', 'CsvExport'];
//   public pageSettings: PageSettingsModel = {
//     pageSize: 20,
//     pageSizes: [10, 20, 50, 100]
//   };

//   constructor(
//     private taskService: TaskRestserviceService,
//     private route: ActivatedRoute,
//     private destroyRef: DestroyRef
//   ) {}

//   ngOnInit(): void {
//     this.route.queryParamMap
//       .pipe(takeUntilDestroyed(this.destroyRef))
//       .subscribe(params => {
//         const sessionId = params.get('sessionId');

//         if (!sessionId) {
//           console.warn('No sessionId provided');
//           // Gracefully handle missing sessionId
//           this.resourceAssignmentData = []; // Clear data
//           this.columns = []; // Clear columns
//           return;
//         }

//         console.log('sessionId:', sessionId);

//         this.taskService.loadResourceAssignmentReport(sessionId).subscribe({
//           next: (data: any[]) => {
//             this.resourceAssignmentData = data ?? [];
//             this.columns = this.buildColumnsFromData(this.resourceAssignmentData);
//             console.log('Loaded from backend:', this.resourceAssignmentData.length);
//           },
//           error: err => console.error('HTTP error', err)
//         });
//       });
//   }

//   toolbarClick(args: any): void {
//     if (!this.grid) return;

//     const id = (args?.item?.id || '').toLowerCase();
//     if (id.includes('excelexport')) {
//       this.grid.excelExport();
//     } else if (id.includes('csvexport')) {
//       this.grid.csvExport();
//     }
//   }

//   private buildColumnsFromData(data: any[]): ColumnModel[] {
//     if (!data.length) return [];

//     const sample = data[0];

//     return Object.keys(sample).map((key): ColumnModel => ({
//       field: key,
//       headerText: this.humanize(key),
//       width: 140,
//       visible: true, // All fields visible by default
//       showInColumnChooser: true,
//       type: this.detectType(sample[key])
//     }));
//   }

//   private detectType(value: any): 'string' | 'number' | 'boolean' | 'datetime' {
//     if (typeof value === 'number') return 'number';
//     if (typeof value === 'boolean') return 'boolean';
//     if (typeof value === 'string' && this.isIsoDate(value)) return 'datetime';
//     return 'string';
//   }

//   private isIsoDate(value: string): boolean {
//     return /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/.test(value);
//   }

//   private humanize(value: string): string {
//     return value
//       .replace(/([a-z])([A-Z])/g, '$1 $2')
//       .replace(/^./, c => c.toUpperCase());
//   }
// }
