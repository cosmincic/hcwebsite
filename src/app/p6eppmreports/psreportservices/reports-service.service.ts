import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ReportsServiceService {

  constructor(private readonly httpClient: HttpClient) { }
  
  public loadProjectData(): Observable<any[]> {

    return this.httpClient.get<any[]>('http://p6eppm.go.ro:8912/demo/demo-activities');

  }

  public loadResourceAssinmentData(): Observable<any[]> {

    return this.httpClient.get<any[]>('http://p6eppm.go.ro:8912/demo/demo-resource-assignments');

  }

    public loadUnitsCharts(): Observable<any[]> {

    return this.httpClient.get<any[]>('http://p6eppm.go.ro:8912/demo/demo-chart-units');

  }
}
