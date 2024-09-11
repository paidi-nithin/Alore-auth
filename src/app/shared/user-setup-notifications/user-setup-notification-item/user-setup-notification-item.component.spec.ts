import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserSetupNotificationItemComponent } from './user-setup-notification-item.component';

describe('UserSetupNotificationItemComponent', () => {
  let component: UserSetupNotificationItemComponent;
  let fixture: ComponentFixture<UserSetupNotificationItemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UserSetupNotificationItemComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(UserSetupNotificationItemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
