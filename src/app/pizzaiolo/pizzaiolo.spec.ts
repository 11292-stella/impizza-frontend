import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Pizzaiolo } from './pizzaiolo';

describe('Pizzaiolo', () => {
  let component: Pizzaiolo;
  let fixture: ComponentFixture<Pizzaiolo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Pizzaiolo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Pizzaiolo);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
