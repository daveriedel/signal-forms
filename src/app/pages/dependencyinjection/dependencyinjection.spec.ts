import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Dependencyinjection } from './dependencyinjection';

describe('Dependencyinjection', () => {
  let component: Dependencyinjection;
  let fixture: ComponentFixture<Dependencyinjection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Dependencyinjection]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Dependencyinjection);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
