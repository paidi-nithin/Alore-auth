import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserDashboardDataComponent } from './user-dashboard-data.component';

describe('UserDashboardDataComponent', () => {
  let component: UserDashboardDataComponent;
  let fixture: ComponentFixture<UserDashboardDataComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UserDashboardDataComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(UserDashboardDataComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
