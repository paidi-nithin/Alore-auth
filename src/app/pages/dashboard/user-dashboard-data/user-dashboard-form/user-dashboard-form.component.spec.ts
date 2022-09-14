import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserDashboardFormComponent } from './user-dashboard-form.component';

describe('UserDashboardFormComponent', () => {
  let component: UserDashboardFormComponent;
  let fixture: ComponentFixture<UserDashboardFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UserDashboardFormComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(UserDashboardFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
