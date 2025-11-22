import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SelectionCard } from './selection-card';

describe('SelectionCard', () => {
  let component: SelectionCard;
  let fixture: ComponentFixture<SelectionCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SelectionCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SelectionCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
