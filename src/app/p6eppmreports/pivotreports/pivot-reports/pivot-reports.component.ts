import { CommonModule } from '@angular/common';
import { Component, DestroyRef, ViewChild } from '@angular/core';
import { DataManager, WebApiAdaptor } from '@syncfusion/ej2-data'
import { PivotViewAllModule, PivotFieldListAllModule, FieldListService, GroupingBarService, PivotViewComponent, ExcelExportService } from '@syncfusion/ej2-angular-pivotview';
import { MatTabsModule } from '@angular/material/tabs';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { FormsModule } from '@angular/forms';
import { ReportsServiceService } from '../../psreportservices/reports-service.service';
import { SeoMetaComponentComponent } from '../../seo-meta-component/seo-meta-component.component';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Visible3DLabels } from '@syncfusion/ej2-angular-charts';
@Component({
  selector: 'app-reports',
      imports: [CommonModule,
        PivotViewAllModule,
        PivotFieldListAllModule,
        MatTabsModule,
        MatFormFieldModule,
        MatSelectModule,
        FormsModule],
  providers: [FieldListService, GroupingBarService, ExcelExportService],

  templateUrl: './pivot-reports.component.html',
  styleUrl: './pivot-reports.component.css'
})
export class PivotReportsComponent {
    title = 'reports';
  constructor(private readonly reportService: ReportsServiceService, private readonly destroyRef: DestroyRef) {}
  @ViewChild('pivotview3') pivotView3?: PivotViewComponent;
  @ViewChild('pivotview1') pivotView1?: PivotViewComponent;
  page = 1;
  size = 100;
  dataSourceResourceAssignment?: any;
  resourceAssignmentData: any[] = [];

  dataSourceAllTasks?: any;
  dataSourceSettings1?: any;
  dataSourceProjectId: Array<{ projectObjectId: string; projectId: string; projectName: string }> = [];
  selectedProjectObjectId = '';
  projectSearch = '';
  isLoading = false;
  hasLoadedAllTasks = false;
  isLoadingResourceByProject = true;

  

  ngOnInit(): void {
    // this.loadPage1();
    // this.loadPage2();
    this.loadProjectData();
  }

  onTabChange(index: number): void {
    if (index === 0 && !this.hasLoadedAllTasks) {
      this.loadPivotTaskDetail();
    }
  }

  private loadPivotTaskDetail(): void {
    if (this.hasLoadedAllTasks) {
      return;
    }
    this.isLoading = true;
    this.reportService.loadPivotTaskDetail().subscribe({
      next: (data) => {
        const pivotTaskData = data || [];
        this.isLoading = false;
        this.hasLoadedAllTasks = true;

        this.dataSourceAllTasks = {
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
        this.hasLoadedAllTasks = true;
        this.dataSourceAllTasks = {
          dataSource: [],
          rows: [],
          columns: [],
          values: []
        };
      }
    });
  }

  private loadProjectData(): void {
    this.isLoadingResourceByProject = true;
    this.reportService.loadProjectDataForPivot()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
      next: (data) => {
        const raw = data as unknown;
        const list = Array.isArray(raw) ? raw : [];
        const isArrayOfArrays = Array.isArray(list[0]);
        this.dataSourceProjectId = (list as any[]).map((item: any) => {
          if (isArrayOfArrays) {
            return {
              projectObjectId: String(item?.[0] ?? ''),
              projectId: String(item?.[1] ?? ''),
              projectName: String(item?.[2] ?? '')
            };
          }

          return {
            projectObjectId: String(item?.objectId ?? item?.ObjectId ?? ''),
            projectId: String(item?.id ?? item?.Id ?? ''),
            projectName: String(item?.name ?? item?.Name ?? '')
          };
        }).filter((item) => item.projectObjectId && item.projectId);
        this.isLoadingResourceByProject = false;
      },
      error: (err) => {
        console.error('Error fetching project list:', err);
        this.dataSourceProjectId = [];
        this.isLoadingResourceByProject = false;
      }
    });
  }

  onProjectChange(value: string): void {
    this.selectedProjectObjectId = value || '';
    if (!this.selectedProjectObjectId) {
      this.resourceAssignmentData = [];
      this.dataSourceResourceAssignment = {
        dataSource: [],
        rows: [],
        columns: [],
        values: []
      };
      return;
    }

    this.loadResourceAssignmentByProject(this.selectedProjectObjectId);
  }

  onProjectSearchInput(event: Event): void {
    event.stopPropagation();
  }

  get filteredProjects(): Array<{ projectObjectId: string; projectId: string; projectName: string }> {
    const query = this.projectSearch.trim().toLowerCase();
    if (!query) {
      return this.dataSourceProjectId;
    }

    return this.dataSourceProjectId.filter((project) =>
      project.projectId.toLowerCase().includes(query) ||
      project.projectName.toLowerCase().includes(query)
    );
  }


  private loadResourceAssignmentByProject(projectObjectId: string): void {
    this.isLoadingResourceByProject = true;
    this.reportService.loadResourceAssignmentByProject(projectObjectId)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (data) => {
          this.resourceAssignmentData = data || [];
          this.dataSourceResourceAssignment = {
            dataSource: this.resourceAssignmentData,
            expandAll: true,
            enableSorting: true,
            allowLabelFilter: true,
            allowValueFilter: true,
            rows: [
              
              { name: 'projectId', caption: 'Project ID' },
              { name: 'projectName', caption: 'Project Name' },
              { name: 'resourceId', caption: 'Resource ID' },
              { name: 'resourceName', caption: 'Resource Name' },
              // { name: 'startDate', caption: 'Start Date', visible: false  },
              // { name: 'actualStartDate', caption: 'Actual Start Date', visible: false },
              // { name: 'finishDate', caption: 'Finish Date', visible: false },
              // { name: 'actualFinishDate', caption: 'Actual Finish Date', visible: false }
            ],
            columns: [
                    { name: 'activityName', caption: 'Activity Name' },
                    { name: 'activityId', caption: 'Activity ID' },
                  ],
            values: [
              { name: 'percentComplete', caption: 'Percent Complete' },
            
              { name: 'plannedUnits', caption: 'Planned Units' },
              { name: 'remainingUnits', caption: 'Remaining Units' },
              { name: 'plannedDuration', caption: 'Planned Duration' },
              { name: 'actualDuration', caption: 'Actual Duration' },
              { name: 'remainingDuration', caption: 'Remaining Duration' },
              { name: 'plannedCost', caption: 'Planned Cost' },
              { name: 'actualCost', caption: 'Actual Cost' },
              { name: 'plannedLag', caption: 'Planned Lag' },
              { name: 'remainingLag', caption: 'Remaining Lag' }
            ],
            filters: [
              { name: 'resourceType', caption: 'Resource Type' },
              { name: 'rateSource', caption: 'Rate Source' },
              { name: 'rateType', caption: 'Rate Type' },
              { name: 'statusCode', caption: 'Status Code' },
            ],
            valueaxis: 'row'
          };
          this.isLoadingResourceByProject = false;
        },
        error: (err) => {
          console.error('Error fetching resource assignment:', err);
          this.resourceAssignmentData = [];
          this.dataSourceResourceAssignment = {
            dataSource: [],
            rows: [],
            columns: [],
            values: []
          };
          this.isLoadingResourceByProject = false;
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

  exportResourceAssignmentExcel(): void {
    const pivot = this.pivotView1 as any;
    pivot?.excelExport?.();
  }

  exportResourceAssignmentCsv(): void {
    const pivot = this.pivotView1 as any;
    pivot?.excelExport?.({ exportType: 'CSV' });
  }
}
