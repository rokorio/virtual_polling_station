import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Senetor } from './senetor';

describe('Senetor', () => {
  let component: Senetor;
  let fixture: ComponentFixture<Senetor>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Senetor]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Senetor);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
