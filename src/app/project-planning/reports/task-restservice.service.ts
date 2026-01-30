import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TaskRestserviceService {

  constructor(private readonly httpClient: HttpClient) { }

  taskReportURL = "http://localhost:8091/project-upload/tasks"
    loadTaskReport(sessionId: string) {
      return this.httpClient.get<any[]>(`${this.taskReportURL}?sessionId=${sessionId}`, { withCredentials: true });
  }

  resourceAssignmentReportURL = "http://localhost:8091/project-upload/resource-assignment"
    loadResourceAssignmentReport(sessionId: string) {
      return this.httpClient.get<any[]>(`${this.resourceAssignmentReportURL}?sessionId=${sessionId}`, { withCredentials: true });
  }

  projectReportURL = "http://localhost:8091/project-upload/project-properties"
    loadProjectReport(sessionId: string) {
      return this.httpClient.get<any[]>(`${this.projectReportURL}?sessionId=${sessionId}`, { withCredentials: true });
  }

}
