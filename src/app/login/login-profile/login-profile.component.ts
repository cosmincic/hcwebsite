import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { LoginServiceService } from '../login-service.service';

@Component({
  selector: 'app-login-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login-profile.component.html',
  styleUrls: ['./login-profile.component.css']
})
export class LoginProfileComponent implements OnInit {
  step: 'login' | 'verify' = 'login'; // 'login' or 'verify'
  email: string = '';
  password: string = '';
  verificationCode: string = '';
  loading: boolean = false;
  error: string = '';
  successMessage: string = '';

  constructor(
    private loginService: LoginServiceService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // If already authenticated, redirect to dashboard
    if (this.loginService.hasToken()) {
      this.router.navigate(['/user']);
    }
  }

  // Step 1: Login with email and password
  login(): void {
    if (!this.email || !this.password) {
      this.error = 'Please enter email and password';
      return;
    }

    this.loading = true;
    this.error = '';
    this.successMessage = '';

    this.loginService.login(this.email, this.password).subscribe({
      next: (response) => {
        this.loading = false;
        this.successMessage = 'Verification code sent to your email!';
        this.step = 'verify';
        // Don't clear password - we need it for the verify step
      },
      error: (error) => {
        this.loading = false;
        this.error = error.error?.message || 'Login failed. Please check your credentials.';
        console.error('Login error:', error);
      }
    });
  }

  // Step 2: Verify with code
  verify(): void {
    if (!this.verificationCode) {
      this.error = 'Please enter the verification code';
      return;
    }

    this.loading = true;
    this.error = '';

    this.loginService.verifyCode(this.verificationCode, this.password).subscribe({
      next: (response) => {
        this.loading = false;
        this.successMessage = 'Authentication successful! Redirecting...';
        setTimeout(() => {
          this.router.navigate(['/user']);
        }, 1000);
      },
      error: (error) => {
        this.loading = false;
        this.error = error.error?.message || 'Invalid verification code';
        console.error('Verification error:', error);
      }
    });
  }

  // Go back to login step
  goBackToLogin(): void {
    this.step = 'login';
    this.verificationCode = '';
    this.error = '';
    this.successMessage = '';
  }
}

