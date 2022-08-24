import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GuestDashboardDataComponent } from './guest-dashboard-data.component';

describe('GuestDashboardDataComponent', () => {
  let component: GuestDashboardDataComponent;
  let fixture: ComponentFixture<GuestDashboardDataComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GuestDashboardDataComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(GuestDashboardDataComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
