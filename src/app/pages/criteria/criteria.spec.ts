import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Criteria } from './criteria';

describe('Criteria', () => {
  let component: Criteria;
  let fixture: ComponentFixture<Criteria>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Criteria],
    }).compileComponents();

    fixture = TestBed.createComponent(Criteria);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
