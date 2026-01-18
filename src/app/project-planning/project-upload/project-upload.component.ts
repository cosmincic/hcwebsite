import { Component } from '@angular/core';
import { ProjectSelectService } from '../project-service/project-select.service';
import { PlanningComponentComponent } from "../planning-component/planning-component.component";

@Component({
  selector: 'app-project-upload',
  imports: [PlanningComponentComponent],
  templateUrl: './project-upload.component.html',
  styleUrl: './project-upload.component.css'
})
export class ProjectUploadComponent {
  selectedFile: File | null = null;
  ganttData: Object[] = [];

  constructor(private projectService: ProjectSelectService) {}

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
