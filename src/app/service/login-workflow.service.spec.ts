import { TestBed } from '@angular/core/testing';

import { LoginWorkflowService } from './login-workflow.service';

describe('LoginWorkflowService', () => {
  let service: LoginWorkflowService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LoginWorkflowService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
