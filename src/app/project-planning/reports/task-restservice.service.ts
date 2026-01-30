import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TaskRestserviceService {

  // private baseUrl = 'http://localhost:8080/project-upload';

  private baseUrl = 'https://contactemail-production.up.railway.app/project-upload';

  constructor(private readonly httpClient: HttpClient) {}

  loadGantt(file: File) {
    const formData = new FormData();
    formData.append('file', file);

    return this.httpClient.post<any[]>(
      `${this.baseUrl}/gantt`,
      formData
    );
  }

  loadTaskReport(file: File) {
    const formData = new FormData();
    formData.append('file', file);

    return this.httpClient.post<any[]>(
      `${this.baseUrl}/tasks`,
      formData
    );
  }

  loadResourceAssignmentReport(file: File) {
    const formData = new FormData();
    formData.append('file', file);

    return this.httpClient.post<any[]>(
      `${this.baseUrl}/resource-assignment`,
      formData
    );
  }

  loadProjectReport(file: File) {
    const formData = new FormData();
    formData.append('file', file);

    return this.httpClient.post<any[]>(
      `${this.baseUrl}/project-properties`,
      formData
    );
  }
}
