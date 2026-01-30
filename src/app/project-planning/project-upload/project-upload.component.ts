import { Component, OnInit, OnDestroy, HostListener } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { ActivatedRoute, NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { ProjectSelectService, GanttTask } from '../project-service/project-select.service';
import { filter } from 'rxjs/operators';

import { SeoService, SEOData } from '../../layouts/project-management-blog/seo.service';
import { PlanningComponentComponent } from '../planning-component/planning-component.component';
import { ProjectDataService } from './project-service/project-data.service';
import { XerUploadStateService } from '../reports/xer-upload-state.service';
import { registerLicense } from '@syncfusion/ej2-base';
import { environment } from '../../../../environment';
registerLicense(environment.syncfusionLicenseKey);

@Component({
  selector: 'app-project-upload',
  imports: [PlanningComponentComponent, RouterOutlet],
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

  // Hide planning view when a report route is active
  showPlanning = true;

  constructor(
    private projectService: ProjectSelectService,
    private projectDataService: ProjectDataService,
    private xerUploadState: XerUploadStateService,
    private seoService: SeoService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.setupSEO();

    // Keep the planning view visible only on the base /project-viewer route
    this.updateShowPlanning();
    this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe(() => this.updateShowPlanning());
  }

  private updateShowPlanning(): void {
    this.showPlanning = !this.route.firstChild;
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
    this.xerUploadState.setFile(this.selectedFile);
    this.showFileMenu = false;
  }

  /** Upload selected XER file and load tasks */
  onUpload(): void {
    if (!this.selectedFile) return;

    this.xerUploadState.setFile(this.selectedFile);

    this.projectService.uploadXerFile(this.selectedFile).subscribe({
      next: (response: HttpResponse<any>) => {
        const body = response.body;
        if (!body) {
          this.ganttData = [];
          this.projectDataService.setTaskData([]);
          return;
        }

        // Backend may return either:
        // 1) BasicGanttModel[] directly
        // 2) { ganttData: BasicGanttModel[], sessionId: string }
        const gantt = Array.isArray(body) ? body : body?.ganttData;

        if (Array.isArray(gantt)) {
          this.ganttData = gantt;
          this.projectDataService.setTaskData(gantt);
        } else {
          this.ganttData = [];
          this.projectDataService.setTaskData([]);
        }

        const sessionId: string | undefined = body?.sessionId;
        if (sessionId) {
          this.currentSessionId = sessionId;
          localStorage.setItem('taskReportSessionId', sessionId);
        }

        // console.log('Upload successful, gantt items:', this.ganttData.length, body);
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
        // console.log('Gantt tasks loaded:', tasks);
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
    // If a report is currently shown (child route), return to the base viewer
    // so the planning component becomes visible again.
    if (this.route.firstChild) {
      this.router.navigate(['/project-viewer']);
    }
    inputEl.click();
  }

  navigateToTaskReport(): void {
    const sessionId = localStorage.getItem('taskReportSessionId');

    if (sessionId) {
      // Navigate under /project-viewer so this component stays visible
      this.router.navigate(['/project-viewer', 'task-report'], { queryParams: { sessionId } });
    } else {
      console.warn('No sessionId available. Please upload a project first.');
    }
  }

  /** Navigate back to the planning (Gantt) view */
  navigateToRPlanningComponent(): void {
    this.showFileMenu = false;
    this.showReportsMenu = false;

    // If the user navigated away and came back, restore the last loaded data
    // or fetch again (when server-side session endpoints are available).
    if (!this.ganttData?.length) {
      const cached = this.projectDataService.getTaskData();
      if (cached?.length) {
        this.ganttData = cached;
      } else {
        this.loadGanttTasks();
      }
    }

    this.router.navigate(['/project-viewer']);
  }

/** Navigate to Resource Assignment Report */
navigateToResourceTaskReport(): void {
  const sessionId = localStorage.getItem('taskReportSessionId');

  if (sessionId) {
    // Navigate under /project-viewer so this component stays visible
    this.router.navigate(['/project-viewer', 'resource-assignment-report'], { queryParams: { sessionId } });
  } else {
    console.warn('No sessionId available. Please upload a project first.');
  }
}


  /** Navigate to Project XER Planning Report */
  navigateToProjectXerPlanning(): void {
    const sessionId = localStorage.getItem('taskReportSessionId');

    if (sessionId) {
      this.router.navigate(['/project-viewer', 'project-xer-planning'], { queryParams: { sessionId } });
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
