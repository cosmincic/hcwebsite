import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class LoginServiceService {
  private readonly API_URL = 'http://localhost:8080';
  private isAuthenticatedSubject = new BehaviorSubject<boolean>(this.hasToken());
  public isAuthenticated$ = this.isAuthenticatedSubject.asObservable();
  private currentUserEmail: string = '';

  constructor(private readonly httpClient: HttpClient) { }

  /**
   * Step 1: Login with email and password using HTTP Basic Authentication
   * Sends verification code to email
   */
  login(email: string, password: string): Observable<string> {
    const credentials = btoa(`${email}:${password}`);
    this.currentUserEmail = email;
    console.log('🔐 Login Service: Attempting login for', email);
    
    return this.httpClient.post(
      `${this.API_URL}/profile/login`,
      {},
      {
        headers: {
          Authorization: `Basic ${credentials}`
        },
        responseType: 'text',
        withCredentials: true  // Important: Send/receive cookies for HttpSession
      }
    ).pipe(
      tap(response => {
        console.log('✅ Login Service: Verification code sent to email');
        sessionStorage.setItem('pending_verification', email);
      })
    );
  }

  /**
   * Step 2: Verify the 8-digit code sent to email
   * Completes authentication and establishes session
   */
  verifyCode(code: string, password: string): Observable<string> {
    const email = this.currentUserEmail || sessionStorage.getItem('pending_verification');
    const credentials = btoa(`${email}:${password}`);
    
    console.log('🔑 Login Service: Verifying code for', email);
    
    return this.httpClient.post(
      `${this.API_URL}/profile/verify-code`,
      null,
      {
        params: { code: code },
        headers: {
          Authorization: `Basic ${credentials}`
        },
        responseType: 'text',
        withCredentials: true  // Important: Maintain same session
      }
    ).pipe(
      tap(response => {
        console.log('✅ Login Service: Code verified, session established');
        sessionStorage.removeItem('pending_verification');
        sessionStorage.setItem('authenticated', 'true');
        this.isAuthenticatedSubject.next(true);
      })
    );
  }
    

  /**
   * Get authenticated user profile
   * Requires active session
   */
  getProfile(): Observable<any> {
    console.log('👤 Login Service: getProfile() called');
    return this.httpClient.get(`${this.API_URL}/profile/me`, {
      withCredentials: true  // Send session cookie
    });
  }

  /**
   * Check if server session is still valid (on page refresh)
   */
  private checkSessionOnInit(): boolean {
    const authenticated = sessionStorage.getItem('authenticated') === 'true';
    if (authenticated) {
      this.verifyActiveSession().subscribe({
        next: () => {
          this.isAuthenticatedSubject.next(true);
        },
        error: () => {
          sessionStorage.removeItem('authenticated');
          sessionStorage.removeItem('userEmail');
          this.isAuthenticatedSubject.next(false);
        }
      });
      return true;
    }
    return false;
  }

  /**
   * Verify session still valid on server
   */
  private verifyActiveSession(): Observable<any> {
    return this.httpClient.get(
      `${this.API_URL}/profile/me`,
      { withCredentials: true }
    );
  }

  /**
   * Logout - clear session
   */
  logout(): void {
    sessionStorage.removeItem('authenticated');
    sessionStorage.removeItem('pending_verification');
    sessionStorage.removeItem('userEmail');
    this.currentUserEmail = '';
    this.isAuthenticatedSubject.next(false);
  }

  /**
   * Check if user has valid session
   */
  hasToken(): boolean {
    return sessionStorage.getItem('authenticated') === 'true';
  }

  /**
   * Get current user email
   */
  getToken(): string | null {
    return sessionStorage.getItem('userEmail') || this.currentUserEmail;
  }

  /**
   * Check if verification is pending
   */
  isVerificationPending(): boolean {
    return !!sessionStorage.getItem('pending_verification');
  }
}

