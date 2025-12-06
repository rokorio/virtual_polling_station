import { TestBed } from '@angular/core/testing';

import { Mpsservices } from './mpsservices';

describe('Mpsservices', () => {
  let service: Mpsservices;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Mpsservices);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
