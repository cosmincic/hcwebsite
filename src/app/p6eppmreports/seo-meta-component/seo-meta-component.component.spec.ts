import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SeoMetaComponentComponent } from './seo-meta-component.component';

describe('SeoMetaComponentComponent', () => {
  let component: SeoMetaComponentComponent;
  let fixture: ComponentFixture<SeoMetaComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SeoMetaComponentComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SeoMetaComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
