import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';

// Flexible type for Gantt tasks (dynamic fields from XER)
export interface GanttTask {
  id: string;
  name: string;
  startDate: string; // ISO string
  duration: number;  // in days
  progress?: number;
  parentId?: string | null;

  [key: string]: any; // Allow extra dynamic fields
}

@Injectable({
  providedIn: 'root'
})
export class ProjectSelectService {

  private baseUrl = 'http://localhost:8091/project-upload'; // Matches Spring Boot controller

  constructor(private http: HttpClient) { }

  /**
   * Upload XER file
   */
  uploadXerFile(file: File): Observable<HttpResponse<{ganttData: GanttTask[], sessionId: string}>> {
    const formData = new FormData();
    formData.append('file', file);

    return this.http.post<{ganttData: GanttTask[], sessionId: string}>(`${this.baseUrl}/upload`, formData, {
      observe: 'response',
      withCredentials: true // preserves Spring session
    });
  }

  /**
   * Get tasks for current session (from server session)
   */
  getGanttData(sessionId?: string): Observable<GanttTask[]> {
    let url = `${this.baseUrl}/tasks`;
    if (sessionId) {
      url += `?sessionId=${sessionId}`;
    }

    return this.http.get<GanttTask[]>(url, { withCredentials: true });
  }
}
