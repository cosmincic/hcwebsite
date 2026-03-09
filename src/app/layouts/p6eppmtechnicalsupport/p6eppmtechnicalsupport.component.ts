import { Component, OnDestroy, OnInit } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { SeoService } from '../project-management-blog/seo.service';

@Component({
  selector: 'app-p6eppmtechnicalsupport',
  imports: [],
  templateUrl: './p6eppmtechnicalsupport.component.html',
  styleUrl: './p6eppmtechnicalsupport.component.css'
})
export class P6eppmtechnicalsupportComponent implements OnInit, OnDestroy {

  private readonly canonicalUrl = 'https://www.project-management-services.com/p6-eppm-technical-support';
  private readonly jsonLdId = 'p6eppm-technical-support-jsonld';

  constructor(
    private meta: Meta,
    private title: Title,
    private seoService: SeoService
  ) {}

  // ngOnInit(): void {
  //     this.title.setTitle('Primavera P6 EPPM Support & Consulting | Project-Management-Services');


  //   this.meta.addTags([
  //     { name: 'description', content: 'Expert Primavera P6 EPPM support, installation, training & integration. Boost performance with trusted Oracle project management specialists.' },
  //     { name: 'keywords', content: 'Primavera P6 EPPM support, Oracle Primavera, project management consulting, P6 installation, Primavera configuration, P6 training, EPPM services' },
  //     { name: 'robots', content: 'index, follow' },
  //     { name: 'author', content: 'Project-Management-Services.com' },
  //     { property: 'og:title', content: 'Primavera P6 EPPM Support & Consulting | Project-Management-Services' },
  //     { property: 'og:description', content: 'Comprehensive Oracle Primavera P6 EPPM services: installation, configuration, database setup, and integration by certified experts.' },
  //     { property: 'og:type', content: 'website' },
  //     { property: 'og:url', content: 'https://project-management-services.com/primavera-p6-eppm-support' },
  //     { property: 'og:image', content: 'https://project-management-services.com/assets/og-primavera-support.jpg' },
  //     { name: 'twitter:card', content: 'summary_large_image' },
  //     { name: 'twitter:title', content: 'Primavera P6 EPPM Support & Consulting | Project-Management-Services' },
  //     { name: 'twitter:description', content: 'Expert Primavera P6 EPPM support and training for enterprise project portfolio management solutions.' },
  //     { name: 'twitter:image', content: 'https://project-management-services.com/assets/og-primavera-support.jpg' }
  //   ]);
  // }

  ngOnInit(): void {
    this.title.setTitle('Primavera P6 EPPM Support & Consulting | Project-Management-Services');

    this.meta.addTags([
      { name: 'description', content: 'Expert Primavera P6 EPPM support, installation, training & integration. Boost performance with trusted Oracle project management specialists.' },
      { name: 'robots', content: 'index, follow' }
    ]);

    this.seoService.setCanonicalUrl(this.canonicalUrl);

    // ✅ Structured data for Google Rich Results
    const schema = {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      "name": "Primavera P6 EPPM Support & Consulting",
      "url": this.canonicalUrl,
      "logo": "https://www.project-management-services.com/assets/logo.png",
      "image": "https://www.project-management-services.com/assets/og-primavera-support.jpg",
      "description": "Expert Oracle Primavera P6 EPPM support, including installation, configuration, user training, troubleshooting, and system integration.",
      "areaServed": {
        "@type": "Country",
        "name": "Worldwide"
      },
      "provider": {
        "@type": "Organization",
        "name": "Project-Management-Services.com",
        "url": "https://www.project-management-services.com/"
      },
      "telephone": "+40 730 192 088",
      "sameAs": [
        "https://www.linkedin.com/company/project-management-services",
        "https://twitter.com/projectmgmt"
      ],
      "serviceType": "Oracle Primavera P6 EPPM Support Services",
      "brand": {
        "@type": "Brand",
        "name": "Project-Management-Services"
      }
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
