import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SsoSectionComponent } from './sso-section.component';

describe('SsoSectionComponent', () => {
  let component: SsoSectionComponent;
  let fixture: ComponentFixture<SsoSectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SsoSectionComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SsoSectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
