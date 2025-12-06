import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Mps } from './mps';

describe('Mps', () => {
  let component: Mps;
  let fixture: ComponentFixture<Mps>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Mps]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Mps);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
