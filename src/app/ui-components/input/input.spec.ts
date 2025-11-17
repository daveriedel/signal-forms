import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MInput as MInput } from './input';

describe('Input', () => {
  let component: MInput<unknown>;
  let fixture: ComponentFixture<MInput<unknown>>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MInput],
    }).compileComponents();

    fixture = TestBed.createComponent(MInput);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
