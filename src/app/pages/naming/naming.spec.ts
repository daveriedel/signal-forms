import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Naming } from './naming';

describe('Naming', () => {
  let component: Naming;
  let fixture: ComponentFixture<Naming>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Naming]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Naming);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
