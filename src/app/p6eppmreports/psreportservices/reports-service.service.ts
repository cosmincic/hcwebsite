import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ProjectReportModel } from '../gridreports/project-report.model';
import { ProjectSpreadInfo } from '../gridreports/project-period-report.model';

@Injectable({
  providedIn: 'root'
})
export class ReportsServiceService {

  constructor(private readonly httpClient: HttpClient) { }


 
  public loadProjectCodeData(): Observable<any[]> {

    return this.httpClient.get<any[]>('https://reports-production-eppm.up.railway.app/api-v1/all-projects-codes');
    // return this.httpClient.get<any[]>('http://localhost:8080/api-v1/all-projects-codes');
  }

  public loadProjectData(): Observable<ProjectReportModel[]> {
    return this.httpClient.get<ProjectReportModel[]>('https://reports-production-eppm.up.railway.app/api-v1/all-projects');
    // return this.httpClient.get<ProjectReportModel[]>('http://localhost:8080/api-v1/all-projects');
  }

  public loadProject(): Observable<ProjectReportModel[]> {
    return this.httpClient.get<ProjectReportModel[]>('https://reports-production-eppm.up.railway.app/api-v1/all-projects');
    // return this.httpClient.get<ProjectReportModel[]>('http://localhost:8080/api-v1/all-projects');
  }

    public loadUnitsCharts(): Observable<any[]> {

    return this.httpClient.get<any[]>('http://p6eppm.go.ro:8912/demo/demo-chart-units');

  }

  public loadProjectSpreadData(): Observable<any> {
    return this.httpClient.get<any>('https://reports-production-eppm.up.railway.app/api-v1/project-spread');
    // return this.httpClient.get<any>('http://localhost:8080/api-v1/project-spread', { withCredentials: true });
  }

  public loadProjectUDFData(): Observable<any> {
    return this.httpClient.get<any>('https://reports-production-eppm.up.railway.app/api-v1/project-udf');
    // return this.httpClient.get<any>('http://localhost:8080/api-v1/project-udf', { withCredentials: true });
  }

  public loadPivotTaskDetail(): Observable<any[]> {
    return this.httpClient.get<any[]>('https://p6apiusertoken-production.up.railway.app/task/pivot-task-detail');
  }

  public loadProjectDataForPivot(): Observable<any[]> {
    return this.httpClient.get<any[]>('https://p6apiusertoken-production.up.railway.app/resource-assignment/ra-project');
  }

  public loadResourceAssignmentByProject(projectObjectId: string): Observable<any[]> {
    return this.httpClient.get<any[]>(
      `https://p6apiusertoken-production.up.railway.app/resource-assignment/ra-resources?projectObjectId=${encodeURIComponent(projectObjectId)}`
    );
  }

  public loadResourceAssignmentByProjectBaseline(projectObjectId: string): Observable<any[]> {
    return this.httpClient.get<any[]>(
      `https://p6apiusertoken-production.up.railway.app/resource-assignment/ra-summary?projectObjectId=${encodeURIComponent(projectObjectId)}`
    );
  }
}
