/// <reference types="@angular/localize" />

import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';

import { provideHttpClient } from '@angular/common/http';
import {registerLicense} from '@syncfusion/ej2-base';
registerLicense('Ngo9BigBOggjHTQxAR8/V1JEaF5cXmRCf1FpRmJGdld5fUVHYVZUTXxaS00DNHVRdkdmWXhcd3RVQmddVkJxWEJWYEk=');

import { 
       
        FieldListService as MyPivotFieldListService, 
        GroupingBarService as MyPivotGroupingBarService, 
        GroupingService as MyPivotGroupingService} 
from '@syncfusion/ej2-angular-pivotview';

import {
  EditService as GridEditService,
  ToolbarService as GridToolbarService,
  FilterService as GridFilterService,
  SelectionService as GridSelectionService,
  PageService as GridPageService,
  AggregateService as GridAggregateService,
  GroupService as GridGroupService,
} from '@syncfusion/ej2-angular-grids';

import {
  EditService as GanttEditService,
  ToolbarService as GanttToolbarService,
  SelectionService as GanttSelectionService,
 
} from '@syncfusion/ej2-angular-gantt';
import { environment } from '../environment';

// bootstrapApplication(AppComponent, appConfig)
//   .catch((err) => console.error(err));

bootstrapApplication(AppComponent, {
  providers: [
    ...appConfig.providers, 
    provideHttpClient(),
    GridEditService,
    GridToolbarService,
    GridSelectionService,
    GridPageService,
    GridFilterService,
    GridAggregateService,
    GridGroupService,


    GanttEditService,
    GanttToolbarService,
    GanttSelectionService,


    MyPivotFieldListService,
    MyPivotGroupingBarService,
    MyPivotGroupingService,
  ],
}).catch((err) => console.error(err));