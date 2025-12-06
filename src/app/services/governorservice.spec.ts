import { TestBed } from '@angular/core/testing';

import { Governorservice } from './governorservice';

describe('Governorservice', () => {
  let service: Governorservice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Governorservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
