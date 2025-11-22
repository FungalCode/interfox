import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Fox } from './fox';

describe('Fox', () => {
  let component: Fox;
  let fixture: ComponentFixture<Fox>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Fox]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Fox);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
