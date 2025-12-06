import { TestBed } from '@angular/core/testing';

import { Senetorservices } from './senetorservices';

describe('Senetorservices', () => {
  let service: Senetorservices;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Senetorservices);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
