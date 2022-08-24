import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ApprovalDashboardDataComponent } from './approval-dashboard-data.component';

describe('ApprovalDashboardDataComponent', () => {
  let component: ApprovalDashboardDataComponent;
  let fixture: ComponentFixture<ApprovalDashboardDataComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ApprovalDashboardDataComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ApprovalDashboardDataComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
