import { TestBed } from '@angular/core/testing';

import { OwnerApiService } from './owner-api.service';

describe('OwnerApiService', () => {
  let service: OwnerApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(OwnerApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
