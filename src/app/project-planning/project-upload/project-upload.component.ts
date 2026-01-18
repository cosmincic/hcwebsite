
import { Component, OnInit, OnDestroy } from '@angular/core';
import { ProjectSelectService } from '../project-service/project-select.service';
import { PlanningComponentComponent } from "../planning-component/planning-component.component";
import { SeoService, SEOData } from '../../layouts/project-management-blog/seo.service';

@Component({
  selector: 'app-project-upload',
  imports: [PlanningComponentComponent],
  templateUrl: './project-upload.component.html',
  styleUrl: './project-upload.component.css'
})
export class ProjectUploadComponent implements OnInit, OnDestroy {
  selectedFile: File | null = null;
  ganttData: Object[] = [];

  constructor(private projectService: ProjectSelectService, private seoService: SeoService) {}

  ngOnInit(): void {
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

  ngOnDestroy(): void {
    this.seoService.clearSEOTags();
  }

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0] || null;
  }

  onUpload() {
    if (!this.selectedFile) {
      return;
    }
    this.projectService.uploadXerFile(this.selectedFile).subscribe({
      next: (response) => {
        this.ganttData = response;
      },
      error: () => {
        // handle error if needed
      }
    });
  }
}
