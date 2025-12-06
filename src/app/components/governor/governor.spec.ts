import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Governor } from './governor';

describe('Governor', () => {
  let component: Governor;
  let fixture: ComponentFixture<Governor>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Governor]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Governor);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
