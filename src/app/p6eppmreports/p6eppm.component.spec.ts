import { ComponentFixture, TestBed } from '@angular/core/testing';

import { P6eppmComponent } from './pivotreports/p6eppm.component';

describe('P6eppmComponent', () => {
  let component: P6eppmComponent;
  let fixture: ComponentFixture<P6eppmComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [P6eppmComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(P6eppmComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
