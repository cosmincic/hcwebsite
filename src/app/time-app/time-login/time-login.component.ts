
import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { SeoService, SEOData } from '../../layouts/project-management-blog/seo.service';

@Component({
  selector: 'app-time-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './time-login.component.html',
  styleUrls: ['./time-login.component.css']
})
export class TimeLoginComponent implements OnInit, OnDestroy {
  username: string = '';
  password: string = '';
  errorMessage: string = '';

  constructor(private router: Router, private seoService: SeoService) {}

  ngOnInit(): void {
    const seoData: SEOData = {
      title: 'Login | Project Timesheet Portal',
      description: 'Login to your project timesheet portal to track hours, manage tasks, and access project management tools. Secure and easy access for all users.',
      keywords: [
        'login',
        'project timesheet',
        'time tracking',
        'project management login',
        'user portal',
        'secure login'
      ],
      url: window.location.href,
      author: 'Project Management Insights',
      type: 'website'
    };
    this.seoService.setSEOData(seoData);
    this.seoService.setCanonicalUrl(seoData.url);
  }

  ngOnDestroy(): void {
    this.seoService.clearSEOTags();
  }

  onSubmit() {
    if (this.username && this.password) {
      localStorage.setItem('currentUser', this.username);
      this.router.navigate(['/timesheet']);
    } else {
      this.errorMessage = 'Please enter both username and password';
    }
  }
}
