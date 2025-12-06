import { TestBed } from '@angular/core/testing';

import { Womenservices } from './womenservices';

describe('Womenservices', () => {
  let service: Womenservices;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Womenservices);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
