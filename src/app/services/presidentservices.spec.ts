import { TestBed } from '@angular/core/testing';

import { Presidentservices } from './presidentservices';

describe('Presidentservices', () => {
  let service: Presidentservices;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Presidentservices);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
