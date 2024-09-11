import { TestBed } from '@angular/core/testing';

import { UserSetupNotificationService } from './user-setup-notification.service';

describe('UserSetupNotificationService', () => {
  let service: UserSetupNotificationService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UserSetupNotificationService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
