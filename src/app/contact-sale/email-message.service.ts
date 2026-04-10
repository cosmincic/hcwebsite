import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders, HttpErrorResponse } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';

export interface EmailResponse {
  success: boolean;
  message: string;
  status?: string;
}

@Injectable({
  providedIn: 'root'
})
export class EmailMessageService {
  private readonly httpClient = inject(HttpClient);

  sendEmail(formData: any, subject: string = 'New Contact Form Submission'): Observable<EmailResponse> {
    const mailModel = {
      subject: subject,
      mailMessage: formData
    };

    console.log('Sending data structure:', mailModel);

    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });

    return this.httpClient.post<EmailResponse>(
      `http://p6eppm.go.ro:9790/send-mail/send/hcsoftware91@gmail.com`,
      // `https://reports-production-eppm.up.railway.app/send-mail/send/hcsoftware91@gmail.com`,
      mailModel,
      { 
        headers,
        responseType: 'text' as 'json'
      }
    ).pipe(
      catchError((error: HttpErrorResponse) => {
        console.error('HTTP Error:', error);
        if (error.status === 200 && error.error && typeof error.error === 'string') {
          return of({ success: true, message: error.error });
        }
        return of({ success: false, message: error.message });
      })
    );
  }
}