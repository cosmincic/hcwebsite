import { Component, Input } from '@angular/core';
import { GanttModule } from "@syncfusion/ej2-angular-gantt";
import { environment } from '../../../../environment';
import { registerLicense } from '@syncfusion/ej2-base';
registerLicense(environment.syncfusionLicenseKey);

@Component({
  selector: 'app-planning-component',
  imports: [GanttModule],
  templateUrl: './planning-component.component.html',
  styleUrl: './planning-component.component.css'
})
export class PlanningComponentComponent {
  @Input() data: Object[] = [];
  public taskSettings: Object = {
    id: 'taskId',
    name: 'taskName',
    startDate: 'startDate',
    endDate: 'finishText', // or map to correct field if needed
    duration: 'durationHours',
    progress: 'progress',
    child: 'subtasks'
  };
  // No service call here; data is provided by parent
}
