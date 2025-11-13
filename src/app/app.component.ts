import { Component } from '@angular/core';
import { GanttModule } from '@syncfusion/ej2-angular-gantt';

import { RouterOutlet } from '@angular/router';
import { FooterComponent } from "./layouts/footer/footer.component";
import { HeaderComponent } from "./layouts/header/header.component";

@Component({
  selector: 'app-root',
  imports: [GanttModule, RouterOutlet, FooterComponent, HeaderComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'hcwebsite';
}
