import { CommonModule } from '@angular/common';
import { Component, ViewChild } from '@angular/core';
import { DataManager, WebApiAdaptor } from '@syncfusion/ej2-data'
import { PivotViewAllModule, PivotFieldListAllModule, FieldListService, GroupingBarService, PivotViewComponent, ExcelExportService } from '@syncfusion/ej2-angular-pivotview';
import { MatTabsModule } from '@angular/material/tabs';
import { ReportsServiceService } from '../../psreportservices/reports-service.service';
import { SeoMetaComponentComponent } from '../../seo-meta-component/seo-meta-component.component';
@Component({
  selector: 'app-reports',
      imports: [CommonModule,
        PivotViewAllModule,
        PivotFieldListAllModule,
        MatTabsModule],
  providers: [FieldListService, GroupingBarService, ExcelExportService],

  templateUrl: './pivot-reports.component.html',
  styleUrl: './pivot-reports.component.css'
})
export class PivotReportsComponent {
    title = 'reports';
  constructor(private readonly reportService: ReportsServiceService) {}
  @ViewChild('pivotview3') pivotView3?: PivotViewComponent;
  page = 1;
  size = 100;
  dataSourceSettings1?: any;
  dataSourceSettings2?: any;
  dataSourceSettings3?: any;
  isLoading = true;

  

  ngOnInit(): void {
    // this.loadPage1();
    // this.loadPage2();
    this.loadPivotTaskDetail();
  }

  private loadPivotTaskDetail(): void {
    this.reportService.loadPivotTaskDetail().subscribe({
      next: (data) => {
        const pivotTaskData = data || [];
        this.isLoading = false;
        this.dataSourceSettings3 = {
          dataSource: pivotTaskData,
          expandAll: true,
          enableSorting: true,
          allowLabelFilter: true,
          allowValueFilter: true,
          rows: [
            // { name: 'projectId', caption: 'Project Code' },
            { name: 'projectName', caption: 'Project Name' },
            { name: 'taskId', caption: 'Task ID' },
            { name: 'taskName', caption: 'Task Name' },

          ],
          columns: [{ name: 'projectId', caption: 'Project Code' },],
          values: [
            { name: 'actualLaborCost', caption: 'Actual Labor Cost' },
            { name: 'actualMaterialCost', caption: 'Actual Material Cost' },
            { name: 'actualNonLaborCost', caption: 'Actual Non-Labor Cost' },
            { name: 'actualExpenseCost', caption: 'Actual Expense Cost' },
            { name: 'actualTotalCost', caption: 'Actual Total Cost' },
            { name: 'plannedLaborCost', caption: 'Planned Labor Cost' },
            { name: 'plannedMaterialCost', caption: 'Planned Material Cost' },
            { name: 'plannedNonLaborCost', caption: 'Planned Non-Labor Cost' },
            { name: 'plannedExpenseCost', caption: 'Planned Expense Cost' },
            { name: 'plannedTotalCost', caption: 'Planned Total Cost' },
            { name: 'actualLaborUnits', caption: 'Actual Labor Units' },
            { name: 'plannedLaborUnits', caption: 'Planned Labor Units' },
            { name: 'actualTotalUnits', caption: 'Actual Total Units' },
            { name: 'plannedTotalUnits', caption: 'Planned Total Units' }
          ],
          filters: [
            { name: 'projectId', caption: 'Project Code' },
            { name: 'status', caption: 'Activity Status' },
            {name: 'statusCode', caption: 'Status Code'},
            {name: 'projectFlag', caption: 'Project Flag'},
            {name: 'projectProjectFlag', caption: 'Project-Project Flag'},
            {name: 'isBaseline', caption: 'Is Baseline'},
            {name: 'isCritical', caption: 'Is Critical'},
            {name: 'taskType', caption: 'Task Type'},
          ],
          valueaxis: 'row'
        };
      },
      error: (err) => {
        console.error('Error fetching pivot task detail:', err);
        this.isLoading = false;
        this.dataSourceSettings3 = {
          dataSource: [],
          rows: [],
          columns: [],
          values: []
        };
      }
    });
  }

  exportPivotTaskExcel(): void {
    const pivot = this.pivotView3 as any;
    pivot?.excelExport?.();
  }

  exportPivotTaskCsv(): void {
    const pivot = this.pivotView3 as any;
    pivot?.excelExport?.({ exportType: 'CSV' });
  }
}
