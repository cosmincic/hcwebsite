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
  uploadStatus: string = '';

  constructor(private projectService: ProjectSelectService) {}

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0] || null;
  }

  onUpload() {
    if (!this.selectedFile) {
      this.uploadStatus = 'Please select a file.';
      return;
    }
    this.projectService.uploadXerFile(this.selectedFile).subscribe({
      next: () => this.uploadStatus = 'Upload successful!',
      error: () => this.uploadStatus = 'Upload failed.'
    });
  }
}
