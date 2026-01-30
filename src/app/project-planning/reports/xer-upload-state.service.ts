import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class XerUploadStateService {
  private readonly fileSubject = new BehaviorSubject<File | null>(null);

  readonly file$: Observable<File | null> = this.fileSubject.asObservable();

  setFile(file: File | null): void {
    this.fileSubject.next(file);
  }

  getFile(): File | null {
    return this.fileSubject.value;
  }
}
