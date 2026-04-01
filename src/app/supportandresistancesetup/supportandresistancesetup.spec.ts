import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Supportandresistancesetup } from './supportandresistancesetup';

describe('Supportandresistancesetup', () => {
  let component: Supportandresistancesetup;
  let fixture: ComponentFixture<Supportandresistancesetup>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Supportandresistancesetup]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Supportandresistancesetup);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
