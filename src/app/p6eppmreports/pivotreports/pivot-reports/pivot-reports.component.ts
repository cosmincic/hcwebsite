import { Component } from '@angular/core';
import { DataManager, WebApiAdaptor } from '@syncfusion/ej2-data'
import { PivotViewAllModule, PivotFieldListAllModule, FieldListService, GroupingBarService } from '@syncfusion/ej2-angular-pivotview';
import { ReportsServiceService } from '../../psreportservices/reports-service.service';
import { SeoMetaComponentComponent } from '../../seo-meta-component/seo-meta-component.component';
@Component({
  selector: 'app-reports',
  imports: [PivotViewAllModule,
        PivotFieldListAllModule, SeoMetaComponentComponent,],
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

  loadPage1() {
    this.reportService.loadProjectData().subscribe(data => {
      this.dataSourceSettings1 = {
        dataSource: data,
        expandAll: true,
        enableSorting: true,
        rows: [   {name: 'PROJECT_CODE'}],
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
        filter: [{name: 'PROJECT_CODE'}],
        valueaxis: 'row'
      };
      // this.page = page;
    });
  }

  loadPage2() {
    this.reportService.loadProjectData().subscribe(data => {
      this.dataSourceSettings2 = {
        dataSource: data,
        expandAll: true,
        enableSorting: true,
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
        filter: [{name: 'PROJECT_CODE'}],
        valueaxis: 'row'
      };
      // this.page = page;
    });
  }

  ngOnInit(): void {
    this.loadPage1();
    this.loadPage2();
  }
}
