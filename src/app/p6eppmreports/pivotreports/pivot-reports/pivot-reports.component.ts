import { Component } from '@angular/core';
import { DataManager, WebApiAdaptor } from '@syncfusion/ej2-data'
import { PivotViewAllModule, PivotFieldListAllModule, FieldListService, GroupingBarService } from '@syncfusion/ej2-angular-pivotview';
import { MatTabsModule } from '@angular/material/tabs';
import { ReportsServiceService } from '../../psreportservices/reports-service.service';
import { SeoMetaComponentComponent } from '../../seo-meta-component/seo-meta-component.component';
@Component({
  selector: 'app-reports',
      imports: [PivotViewAllModule,
        PivotFieldListAllModule,
        MatTabsModule],
  providers: [FieldListService, GroupingBarService],

  templateUrl: './pivot-reports.component.html',
  styleUrl: './pivot-reports.component.css'
})
export class PivotReportsComponent {
    title = 'reports';
  constructor(private readonly reportService: ReportsServiceService) {}
  page = 1;
  size = 100;
  dataSourceSettings1?: any;
  dataSourceSettings2?: any;
  dataSourceSettings3?: any;

  loadPage1() {
    this.reportService.loadProjectData().subscribe((data: any[]) => {
      this.dataSourceSettings1 = {
        dataSource: data,
        expandAll: true,
        enableSorting: true,
        allowLabelFilter: true,
        allowValueFilter: true,
        rows: [   {name: 'PROJECT_NAME', caption: "Project Name"}, 
          {name: 'TASK_NAME', caption: "Task Name"},
           { name: 'TARGET_START_DATE', caption: "Target Start Date"}],
        // columns: [{ name: 'PROJECT_CODE'}  ,],
        values: [
          { name: 'TARGET_WORK_QTY' },
          { name: 'ACT_WORK_QTY' },
          // { name: 'TARGET_START_DATE'} ,
          // { name: 'TARGET_END_DATE'} ,
          // { name: 'ACT_START_DATE'} ,
          // { name: 'ACT_END_DATE'} ,
          { name: 'TARGET_EQUIP_QTY'} ,
          { name: 'TARGET_WORK_QTY'} ,
          { name: 'FLOAT_PATH'} ,
          { name: 'FLOAT_PATH_ORDER'} ,
          { name: 'FREE_FLOAT_HR_CNT'} ,
          { name: 'TOTAL_FLOAT_HR_CNT'} ,
          { name: 'TOTLFLOATBASEDON'} ,
          // { name: 'LATE_END_DATE'} ,
        ],
        filters: [{name: 'PROJECT_CODE', caption: "Project Code"}, {name: 'STATUS', caption: "Status"}],
        valueaxis: 'row'
      };
      // this.page = page;
    });
  }

  loadPage2() {
    this.reportService.loadProjectData().subscribe((data: any[]) => {
      this.dataSourceSettings2 = {
        dataSource: data,
        expandAll: true,
        enableSorting: true,
        allowLabelFilter: true,
        allowValueFilter: true,
        rows: [   {name: 'PROJECT_CODE', caption: "Project Code"}, { name: 'TARGET_START_DATE'}],
        // columns: [{ name: 'PROJECT_CODE'}  ,],
        values: [
          { name: 'TARGET_WORK_QTY' },
          { name: 'ACT_WORK_QTY' },
          // { name: 'TARGET_START_DATE'} ,
          // { name: 'TARGET_END_DATE'} ,
          // { name: 'ACT_START_DATE'} ,
          // { name: 'ACT_END_DATE'} ,
          { name: 'TARGET_EQUIP_QTY'} ,
          { name: 'TARGET_WORK_QTY'} ,
          { name: 'FLOAT_PATH'} ,
          { name: 'FLOAT_PATH_ORDER'} ,
          { name: 'FREE_FLOAT_HR_CNT'} ,
          { name: 'TOTAL_FLOAT_HR_CNT'} ,
          { name: 'TOTLFLOATBASEDON'} ,
          // { name: 'LATE_END_DATE'} ,
        ],
        filters: [{name: 'PROJECT_CODE', caption: "Project Code"}, {name: 'STATUS', caption: "Status"}],
        valueaxis: 'row'
      };
      // this.page = page;
    });
  }

  ngOnInit(): void {
    // this.loadPage1();
    // this.loadPage2();
    this.loadPivotTaskDetail();
  }

  private loadPivotTaskDetail(): void {
    this.reportService.loadPivotTaskDetail().subscribe({
      next: (data) => {
        const pivotTaskData = data || [];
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
          ],
          valueaxis: 'row'
        };
      },
      error: (err) => {
        console.error('Error fetching pivot task detail:', err);
        this.dataSourceSettings3 = {
          dataSource: [],
          rows: [],
          columns: [],
          values: []
        };
      }
    });
  }
}
