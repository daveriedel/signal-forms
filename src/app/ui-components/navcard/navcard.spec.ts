import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Navcard } from './navcard';

describe('Navcard', () => {
  let component: Navcard;
  let fixture: ComponentFixture<Navcard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Navcard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Navcard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
