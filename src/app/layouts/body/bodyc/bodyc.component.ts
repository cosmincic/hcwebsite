import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-bodyc',
  imports: [],
  templateUrl: './bodyc.component.html',
  styleUrl: './bodyc.component.css'
})
export class BodycComponent {
    
    navigateToProjectUpload() {
      this.router.navigate(['/project-upload']);
    }

    constructor (private readonly router: Router){}

    public navigateToP6EPPMReportsComponent()
    {
    
      this.router.navigate(['/p6-reports'])
    }

    navigateToContact() {
      this.router.navigate(['/contact'])
    }

    navigateToTechnicalSupport() {
      console.log("navigate");
      this.router.navigate(['/p6-eppm-technical-support']);
    }

    navigateToIntegration() {
      this.router.navigate(['/p6eppm-integration']);
    }

    navigateToTimeSheet() {
      this.router.navigate(['/time-app']);
    }
    
}
