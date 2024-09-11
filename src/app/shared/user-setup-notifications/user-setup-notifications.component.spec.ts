import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserSetupNotificationsComponent } from './user-setup-notifications.component';

describe('UserSetupNotificationsComponent', () => {
  let component: UserSetupNotificationsComponent;
  let fixture: ComponentFixture<UserSetupNotificationsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UserSetupNotificationsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(UserSetupNotificationsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
