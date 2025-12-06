import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Mcas } from './mcas';

describe('Mcas', () => {
  let component: Mcas;
  let fixture: ComponentFixture<Mcas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Mcas]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Mcas);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
