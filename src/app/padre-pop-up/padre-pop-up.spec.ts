import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PadrePopUp } from './padre-pop-up';

describe('PadrePopUp', () => {
  let component: PadrePopUp;
  let fixture: ComponentFixture<PadrePopUp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PadrePopUp]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PadrePopUp);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
