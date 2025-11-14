import { Component } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  selector: 'app-seo-meta-component',
  imports: [],
  templateUrl: './seo-meta-component.component.html',
  styleUrl: './seo-meta-component.component.css'
})
export class SeoMetaComponentComponent {
    constructor(private meta: Meta, private title: Title) {
    this.title.setTitle('P6 EPPM Reports – Custom Reports That Can Be Customized');

    this.meta.addTags([
      {
        name: 'description',
        content: 'P6 EPPM customized reports that can be tailored for project performance, work quantities, float analysis, and dashboard metrics.'
      },
      { name: 'keywords', content: 'p6 eppm reports, custom reports, customizable reports, primavera analytics, project reports' },
      { property: 'og:title', content: 'P6 EPPM Custom Reports' },
      { property: 'og:description', content: 'Fully customizable Primavera P6 EPPM project reports and performance dashboards.' },
      { property: 'og:type', content: 'website' }
    ]);
  }
}
