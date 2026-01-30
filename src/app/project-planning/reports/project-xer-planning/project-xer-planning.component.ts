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
      private route: ActivatedRoute,
      private destroyRef: DestroyRef
  ) {}

  public projectData: any[] = [];

  public toolbar: Object[] = ['ColumnChooser', 'ExcelExport', 'CsvExport'];
  
  @ViewChild('grid') grid!: GridComponent;
  
  ngOnInit(): void {
    this.route.queryParamMap
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(params => {
        const sessionId = params.get('sessionId');

        if (!sessionId) {
          console.warn('No sessionId provided');
          this.projectData = [];
          return;
        }

        this.taskService
          .loadProjectReport(sessionId)
          .subscribe({
            next: data => {
              this.projectData = data ?? [];

              // Build columns ONLY when data exists
              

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
}
