import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProjectSelectService {
  private uploadUrl = 'http://localhost:8091/project-upload/upload';

  // private ganttDataUrl = 'http://localhost:8091/project-upload/upload'; // Adjust if needed

  constructor(private http: HttpClient) { }

  uploadXerFile(file: File): Observable<any> {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post(this.uploadUrl, formData);
  }

  getGanttData(): Observable<any> {
    return this.http.get(this.uploadUrl);
  }
}
