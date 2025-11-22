import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Hometype } from './hometype';

describe('Hometype', () => {
  let component: Hometype;
  let fixture: ComponentFixture<Hometype>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Hometype]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Hometype);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
