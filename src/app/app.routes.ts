import { Routes } from '@angular/router';
import { BodycComponent } from './layouts/body/bodyc/bodyc.component';
import { P6eppmComponent } from './p6eppmreports/p6eppm.component';
import { PivotReportsComponent } from './p6eppmreports/pivotreports/pivot-reports/pivot-reports.component';
import { GridReportsP6Component } from './p6eppmreports/gridreports/grid-reports-p6/grid-reports-p6.component';
import { ChartQtyComponent } from './p6eppmreports/chartsreport/chart-qty/chart-qty.component';
import { ContactSaleComponent } from './contact-sale/contact-sale.component';
import { P6eppmtechnicalsupportComponent } from './layouts/p6eppmtechnicalsupport/p6eppmtechnicalsupport.component';
import { P6eppmIntegrationComponent } from './p6eppm-integration/p6eppm-integration.component';
import { TimeLoginComponent } from './time-app/time-login/time-login.component';
import { TimeHoursComponent } from './time-app/time-hours/time-hours.component';
import { HomeComponent } from './layouts/home/home.component';
import { ProjectManagementBlogComponent } from './layouts/project-management-blog/project-management-blog.component';
import { PriceComponentComponent } from './price/price-component/price-component.component';

import { UserComponentsComponent } from './login/user-components/user-components.component';
import { LoginProfileComponent } from './login/login-profile/login-profile.component';




export const routes: Routes = [
    {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full'
    },
    {
        path: 'home',
        component: HomeComponent
    },
    {
        path: 'products',
        component: BodycComponent
    },
    {
        path: 'contact',
        component: ContactSaleComponent
    },
  
    {
        path: 'p6-reports',
        component: P6eppmComponent,
    },
     {
        path: 'prices',
        component: PriceComponentComponent,
    },
    {
        path: 'p6-grid-reports',
        // component: GridReportsP6Component
            loadComponent: () => import('./p6eppmreports/gridreports/grid-reports-p6/grid-reports-p6.component').then(grid => grid.GridReportsP6Component)
    },
    {
        path: 'p6-pivot-reports',
        component: PivotReportsComponent
    },
    {
        path: 'p6-chart-report-compareunits',
        component: ChartQtyComponent
    },
    {
        path: 'contact',
        component: ContactSaleComponent
    },
    {
        path: 'p6-eppm-technical-support',
        component: P6eppmtechnicalsupportComponent
    },
    {
        path: 'p6eppm-integration',
        component: P6eppmIntegrationComponent
    },
    {
        path: 'time-app',
        component: TimeLoginComponent
    },
    { 
        path: 'timesheet', 
        component: TimeHoursComponent 
    },
    {
        path: 'blog',
        component: ProjectManagementBlogComponent
    },

    {
        path: 'user',
        component: UserComponentsComponent
    },
    {
        path: 'login-profile',
        component: LoginProfileComponent
    },
    {
        path: 'project-viewer',
        loadComponent: () => import('./project-planning/project-upload/project-upload.component').then(m => m.ProjectUploadComponent),
        children: [
            {
                path: 'task-report',
                loadComponent: () => import('./project-planning/reports/task-report/task-report.component').then(m => m.TaskReportComponent)
            },
            {
                path: 'resource-assignment-report',
                loadComponent: () => import('./project-planning/reports/resource-assignment-report/resource-assignment-report.component').then(m => m.ResourceAssignmentReportComponent)
            },
            {
                path: 'project-xer-planning',
                loadComponent: () => import('./project-planning/reports/project-xer-planning/project-xer-planning.component').then(m => m.ProjectXerPlanningComponent)
            }
        ]
    },
    {
        path: 'task-report',
        redirectTo: 'project-viewer/task-report',
        pathMatch: 'full'
    },
    {
        path: 'resource-assignment-report',
        redirectTo: 'project-viewer/resource-assignment-report',
        pathMatch: 'full'
    },
    {
        path: 'project-xer-planning',
        redirectTo: 'project-viewer/project-xer-planning',
        pathMatch: 'full'
    },
    {
        path: '**',
        component: HomeComponent
    },
];
