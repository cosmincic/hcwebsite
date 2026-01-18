import { Component, inject, OnInit, OnDestroy } from '@angular/core';
// ...existing code...
import { SeoService, SEOData } from '../layouts/project-management-blog/seo.service';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { HttpErrorResponse } from '@angular/common/http';
import { EmailMessageService, EmailResponse } from './email-message.service';

@Component({
  selector: 'app-contact-sale',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule, // Only ReactiveFormsModule needed
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule
  ],
  templateUrl: './contact-sale.component.html',
  styleUrls: ['./contact-sale.component.css']
})
export class ContactSaleComponent implements OnInit, OnDestroy {
  private readonly emailService = inject(EmailMessageService);
  private readonly router = inject(Router);

  constructor(private seoService: SeoService) {}

  successMessage: string = '';
  isLoading: boolean = false;
  
  // CAPTCHA properties
  captchaText: string = '';
  captchaVerified: boolean = false;

  contactForm = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    firstName: new FormControl('', [Validators.required]),
    lastName: new FormControl('', [Validators.required]),
    company: new FormControl(''),
    cloudHosted: new FormControl<'publicCloud' | 'onPremise'>('onPremise'),
    message: new FormControl('', [Validators.required]),
    captcha: new FormControl('', [Validators.required]) // CAPTCHA form control
  });

  ngOnInit(): void {
    const seoData: SEOData = {
      title: 'Contact Sales | Project Management Solutions',
      description: 'Contact our sales team for Oracle Primavera P6 EPPM solutions, integrations, and expert support. Get a personalized quote or request more information about our project management tools.',
      keywords: [
        'contact sales',
        'project management contact',
        'Oracle Primavera sales',
        'P6 EPPM support',
        'project management solutions',
        'enterprise project management',
        'request quote'
      ],
      url: window.location.href,
      author: 'Project Management Insights',
      type: 'website'
    };
    this.seoService.setSEOData(seoData);
    this.seoService.setCanonicalUrl(seoData.url);
    this.generateCaptcha();
  }

  ngOnDestroy(): void {
    this.seoService.clearSEOTags();
  }

  // Generate random CAPTCHA text
  generateCaptcha(): void {
    const characters = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789';
    let result = '';
    for (let i = 0; i < 6; i++) {
      result += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    this.captchaText = result;
    this.contactForm.patchValue({ captcha: '' });
    this.captchaVerified = false;
  }

  // Verify CAPTCHA input
  verifyCaptcha(): void {
    const captchaValue = this.contactForm.get('captcha')?.value || '';
    this.captchaVerified = captchaValue.toLowerCase() === this.captchaText.toLowerCase();
  }

  // Check if form can be submitted
  canSubmit(): boolean {
    return this.contactForm.valid && this.captchaVerified && !this.isLoading;
  }

  onSubmit(): void {
    if (!this.canSubmit()) {
      this.markFormGroupTouched(this.contactForm);
      return;
    }

    this.isLoading = true;
    this.successMessage = '';

    const subject = (this.contactForm.value.firstName + " " + this.contactForm.value.lastName).trim() || 'New Contact Form Submission';
    const loadedForm = {
      email: this.contactForm.value.email,
      firstName: this.contactForm.value.firstName,
      lastName: this.contactForm.value.lastName,
      company: this.contactForm.value.company,
      cloudHosted: this.contactForm.value.cloudHosted,
      message: this.contactForm.value.message
    };
    
    this.emailService.sendEmail(loadedForm, subject).subscribe({
      next: (response: EmailResponse) => {
        this.isLoading = false;
        console.log('Email sent successfully', response);
        
        this.successMessage = response.message;
        
        // Reset form and generate new CAPTCHA
        this.contactForm.reset({
          cloudHosted: 'onPremise'
        });
        this.generateCaptcha();
      },
      error: (error: HttpErrorResponse) => {
        this.isLoading = false;
        console.error('Failed to send email', error);
        this.successMessage = 'Error sending message. Please try again.';
        
        // Generate new CAPTCHA on error too
        this.generateCaptcha();
      }
    });
  }

  onCancel(): void {
    this.router.navigate(['/']);
  }

  private markFormGroupTouched(formGroup: FormGroup): void {
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
      if (control instanceof FormControl) {
        control.markAsTouched();
      } else if (control instanceof FormGroup) {
        this.markFormGroupTouched(control);
      }
    });
  }
}