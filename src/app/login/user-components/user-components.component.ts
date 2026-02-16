import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { LoginServiceService } from '../login-service.service';

@Component({
  selector: 'app-user-components',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './user-components.component.html',
  styleUrl: './user-components.component.css'
})
export class UserComponentsComponent implements OnInit {
  userEmail: string | null = null;
  isAuthenticated = false;

  constructor(
    private loginService: LoginServiceService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Check if user is authenticated
    this.loginService.isAuthenticated$.subscribe(auth => {
      this.isAuthenticated = auth;
      if (auth) {
        this.userEmail = this.loginService.getToken();
      }
    });
  }

  logout(): void {
    this.loginService.logout();
    this.router.navigate(['/']);
  }
}
