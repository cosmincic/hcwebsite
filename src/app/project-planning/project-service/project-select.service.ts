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

  private baseUrl = 'https://contactemail-production.up.railway.app/project-upload';

    

  constructor(private http: HttpClient) { }

  /**
   * Upload XER file
   */
  uploadXerFile(file: File): Observable<HttpResponse<GanttTask[] | { ganttData: GanttTask[] }>> {
    const formData = new FormData();
    formData.append('file', file);

    return this.http.post<GanttTask[] | { ganttData: GanttTask[] }>(`${this.baseUrl}/gantt`, formData, {
      observe: 'response',
    });
  }

  /**
    * Get tasks (legacy endpoint)
   */
  getGanttData(): Observable<GanttTask[]> {
    const url = `${this.baseUrl}/tasks`;
    return this.http.get<GanttTask[]>(url);
  }
}
