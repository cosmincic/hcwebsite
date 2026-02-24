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
  public projectUDFData: any[] = [];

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

      const projectUdfSubscription = this.reportService.loadProjectUDFData()
          .subscribe({
            next: data => {
              this.projectUDFData = data || [];
              // console.log('Project UDF data fetched successfully:', this.projectUDFData);
            },
            error: err => {
              console.error('Error fetching project UDF data:', err);
            }
          });

      this.destroyRef.onDestroy(() => {
        subscription.unsubscribe();
        projectCodeSubscription.unsubscribe();
        projectSpreadSubscription.unsubscribe();
        projectUdfSubscription.unsubscribe();
      });
  }

  private flattenProjectSpreadData(data: any): any[] {
    const flattened: any[] = [];
    
    if (!data) {
      // console.warn('flattenProjectSpreadData: data is null or undefined');
      return flattened;
    }

    // console.log('=== PROJECT SPREAD FLATTENING START ===');
    // console.log('Data type:', typeof data);
    console.log('Is array?:', Array.isArray(data));
    if (typeof data === 'object') {
      console.log('Data keys:', Object.keys(data));
    }

    // If data is an array of objects with project and spreadData
    if (Array.isArray(data)) {
      // console.log('Processing array with', data.length, 'items');
      data.forEach((item: any, index: number) => {
        // console.log(`Processing item ${index}:`, item);
        
        // Check if item has project and spreadData structure
        if (item.project && Array.isArray(item.spreadData)) {
          // console.log(`Item ${index} has project and spreadData array with ${item.spreadData.length} items`);
          
          // Flatten each spread data item with project info
          item.spreadData.forEach((spreadItem: any) => {
            // Check if spreadItem has Period array
            if (Array.isArray(spreadItem.Period)) {
              // console.log(`SpreadItem has Period array with ${spreadItem.Period.length} items`);
              spreadItem.Period.forEach((periodItem: any) => {
                flattened.push({
                  ProjectId: item.project.Id,
                  ProjectObjectId: item.project.ObjectId,
                  ProjectName: item.project.Name,
                  StartDate: periodItem.StartDate,
                  EndDate: periodItem.EndDate,
                  PeriodType: spreadItem.PeriodType,
                  ...periodItem // Spread period properties
                });
              });
            } else {
              // If no Period array, treat spreadItem as a single row
              flattened.push({
                ProjectId: item.project.Id,
                ProjectObjectId: item.project.ObjectId,
                ProjectName: item.project.Name,
                StartDate: spreadItem.StartDate,
                EndDate: spreadItem.EndDate,
                PeriodType: spreadItem.PeriodType,
                ...spreadItem
              });
            }
          });
        } else if (item.ProjectId && item.spreadData) {
          // Handle alternate structure
          // console.log(`Item ${index} has ProjectId and spreadData`);
          if (Array.isArray(item.spreadData)) {
            item.spreadData.forEach((spreadItem: any) => {
              // Check if spreadItem has Period array
              if (Array.isArray(spreadItem.Period)) {
                spreadItem.Period.forEach((periodItem: any) => {
                  flattened.push({
                    ProjectId: item.ProjectId,
                    ProjectObjectId: item.ProjectObjectId,
                    StartDate: periodItem.StartDate,
                    EndDate: periodItem.EndDate,
                    PeriodType: spreadItem.PeriodType,
                    ...periodItem
                  });
                });
              } else {
                flattened.push({
                  ProjectId: item.ProjectId,
                  ProjectObjectId: item.ProjectObjectId,
                  StartDate: spreadItem.StartDate || item.StartDate,
                  EndDate: spreadItem.EndDate || item.EndDate,
                  PeriodType: spreadItem.PeriodType,
                  ...spreadItem
                });
              }
            });
          }
        } else if (item.ProjectId && item.Period) {
          // Handle case where Period is used directly at item level
          console.log(`Item ${index} has ProjectId and Period array with ${item.Period.length} items`);
          if (Array.isArray(item.Period)) {
            item.Period.forEach((periodItem: any) => {
              flattened.push({
                ProjectId: item.ProjectId,
                ProjectObjectId: item.ProjectObjectId,
                StartDate: periodItem.StartDate,
                EndDate: periodItem.EndDate,
                PeriodType: item.PeriodType,
                ...periodItem
              });
            });
          }
        }
      });
      // console.log('=== PROJECT SPREAD FLATTENING COMPLETE ===');
      // console.log('Total flattened records:', flattened.length);
      return flattened;
    }

    // If data is an object (Map structure from backend)
    if (typeof data === 'object') {
      // console.log('Data is object, processing keys:', Object.keys(data));
      Object.keys(data).forEach((key: string) => {
        // console.log(`Processing key: ${key}, value:`, data[key]);
        const projectArray = data[key];
        if (Array.isArray(projectArray)) {
          // console.log(`Key ${key} contains array with ${projectArray.length} items`);
          projectArray.forEach((item: any) => {
            flattened.push({
              ProjectId: item.ProjectId,
              ProjectObjectId: item.ProjectObjectId,
              StartDate: item.StartDate,
              EndDate: item.EndDate,
              PeriodType: item.PeriodType,
              ...item
            });
          });
        }
      });
    }

    // console.log('=== PROJECT SPREAD FLATTENING RESULT ===');
    // console.log(`Total flattened records: ${flattened.length}`);
    // console.log('Sample record (first):', flattened[0]);
    return flattened;
  }
}
