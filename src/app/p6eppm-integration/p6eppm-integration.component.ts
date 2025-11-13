import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  selector: 'app-p6eppm-integration',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './p6eppm-integration.component.html',
  styleUrl: './p6eppm-integration.component.css'
})
export class P6eppmIntegrationComponent {
constructor(private meta: Meta, private title: Title) {}

    ngOnInit(): void {
      // SEO Title
      this.title.setTitle('P6 EPPM Integration Services | API & System Integration Solutions');

      // Meta tags
      this.meta.addTags([
        { name: 'description', content: 'Seamless Oracle Primavera P6 EPPM integration with ERP, CRM, financial systems & custom applications. REST API, SOAP Web Services & real-time data synchronization.' },
        { name: 'keywords', content: 'P6 EPPM integration, Primavera P6 API, Oracle P6 integration, P6 ERP integration, P6 SAP integration, P6 Web Services, P6 REST API, project management integration' },
        { name: 'robots', content: 'index, follow' },
        { name: 'author', content: 'Project-Management-Services.com' },
        { property: 'og:title', content: 'P6 EPPM Integration Services | API & System Integration Solutions' },
        { property: 'og:description', content: 'Seamless Oracle Primavera P6 EPPM integration with ERP, CRM, financial systems & custom applications' },
        { property: 'og:type', content: 'website' },
        { property: 'og:url', content: 'https://www.project-management-services.com/p6-eppm-integration/' },
        { property: 'og:image', content: 'https://www.project-management-services.com/assets/og-p6-integration.jpg' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: 'P6 EPPM Integration Services | API & System Integration Solutions' },
        { name: 'twitter:description', content: 'Seamless Oracle Primavera P6 EPPM integration with ERP, CRM, financial systems & custom applications' },
        { name: 'twitter:image', content: 'https://www.project-management-services.com/assets/og-p6-integration.jpg' }
      ]);

      // Structured Data (JSON-LD)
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
        "url": "https://www.project-management-services.com/p6-eppm-integration",
        "image": "https://www.project-management-services.com/assets/og-p6-integration.jpg"
      };

      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.text = JSON.stringify(schema);
      document.head.appendChild(script);
    }
}
