import { Component } from '@angular/core';
import { ActivatedRoute, Router, RouterOutlet } from '@angular/router';


@Component({
  selector: 'app-p6eppm',
  imports: [RouterOutlet],
  templateUrl: './p6eppm.component.html',
  styleUrl: './p6eppm.component.css'
})
export class P6eppmComponent {


  constructor (private readonly router: Router, private readonly activatedRoute: ActivatedRoute){}

  navigateToGridReports() {
    this.router.navigate(['/p6-grid-reports']);
  }
  navigateToPivotReports() {
    this.router.navigate(['/p6-pivot-reports']);
  }

  navigateToChartReports() {
    this.router.navigate(['/p6-chart-report-compareunits']);
  }
  
}
