import { TestBed } from '@angular/core/testing';

import { Mcaservice } from './mcaservice';

describe('Mcaservice', () => {
  let service: Mcaservice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Mcaservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
