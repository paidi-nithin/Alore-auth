import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardNoticiationsComponent } from './dashboard-noticiations.component';

describe('DashboardNoticiationsComponent', () => {
  let component: DashboardNoticiationsComponent;
  let fixture: ComponentFixture<DashboardNoticiationsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DashboardNoticiationsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DashboardNoticiationsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
