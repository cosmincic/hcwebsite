import { Component } from '@angular/core';
import { IDataSet, PivotViewAllModule } from '@syncfusion/ej2-angular-pivotview';

@Component({
  selector: 'app-user-pivot-report',
  imports: [PivotViewAllModule],
  templateUrl: './user-pivot-report.component.html',
  styleUrl: './user-pivot-report.component.css'
})
export class UserPivotReportComponent {
    public taskData: IDataSet[] = [];
    
}
