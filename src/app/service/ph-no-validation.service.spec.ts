import { TestBed } from '@angular/core/testing';

import { PhNoValidationService } from './ph-no-validation.service';

describe('PhNoValidationService', () => {
  let service: PhNoValidationService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PhNoValidationService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
