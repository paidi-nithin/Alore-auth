import { TestBed } from '@angular/core/testing';

import { DashboardLayoutNotificationService } from './dashboard-layout-notification.service';

describe('DashboardLayoutNotificationService', () => {
  let service: DashboardLayoutNotificationService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DashboardLayoutNotificationService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
