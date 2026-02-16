import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ProjectReportModel } from './project-report.model';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ProjectServiceReportsService {

constructor(private readonly httpClient: HttpClient) { }


 
  public loadProjectCodeData(): Observable<any[]> {

    // return this.httpClient.get<any[]>('https://reports-production-eppm.up.railway.app/api-v1/all-projects-codes');
    return this.httpClient.get<any[]>('http://localhost:8080/api-v1/all-projects-codes', {
      withCredentials: true
    });
  }

  public loadProjectData(): Observable<ProjectReportModel[]> {
    // return this.httpClient.get<ProjectReportModel[]>('https://reports-production-eppm.up.railway.app/api-v1/all-projects');
    return this.httpClient.get<ProjectReportModel[]>('http://localhost:8080/api-v1/all-projects', {
      withCredentials: true
    });
  }

  public loadProject(): Observable<ProjectReportModel[]> {
    //return this.httpClient.get<ProjectReportModel[]>('https://reports-production-eppm.up.railway.app/api-v1/all-projects');
    return this.httpClient.get<ProjectReportModel[]>('http://localhost:8080/api-v1/all-projects', {
      withCredentials: true
    });
  }

    public loadUnitsCharts(): Observable<any[]> {

    return this.httpClient.get<any[]>('http://p6eppm.go.ro:8912/demo/demo-chart-units');

  }

  public loadProjectSpreadData(): Observable<any> {
    //return this.httpClient.get<any>('https://reports-production-eppm.up.railway.app/api-v1/project-spread');
    return this.httpClient.get<any>('http://localhost:8080/api-v1/project-spread', {
      withCredentials: true
    });
  }
}
