import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserDashboardDeleteFormComponent } from './user-dashboard-delete-form.component';

describe('UserDashboardDeleteFormComponent', () => {
  let component: UserDashboardDeleteFormComponent;
  let fixture: ComponentFixture<UserDashboardDeleteFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UserDashboardDeleteFormComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(UserDashboardDeleteFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
