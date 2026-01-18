
import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { SeoService, SEOData } from '../../layouts/project-management-blog/seo.service';

interface TimeEntry {
  code: string;
  hours: { [day: string]: number };
}

interface Code {
  id: string;
  name: string;
  description?: string;
}

@Component({
  selector: 'app-time-hours',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './time-hours.component.html',
  styleUrls: ['./time-hours.component.css']
})
export class TimeHoursComponent implements OnInit, OnDestroy {
  currentWeekStart: Date = new Date();
  weekEntries: TimeEntry[] = [];
  showCodeSelector: boolean = false;
  availableCodes: Code[] = [];
  username: string = '';
  weekDates: Date[] = [];

  daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  constructor(private http: HttpClient, private seoService: SeoService) {}

  ngOnInit() {
    const seoData: SEOData = {
      title: 'Timesheet | Enter Project Hours',
      description: 'Enter and track your project hours for the week. Use our timesheet tool to log work, manage codes, and keep your project data up to date.',
      keywords: [
        'timesheet',
        'project hours',
        'time tracking',
        'work log',
        'project management',
        'enter hours',
        'weekly timesheet'
      ],
      url: window.location.href,
      author: 'Project Management Insights',
      type: 'website'
    };
    this.seoService.setSEOData(seoData);
    this.seoService.setCanonicalUrl(seoData.url);
    this.username = localStorage.getItem('currentUser') || 'User';
    this.setWeekStart(new Date());
    this.initializeWeekDates();
  }

  ngOnDestroy(): void {
    this.seoService.clearSEOTags();
  }

  setWeekStart(date: Date) {
    const day = date.getDay();
    const diff = date.getDate() - day + (day === 0 ? -6 : 1);
    this.currentWeekStart = new Date(date.setDate(diff));
    this.currentWeekStart.setHours(0, 0, 0, 0);
  }

  initializeWeekDates() {
    this.weekDates = this.daysOfWeek.map((_, index) => {
      const date = new Date(this.currentWeekStart);
      date.setDate(this.currentWeekStart.getDate() + index);
      return date;
    });
  }

  previousWeek() {
    const newDate = new Date(this.currentWeekStart);
    newDate.setDate(newDate.getDate() - 7);
    this.setWeekStart(newDate);
    this.initializeWeekDates();
  }

  nextWeek() {
    const newDate = new Date(this.currentWeekStart);
    newDate.setDate(newDate.getDate() + 7);
    this.setWeekStart(newDate);
    this.initializeWeekDates();
  }

  getWeekRange(): string {
    const endDate = new Date(this.currentWeekStart);
    endDate.setDate(endDate.getDate() + 6);
    return `${this.formatDate(this.currentWeekStart)} - ${this.formatDate(endDate)}`;
  }

  formatDate(date: Date): string {
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }

  openCodeSelector() {
    this.showCodeSelector = true;
    this.fetchCodes();
  }
// https://jsonplaceholder.typicode.com/users
  fetchCodes() {
    this.http.get<Code[]>('rest for codes')
      .subscribe({
        next: (data: any[]) => {
          this.availableCodes = data.map(item => ({
            id: item.id.toString(),
            name: item.name,
            description: item.email
          }));
        },
        error: (error) => {
          console.error('Error fetching codes:', error);
          this.availableCodes = [
            { id: '1', name: 'PROJECT-001', description: 'Main Project' },
            { id: '2', name: 'PROJECT-002', description: 'Client Work' },
            { id: '3', name: 'ADMIN-001', description: 'Administrative Tasks' }
          ];
        }
      });
  }

  selectCode(code: Code) {
    if (this.weekEntries.some(entry => entry.code === code.name)) {
      alert('This project code has already been added for this week.');
      return;
    }

    const newEntry: TimeEntry = {
      code: code.name,
      hours: {}
    };
    this.daysOfWeek.forEach(day => {
      newEntry.hours[day] = 0;
    });
    this.weekEntries.push(newEntry);
    this.showCodeSelector = false;
  }

  removeEntry(index: number) {
    this.weekEntries.splice(index, 1);
  }

  closeCodeSelector() {
    this.showCodeSelector = false;
  }

  isHourInvalid(hours: number): boolean {
    return hours > 14 || hours < 0;
  }

  getDayTotal(day: string): number {
    return this.weekEntries.reduce((sum, entry) => sum + (entry.hours[day] || 0), 0);
  }

  isDayInvalid(day: string): boolean {
    return this.getDayTotal(day) > 14;
  }

  isFormValid(): boolean {
    return !this.daysOfWeek.some(day => this.isDayInvalid(day));
  }

  getTotalHours(): number {
    let total = 0;
    this.weekEntries.forEach(entry => {
      this.daysOfWeek.forEach(day => {
        total += entry.hours[day] || 0;
      });
    });
    return total;
  }

  getEntryTotal(entry: TimeEntry): number {
    return this.daysOfWeek.reduce((sum, day) => sum + (entry.hours[day] || 0), 0);
  }

  onSubmit() {
    if (!this.isFormValid()) {
      return;
    }

    const timesheet = {
      user: this.username,
      weekStart: this.currentWeekStart,
      entries: this.weekEntries,
      totalHours: this.getTotalHours()
    };

    console.log('Submitting timesheet:', timesheet);
    alert(`Timesheet submitted successfully!\nTotal Hours: ${this.getTotalHours()}`);
  }
}