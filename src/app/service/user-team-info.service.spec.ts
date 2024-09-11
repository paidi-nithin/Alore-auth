import { TestBed } from '@angular/core/testing';

import { UserTeamInfoService } from './user-team-info.service';

describe('UserTeamInfoService', () => {
  let service: UserTeamInfoService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UserTeamInfoService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
