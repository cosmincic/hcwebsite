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

type ComparisonTotals = {
  plannedUnits: number;
  actualUnits: number;
  plannedDuration: number;
  actualDuration: number;
  plannedCost: number;
  actualCost: number;
};

type ComparisonActivity = {
  key: string;
  activityId: string;
  activityName: string;
  plannedUnits: number;
  actualUnits: number;
  plannedDuration: number;
  actualDuration: number;
  plannedCost: number;
  actualCost: number;
};

type ComparisonCard = {
  title: string;
  subtitle?: string;
  totals: ComparisonTotals;
  activities: ComparisonActivity[];
};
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
  selectedBaselineProjectObjectId = '';
  projectSearch = '';
  isLoading = false;
  hasLoadedAllTasks = false;
  isLoadingResourceByProject = true;
  isLoadingBaseline = false;
  baselineProject: ComparisonCard | null = null;
  baselineBaselines: ComparisonCard[] = [];

  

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

  onBaselineProjectChange(value: string): void {
    this.selectedBaselineProjectObjectId = value || '';
    this.baselineProject = null;
    this.baselineBaselines = [];

    if (!this.selectedBaselineProjectObjectId) {
      return;
    }

    this.loadBaselineComparisonByProject(this.selectedBaselineProjectObjectId);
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
              { name: 'activityName', caption: 'Activity Name' },
              // { name: 'resourceId', caption: 'Resource ID' },?
              { name: 'resourceName', caption: 'Resource Name' },
              // { name: 'startDate', caption: 'Start Date', visible: false  },
              // { name: 'actualStartDate', caption: 'Actual Start Date', visible: false },
              // { name: 'finishDate', caption: 'Finish Date', visible: false },
              // { name: 'actualFinishDate', caption: 'Actual Finish Date', visible: false }
            ],
            // columns: [
            //         { name: 'activityName', caption: 'Activity Name' },
            //         { name: 'activityId', caption: 'Activity ID' },
            //       ],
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
              // { name: 'statusCode', caption: 'Status Code' },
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

  private loadBaselineComparisonByProject(projectObjectId: string): void {
    this.isLoadingBaseline = true;
    this.reportService.loadResourceAssignmentByProjectBaseline(projectObjectId)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (data) => {
          const normalized = this.normalizeBaselineResponse(data);
          this.baselineProject = normalized.project;
          this.baselineBaselines = normalized.baselines;
          this.isLoadingBaseline = false;
        },
        error: (err) => {
          console.error('Error fetching baseline comparison:', err);
          this.baselineProject = null;
          this.baselineBaselines = [];
          this.isLoadingBaseline = false;
        }
      });
  }

  private normalizeBaselineResponse(data: any): { project: ComparisonCard | null; baselines: ComparisonCard[] } {
    const payload = this.normalizeBaselinePayload(data);
    const projectDTO = payload?.projectDTO as Record<string, any[]> | undefined;
    const baselineDTO = payload?.baselineDTO as Array<Record<string, any[]>> | Record<string, any[]> | undefined;
    let projectCard: ComparisonCard | null = null;

    if (projectDTO && typeof projectDTO === 'object') {
      const projectKey = Object.keys(projectDTO)[0] ?? null;
      const projectItems = projectKey ? projectDTO[projectKey] : [];
      projectCard = this.buildComparisonCard('Project', projectKey, projectItems, false);
    }

    const baselineCards: ComparisonCard[] = [];
    const baselineEntries = Array.isArray(baselineDTO)
      ? baselineDTO
      : baselineDTO && typeof baselineDTO === 'object'
        ? [baselineDTO]
        : [];

    for (const baselineEntry of baselineEntries) {
      if (!baselineEntry || typeof baselineEntry !== 'object') {
        continue;
      }
      const baselineKey = Object.keys(baselineEntry)[0] ?? null;
      const baselineItems = baselineKey ? baselineEntry[baselineKey] : [];
      baselineCards.push(this.buildComparisonCard('Baseline', baselineKey, baselineItems, true));
    }

    return { project: projectCard, baselines: baselineCards };
  }

  private normalizeBaselinePayload(data: any): any {
    if (Array.isArray(data)) {
      return data.find((item) => item && (item.projectDTO || item.baselineDTO)) ?? data[0];
    }
    return data;
  }

  private buildComparisonCard(
    fallbackTitle: string,
    labelKey: string | null,
    rawItems: any[],
    isBaseline: boolean
  ): ComparisonCard {
    const items = Array.isArray(rawItems) ? rawItems : [];
    const assignments = items
      .map((item) => this.extractAssignment(item))
      .filter((item) => !!item);

    const totals = this.computeTotals(assignments);
    const activities = this.computeActivities(assignments);

    const sample = assignments[0] ?? {};
    const sampleProjectId = String(sample.projectId ?? '');
    const sampleProjectName = String(sample.projectName ?? '');

    let title = this.formatTitle(sampleProjectId, sampleProjectName, fallbackTitle);
    let subtitle = '';

    if (isBaseline) {
      const baselineInfo = this.parseBaselineLabel(labelKey);
      const baselineId = baselineInfo.objectId ?? '';
      const status = baselineInfo.status ?? '';
      if (!sampleProjectId && !sampleProjectName && baselineId) {
        title = `Baseline ${baselineId}`;
      }
      if (status) {
        subtitle = `Status: ${status}`;
      }
      if (baselineId) {
        subtitle = subtitle ? `${subtitle} | Baseline ID: ${baselineId}` : `Baseline ID: ${baselineId}`;
      }
    } else {
      const projectInfo = this.parseProjectLabel(labelKey);
      const projectId = projectInfo.projectId ?? sampleProjectId;
      const projectName = projectInfo.projectName ?? sampleProjectName;
      title = this.formatTitle(projectId, projectName, fallbackTitle);
      if (projectInfo.objectId) {
        subtitle = `Project Object ID: ${projectInfo.objectId}`;
      }
    }

    return {
      title,
      subtitle: subtitle || undefined,
      totals,
      activities
    };
  }

  private computeTotals(assignments: any[]): ComparisonTotals {
    return assignments.reduce<ComparisonTotals>((acc, assignment) => {
      const plannedUnits = this.toNumber(assignment.plannedUnits);
      const remainingUnits = this.toNumber(assignment.remainingUnits);
      const plannedDuration = this.toNumber(assignment.plannedDuration);
      const actualDuration = this.toNumber(assignment.actualDuration);
      const plannedCost = this.toNumber(assignment.plannedCost);
      const actualCost = this.toNumber(assignment.actualCost);
      const actualUnits = this.computeActualUnits(assignment, plannedUnits, remainingUnits);

      acc.plannedUnits += plannedUnits;
      acc.actualUnits += actualUnits;
      acc.plannedDuration += plannedDuration;
      acc.actualDuration += actualDuration;
      acc.plannedCost += plannedCost;
      acc.actualCost += actualCost;
      return acc;
    }, {
      plannedUnits: 0,
      actualUnits: 0,
      plannedDuration: 0,
      actualDuration: 0,
      plannedCost: 0,
      actualCost: 0
    });
  }

  private computeActivities(assignments: any[]): ComparisonActivity[] {
    const activityMap = new Map<string, ComparisonActivity>();

    assignments.forEach((assignment) => {
      const activityId = String(assignment.activityId ?? '');
      const activityName = String(assignment.activityName ?? '');
      const key = activityId || activityName || 'Unknown activity';
      const plannedUnits = this.toNumber(assignment.plannedUnits);
      const remainingUnits = this.toNumber(assignment.remainingUnits);
      const plannedDuration = this.toNumber(assignment.plannedDuration);
      const actualDuration = this.toNumber(assignment.actualDuration);
      const plannedCost = this.toNumber(assignment.plannedCost);
      const actualCost = this.toNumber(assignment.actualCost);
      const actualUnits = this.computeActualUnits(assignment, plannedUnits, remainingUnits);

      const existing = activityMap.get(key);
      if (existing) {
        existing.plannedUnits += plannedUnits;
        existing.actualUnits += actualUnits;
        existing.plannedDuration += plannedDuration;
        existing.actualDuration += actualDuration;
        existing.plannedCost += plannedCost;
        existing.actualCost += actualCost;
      } else {
        activityMap.set(key, {
          key,
          activityId,
          activityName,
          plannedUnits,
          actualUnits,
          plannedDuration,
          actualDuration,
          plannedCost,
          actualCost
        });
      }
    });

    return Array.from(activityMap.values())
      .sort((a, b) => b.plannedCost - a.plannedCost)
      .slice(0, 12);
  }

  private extractAssignment(item: any): any {
    return item?.resourceAssignmentDTO ?? item?.resourceAssignment ?? item ?? null;
  }

  private parseProjectLabel(labelKey: string | null): { projectId?: string; projectName?: string; objectId?: string } {
    if (!labelKey) {
      return {};
    }
    const projectIdMatch = labelKey.match(/projectId='([^']+)'/i);
    const projectNameMatch = labelKey.match(/projectName='([^']+)'/i);
    const objectIdMatch = labelKey.match(/objectId=([^,}]+)/i);
    return {
      projectId: projectIdMatch?.[1],
      projectName: projectNameMatch?.[1],
      objectId: objectIdMatch?.[1]
    };
  }

  private parseBaselineLabel(labelKey: string | null): { objectId?: string; status?: string } {
    if (!labelKey) {
      return {};
    }
    const objectIdMatch = labelKey.match(/ObjectId=([^,}]+)/i);
    const statusMatch = labelKey.match(/Status='([^']+)'/i);
    return {
      objectId: objectIdMatch?.[1],
      status: statusMatch?.[1]
    };
  }

  private formatTitle(projectId: string, projectName: string, fallback: string): string {
    const label = [projectId, projectName].filter((value) => value).join(' - ');
    return label || fallback;
  }

  private computeActualUnits(assignment: any, plannedUnits: number, remainingUnits: number): number {
    const actualUnitsRaw = assignment?.actualUnits;
    if (actualUnitsRaw !== undefined && actualUnitsRaw !== null && actualUnitsRaw !== '') {
      return this.toNumber(actualUnitsRaw);
    }
    if (Number.isFinite(plannedUnits) && Number.isFinite(remainingUnits)) {
      return plannedUnits - remainingUnits;
    }
    return 0;
  }

  private toNumber(value: unknown): number {
    const numberValue = typeof value === 'number' ? value : Number(value);
    return Number.isFinite(numberValue) ? numberValue : 0;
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
