import { HttpClient } from '@angular/common/http';
import { Component, DestroyRef, signal, ViewChild } from '@angular/core';
import { EditSettings, EditSettingsModel, GridAllModule, GridComponent, PageSettingsModel, ToolbarItems } from '@syncfusion/ej2-angular-grids';
import { ReportsServiceService } from '../../psreportservices/reports-service.service';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';
import { SeoMetaComponentComponent } from '../../seo-meta-component/seo-meta-component.component';


@Component({
  selector: 'app-grid-reports-p6',
  imports: [GridAllModule, MatProgressSpinnerModule, SeoMetaComponentComponent],
  templateUrl: './grid-reports-p6.component.html',
  styleUrl: './grid-reports-p6.component.css'
})
export class GridReportsP6Component {
   @ViewChild('editableGrid') grid!: GridComponent;
  constructor (private readonly reportService: ReportsServiceService, private readonly destroyRef: DestroyRef)  {}

  public pageSettings: PageSettingsModel = {pageSize: 20};
  public editSettings: EditSettingsModel = {allowAdding: true, allowEditing: true, allowDeleting: true, mode: 'Normal'};
  public toolbar: ToolbarItems[] = ['Add', 'Edit', 'Delete', 'Update', 'Cancel', 'ExcelExport' ];
  isFetching = signal(false);


  toolbarClick(args: any): void {
     if (args.item.id?.toLowerCase().includes('excelexport')) {
      console.log("Export triggered");
      this.grid.excelExport();
    }
  }

  public objectData: any[] = [];

  ngOnInit(): void {
      this.isFetching.set(true);
      const subscription = this.reportService.loadResourceAssinmentData()
          .subscribe({
            next: data => {
                this.objectData = data;
            },
            error: err => {
                console.error('Error fetching data:', err);
                this.isFetching.set(false); // stop loading on error too
            },
            complete: () => {
                this.isFetching.set(false);
            }
        });


      this.destroyRef.onDestroy(() => {
        subscription.unsubscribe();
      });
  }

}
