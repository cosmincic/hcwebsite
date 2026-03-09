import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';
import { SeoService } from '../layouts/project-management-blog/seo.service';

@Component({
  selector: 'app-p6eppm-integration',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './p6eppm-integration.component.html',
  styleUrl: './p6eppm-integration.component.css'
})
export class P6eppmIntegrationComponent implements OnInit, OnDestroy {
  private readonly canonicalUrl = 'https://www.project-management-services.com/p6eppm-integration';
  private readonly jsonLdId = 'p6eppm-integration-jsonld';

  constructor(
    private meta: Meta,
    private title: Title,
    private seoService: SeoService
  ) {}

  ngOnInit(): void {
    this.title.setTitle('P6 EPPM Integration Services | API & System Integration Solutions');

    this.meta.updateTag({ name: 'description', content: 'Seamless Oracle Primavera P6 EPPM integration with ERP, CRM, financial systems & custom applications. REST API, SOAP Web Services & real-time data synchronization.' });
    this.meta.updateTag({ name: 'keywords', content: 'P6 EPPM integration, Primavera P6 API, Oracle P6 integration, P6 ERP integration, P6 SAP integration, P6 Web Services, P6 REST API, project management integration' });
    this.meta.updateTag({ name: 'robots', content: 'index, follow' });
    this.meta.updateTag({ name: 'author', content: 'Project-Management-Services.com' });
    this.meta.updateTag({ property: 'og:title', content: 'P6 EPPM Integration Services | API & System Integration Solutions' });
    this.meta.updateTag({ property: 'og:description', content: 'Seamless Oracle Primavera P6 EPPM integration with ERP, CRM, financial systems & custom applications' });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ property: 'og:url', content: this.canonicalUrl });
    this.meta.updateTag({ property: 'og:image', content: 'https://www.project-management-services.com/assets/og-p6-integration.jpg' });
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:title', content: 'P6 EPPM Integration Services | API & System Integration Solutions' });
    this.meta.updateTag({ name: 'twitter:description', content: 'Seamless Oracle Primavera P6 EPPM integration with ERP, CRM, financial systems & custom applications' });
    this.meta.updateTag({ name: 'twitter:image', content: 'https://www.project-management-services.com/assets/og-p6-integration.jpg' });

    this.seoService.setCanonicalUrl(this.canonicalUrl);

    const schema = {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "P6 EPPM Integration Services",
      "description": "Oracle Primavera P6 EPPM integration with enterprise systems using REST API and Web Services",
      "provider": {
        "@type": "Organization",
        "name": "Project Management Services",
        "url": "https://www.project-management-services.com/"
      },
      "areaServed": "Worldwide",
      "serviceType": "Software Integration",
      "url": this.canonicalUrl,
      "image": "https://www.project-management-services.com/assets/og-p6-integration.jpg"
    };

    const existingScript = document.getElementById(this.jsonLdId);
    if (existingScript) {
      existingScript.remove();
    }

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = this.jsonLdId;
    script.text = JSON.stringify(schema);
    document.head.appendChild(script);
  }

  ngOnDestroy(): void {
    const existingScript = document.getElementById(this.jsonLdId);
    if (existingScript) {
      existingScript.remove();
    }
  }
}
