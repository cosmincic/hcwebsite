import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-time-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './time-login.component.html',
  styleUrls: ['./time-login.component.css']
})
export class TimeLoginComponent {
  username: string = '';
  password: string = '';
  errorMessage: string = '';

  constructor(private router: Router) {}

  onSubmit() {
    if (this.username && this.password) {
      localStorage.setItem('currentUser', this.username);
      this.router.navigate(['/timesheet']);
    } else {
      this.errorMessage = 'Please enter both username and password';
    }
  }
}
