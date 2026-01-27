import { Component, OnInit, OnDestroy, HostListener } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import { ProjectSelectService, GanttTask } from '../project-service/project-select.service';

import { SeoService, SEOData } from '../../layouts/project-management-blog/seo.service';
import { PlanningComponentComponent } from '../planning-component/planning-component.component';
import { ProjectDataService } from './project-service/project-data.service';
import { registerLicense } from '@syncfusion/ej2-base';
import { environment } from '../../../../environment';
registerLicense(environment.syncfusionLicenseKey);

@Component({
  selector: 'app-project-upload',
  imports: [PlanningComponentComponent],
  templateUrl: './project-upload.component.html',
  styleUrls: ['./project-upload.component.css'] // Fixed typo: styleUrls instead of styleUrl
})
export class ProjectUploadComponent implements OnInit, OnDestroy {
 

  // Selected file from file input
  selectedFile: File | null = null;

  // Loaded Gantt tasks
  ganttData: GanttTask[] = [];

  // Menu toggles
  showFileMenu = false;
  showReportsMenu = false;

  // Current session ID for task report
  currentSessionId: string | null = null;

  constructor(
    private projectService: ProjectSelectService,
    private projectDataService: ProjectDataService,
    private seoService: SeoService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.setupSEO();
  }

  ngOnDestroy(): void {
    this.seoService.clearSEOTags();
  }

  /** Configure SEO metadata for this page */
  private setupSEO(): void {
    const seoData: SEOData = {
      title: 'Upload XER File | Project Planning | Oracle Primavera Integration',
      description: 'Easily upload your Oracle Primavera XER files and visualize project data with our advanced Gantt chart tools. Secure, fast, and integrated project planning.',
      keywords: [
        'XER upload',
        'Primavera file upload',
        'project planning',
        'Gantt chart',
        'Oracle Primavera',
        'project data import',
        'project management tools'
      ],
      url: window.location.href,
      author: 'Project Management Insights',
      type: 'website'
    };

    this.seoService.setSEOData(seoData);
    this.seoService.setCanonicalUrl(seoData.url);
  }

  /** Handle file selection from input */
  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.selectedFile = input.files?.[0] || null;
    this.showFileMenu = false;
  }

  /** Upload selected XER file and load tasks */
  onUpload(): void {
    if (!this.selectedFile) return;

    this.projectService.uploadXerFile(this.selectedFile).subscribe({
      next: (response: HttpResponse<{ ganttData: GanttTask[]; sessionId: string }>) => {
        if (!response.body) return;

        // Save Gantt tasks
        this.ganttData = response.body.ganttData;
        this.projectDataService.setTaskData(response.body.ganttData);

        // Save current session
        this.currentSessionId = response.body.sessionId;
        localStorage.setItem('taskReportSessionId', response.body.sessionId);

        console.log('Upload successful, tasks loaded:', response.body);
      },
      error: (err) => console.error('Upload error:', err)
    });
  }

  /** Load Gantt tasks for the current session */
  loadGanttTasks(): void {
    this.projectService.getGanttData().subscribe({
      next: (tasks: GanttTask[]) => {
        this.ganttData = tasks;
        this.projectDataService.setTaskData(tasks);
        console.log('Gantt tasks loaded:', tasks);
      },
      error: (err) => console.error('Error fetching tasks:', err)
    });
  }

  /** Toggle file menu dropdown */
  toggleFileMenu(): void {
    this.showFileMenu = !this.showFileMenu;
    if (this.showFileMenu) this.showReportsMenu = false;
  }

  /** Toggle reports menu dropdown */
  toggleReportsMenu(): void {
    this.showReportsMenu = !this.showReportsMenu;
    if (this.showReportsMenu) this.showFileMenu = false;
  }

  /** Trigger file input click programmatically */
  onOpenClick(inputEl: HTMLInputElement): void {
    inputEl.click();
  }

  navigateToTaskReport(): void {
  const sessionId = localStorage.getItem('taskReportSessionId');

  if (sessionId) {
    this.router.navigate(['/task-report'], {
      queryParams: { sessionId }
    });
  } else {
    console.warn('No sessionId available. Please upload a project first.');
  }
}

/** Navigate to Resource Assignment Report */
navigateToResourceTaskReport(): void {
  const sessionId = localStorage.getItem('taskReportSessionId');

  if (sessionId) {
    this.router.navigate(['/resource-assignment-report'], {
      queryParams: { sessionId }
    });
  } else {
    console.warn('No sessionId available. Please upload a project first.');
  }
}

  

  /** Close menus when clicking outside */
  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    const insideMenu = !!target.closest('.menu-group');
    if (!insideMenu) {
      this.showFileMenu = false;
      this.showReportsMenu = false;
    }
  }
}
