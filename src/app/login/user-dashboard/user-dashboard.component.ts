import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LoginServiceService } from '../login-service.service';

@Component({
  selector: 'app-user-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './user-dashboard.component.html',
  styleUrls: ['./user-dashboard.component.css']
})
export class UserDashboardComponent implements OnInit {
  userEmail: string | null = null;

  constructor(private loginService: LoginServiceService) {}

  ngOnInit(): void {
    this.userEmail = this.loginService.getToken();
  }

  logout(): void {
    this.loginService.logout();
  }
}
