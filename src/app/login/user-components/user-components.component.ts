import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { LoginServiceService } from '../login-service.service';
import { UserDashboardComponent } from '../user-dashboard/user-dashboard.component';

@Component({
  selector: 'app-user-components',
  standalone: true,
  imports: [CommonModule, RouterModule, UserDashboardComponent],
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

  @Input() isUserDashboardVisible: boolean = false;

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

  openGridReports(): void {
    this.isUserDashboardVisible = true;
  }

  closeUserDashboard(): void {
    this.isUserDashboardVisible = false;
  }
}
