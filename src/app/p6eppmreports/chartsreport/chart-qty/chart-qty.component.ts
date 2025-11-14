import { Component, DestroyRef, signal } from '@angular/core';
import { ChartModule, ChartAllModule, ColumnSeriesService, ZoomService, BarSeriesService, AccumulationChartModule, PieSeriesService} from '@syncfusion/ej2-angular-charts'
import { CategoryService, LegendService, TooltipService } from '@syncfusion/ej2-angular-charts';
import { DataLabelService, LineSeriesService} from '@syncfusion/ej2-angular-charts';
import { ReportsServiceService } from '../../psreportservices/reports-service.service';
import { SeoMetaComponentComponent } from '../../seo-meta-component/seo-meta-component.component';


@Component({
  selector: 'app-chart-qty',
  imports: [ChartModule,
           ChartAllModule,
          AccumulationChartModule,
         SeoMetaComponentComponent],
  templateUrl: './chart-qty.component.html',
  providers: [DataLabelService,
            ColumnSeriesService,  // ✅ correct for column chart
            CategoryService,
            LegendService,
            TooltipService,
            ZoomService,
            BarSeriesService,
            
          PieSeriesService],
  styleUrl: './chart-qty.component.css'
})
export class ChartQtyComponent {

  isFetching = signal(false);
  public objectData: any[] = [];
  
  constructor (private readonly reportService: ReportsServiceService, private readonly destroyRef: DestroyRef)  {}

  public primaryXAxis: Object = {
    valueType: 'Category',
    title: 'Project',
    labelRotation: 45,  // Rotate labels by 45 degrees
    labelIntersectAction: 'Rotate45', // Prevents overlapping
    labelStyle: {
      color: '#333',
      fontFamily: 'Arial',
      fontWeight: '600',
      size: '12px'
    }
  };

  public zoomSettings: Object = {
    enableMouseWheelZooming: true,
    enablePinchZooming: true,
    enableSelectionZooming: true,
    mode: 'X', // Zoom only horizontally
    enableScrollbar: true, // Explicitly enable scrollbar
    scrollbarHeight: 15, // Customize scrollbar height (optional)
  };

  public primaryYAxis: Object = {
    title: 'Quantity'
  };

  public tooltipSettings: Object = {
    enable: true,
    format: '${series.name} : ${point.y}'
  };

  public legendSettings: Object = {
    visible: true
  };



  ngOnInit(): void {
    this.isFetching.set(true);

    const subscription = this.reportService.loadUnitsCharts().subscribe({
      next: data => {
        this.objectData = data;
        console.log(this.objectData)
      },
      error: err => {
        console.error('Error fetching data:', err);
        this.isFetching.set(false);
      },
      complete: () => {
        this.isFetching.set(false);
      }
    });

    this.destroyRef.onDestroy(() => subscription.unsubscribe());
  }
}
