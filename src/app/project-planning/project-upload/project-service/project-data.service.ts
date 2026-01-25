import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { GanttTask } from '../../project-service/project-select.service';


@Injectable({
  providedIn: 'root'
})
export class ProjectDataService {
  private taskDataSubject = new BehaviorSubject<GanttTask[]>([]);
  
  /** Observable for other components to subscribe */
  taskData$: Observable<GanttTask[]> = this.taskDataSubject.asObservable();

  /** Set task data after upload or fetch */
  setTaskData(tasks: GanttTask[]): void {
    this.taskDataSubject.next(tasks);
  }

  /** Optional getter for immediate access */
  getTaskData(): GanttTask[] {
    return this.taskDataSubject.value;
  }
}
