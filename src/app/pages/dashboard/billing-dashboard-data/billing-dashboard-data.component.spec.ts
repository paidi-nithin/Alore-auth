import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BillingDashboardDataComponent } from './billing-dashboard-data.component';

describe('BillingDashboardDataComponent', () => {
  let component: BillingDashboardDataComponent;
  let fixture: ComponentFixture<BillingDashboardDataComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BillingDashboardDataComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BillingDashboardDataComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
