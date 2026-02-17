import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { environment } from '../../../../environment';
import { MatTabGroup, MatTabsModule } from "@angular/material/tabs";
import { GridModule, PageService, SortService, FilterService, GroupService, ColumnChooserService, FreezeService, ExcelExportService, PdfExportService, ResizeService } from "@syncfusion/ej2-angular-grids";
import { MatProgressSpinnerModule } from "@angular/material/progress-spinner";
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormsModule } from '@angular/forms';
import { ApiCustomLoginService } from './api-custom-login.service';
import { registerLicense } from '@syncfusion/ej2-base';
registerLicense(environment.syncfusionLicenseKey); 

@Component({
  selector: 'app-user-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, MatTabGroup, MatTabsModule, GridModule, MatProgressSpinnerModule, MatSelectModule, MatFormFieldModule, FormsModule],
  providers: [PageService, SortService, FilterService, GroupService, ColumnChooserService, FreezeService, ExcelExportService, PdfExportService, ResizeService],
  templateUrl: './user-dashboard.component.html',
  styleUrls: ['./user-dashboard.component.css']
})
export class UserDashboardComponent implements OnInit {

    constructor(private readonly loginService: ApiCustomLoginService) {}
    
    // Data properties
    objectData: any[] = [];
    projectCodeData: any[] = [];
    projectSpreadData: any[] = [];
    projectUDFData: any[] = [];
    
    // Loading state
    isFetching = signal(false);
    
    // Page size options
    pageSizeOptions = [5, 10, 25, 50, 100];
    selectedPageSize = signal(10);
    
    // Pagination settings
    pageSettings = signal({ pageSize: 10 });

    // Grid height setting
    gridHeight = 'calc(100vh - 300px)';

    ngOnInit(): void {
      this.isFetching.set(true);
      this.loadAllData();
    }

    private loadAllData(): void {
      // Load Project Data
      this.loginService.loadProjectData().subscribe({
        next: (data) => {
          this.objectData = data || [];
          this.loadProjectCodeData();
        },
        error: (error) => {
          console.error('Error loading project data:', error);
          this.isFetching.set(false);
        }
      });
    }

    private loadProjectCodeData(): void {
      this.loginService.loadProjectCodeData().subscribe({
        next: (data) => {
          this.projectCodeData = data || [];
          this.loadProjectSpreadData();
        },
        error: (error) => {
          console.error('Error loading project code data:', error);
          this.isFetching.set(false);
        }
      });
    }

    private loadProjectUDFData(): void {
        this.loginService.loadProjectUDFData().subscribe({
            next: (data) => {
                console.log('Project UDF Data received:', data);
                this.projectUDFData = data || [];
                this.isFetching.set(false);
            },
            error: (error) => {
                console.error('Error loading project UDF data:', error);
                this.isFetching.set(false);
            }
        });
    }
   private loadProjectSpreadData(): void {
        this.loginService.loadProjectSpreadData().subscribe({
            next: (data) => {
            // console.log('Project Spread Data received (raw):', data);
            // console.log('Data type:', typeof data);
            // console.log('Is array?:', Array.isArray(data));
            // console.log('Data keys:', data ? Object.keys(data) : 'null');
            
            // Flatten the data if needed
            this.projectSpreadData = this.flattenProjectSpreadData(data);
            // console.log('Flattened projectSpreadData:', this.projectSpreadData);
            // console.log('Flattened length:', this.projectSpreadData.length);
            this.loadProjectUDFData();
            },
            error: (error) => {
                console.error('Error loading project spread data:', error);
            this.isFetching.set(false);
            }
        });
    }

    toolbarClick(args: any): void {
      // Handle toolbar actions (column chooser, export, etc.)
      console.log('Toolbar clicked:', args);
    }

    onPageSizeChange(newSize: number): void {
      this.selectedPageSize.set(newSize);
      this.pageSettings.set({ pageSize: newSize });
      console.log('Page size changed to:', newSize);
    }

    private flattenProjectSpreadData(data: any): any[] {
      const flattened: any[] = [];
      
      if (!data) {
        console.warn('flattenProjectSpreadData: data is null or undefined');
        return flattened;
      }

      // If data is an array of objects with project and spreadData
      if (Array.isArray(data)) {
        console.log('Data is array with', data.length, 'items');
        data.forEach((item: any, index: number) => {
        //   console.log(`Processing item ${index}:`, item);
          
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
            console.log(`Item ${index} has ProjectId and spreadData`);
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
            // console.log(`Item ${index} has ProjectId and Period array with ${item.Period.length} items`);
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
        return flattened;
      }

      // If data is an object (Map structure from backend)
      if (typeof data === 'object') {
        // console.log('Data is object, processing keys:', Object.keys(data));
        Object.keys(data).forEach((key: string) => {
          console.log(`Processing key: ${key}, value:`, data[key]);
          const projectArray = data[key];
          if (Array.isArray(projectArray)) {
            console.log(`Key ${key} contains array with ${projectArray.length} items`);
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

    //   console.log(`Flattening complete: ${flattened.length} items`);
      return flattened;
    }
}