import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UserPivotServiceService {

  constructor(private readonly httpClient: HttpClient) { 

  }

  public loadTaskData() {
    return this.httpClient.get<any[]>('http://localhost:8080/task/task-detail', { withCredentials: true });
  }
}
