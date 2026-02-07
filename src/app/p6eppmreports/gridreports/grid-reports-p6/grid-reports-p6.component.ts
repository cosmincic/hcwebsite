import { HttpClient } from '@angular/common/http';
import { Component, DestroyRef, signal, ViewChild } from '@angular/core';
import { EditSettings, EditSettingsModel, GridAllModule, GridComponent, PageSettingsModel, ToolbarItems } from '@syncfusion/ej2-angular-grids';
import { ReportsServiceService } from '../../psreportservices/reports-service.service';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTabsModule } from '@angular/material/tabs';
import { SeoMetaComponentComponent } from '../../seo-meta-component/seo-meta-component.component';

import { environment } from '../../../../../environment';
import { registerLicense } from '@syncfusion/ej2-base';
registerLicense(environment.syncfusionLicenseKey);

@Component({
  selector: 'app-grid-reports-p6',
  imports: [GridAllModule, MatProgressSpinnerModule, MatTabsModule],
  templateUrl: './grid-reports-p6.component.html',
  styleUrl: './grid-reports-p6.component.css'
})
export class GridReportsP6Component {
   @ViewChild('editableGrid') grid!: GridComponent;
  
   constructor (private readonly reportService: ReportsServiceService, private readonly destroyRef: DestroyRef)  {}

  public pageSettings: PageSettingsModel = {pageSize: 20, pageSizes: [10, 20, 50, 100, 'All']};
  public editSettings: EditSettingsModel = {allowAdding: true, allowEditing: true, allowDeleting: true, mode: 'Normal'};
  public toolbar: ToolbarItems[] = ['Add', 'Edit', 'Delete', 'Update', 'Cancel', 'ExcelExport' ];
  isFetching = signal(false);


  toolbarClick(args: any): void {
     if (args.item.id?.toLowerCase().includes('excelexport')) {
      // console.log("Export triggered");
      this.grid.excelExport();
    }
  }

  public objectData: any[] = [];
  public projectCodeData: any[] = [];
  public projectSpreadData: any[] = [];

  ngOnInit(): void {
      this.isFetching.set(true);
      const subscription = this.reportService.loadProject()
          .subscribe({
            next: data => {
                this.objectData = data;
                // console.log('Data fetched successfully:', data);
            },
            error: err => {
                console.error('Error fetching data:', err);
                this.isFetching.set(false); // stop loading on error too
            },
            complete: () => {
                this.isFetching.set(false);
            }
        });

      const projectCodeSubscription = this.reportService.loadProjectCodeData()
            .subscribe({
            next: data => {
              this.projectCodeData = data;
              // console.log('Project codes §fetched successfully:', data);
            },
            error: err => {
              console.error('Error fetching project codes:', err);
            }
          });

      const projectSpreadSubscription = this.reportService.loadProjectSpreadData()
          .subscribe({
            next: data => {
              // Flatten the nested period data from the map response
              this.projectSpreadData = this.flattenProjectSpreadData(data);
              // console.log('Project spread data fetched successfully:', this.projectSpreadData);
            },
            error: err => {
              console.error('Error fetching project spread data:', err);
            }
          });

      this.destroyRef.onDestroy(() => {
        subscription.unsubscribe();
        projectCodeSubscription.unsubscribe();
        projectSpreadSubscription.unsubscribe();
      });
  }

  private flattenProjectSpreadData(data: any): any[] {
    const flattened: any[] = [];
    
    // Handle Map response (object with keys mapping to arrays)
    if (data && typeof data === 'object' && !Array.isArray(data)) {
      // Extract project info from key and merge with period data
      Object.keys(data).forEach((key: string) => {
        const projectArray = data[key];
        if (Array.isArray(projectArray)) {
          projectArray.forEach((projectItem: any) => {
            // Each item has ProjectId, ProjectObjectId, StartDate, EndDate, PeriodType, Period
            if (projectItem.Period && Array.isArray(projectItem.Period)) {
              // Flatten the Period array
              projectItem.Period.forEach((period: any) => {
                flattened.push({
                  ProjectId: projectItem.ProjectId,
                  ProjectObjectId: projectItem.ProjectObjectId,
                  ProjectStartDate: projectItem.StartDate,
                  ProjectEndDate: projectItem.EndDate,
                  PeriodType: projectItem.PeriodType,
                  ...period,  // Merge all period properties
                  _projectKey: key
                });
              });
            }
          });
        }
      });
    } else if (Array.isArray(data)) {
      // Handle array response
      data.forEach((item: any) => {
        if (item.Period && Array.isArray(item.Period)) {
          item.Period.forEach((period: any) => {
            flattened.push({
              ...item,
              ...period,
              ProjectId: item.ProjectId,
              ProjectObjectId: item.ProjectObjectId
            });
          });
        } else {
          flattened.push(item);
        }
      });
    }
    return flattened;
  }
}
