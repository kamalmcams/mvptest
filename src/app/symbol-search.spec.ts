import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SymbolSearch } from './symbol-search';

describe('SymbolSearch', () => {
  let component: SymbolSearch;
  let fixture: ComponentFixture<SymbolSearch>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SymbolSearch]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SymbolSearch);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
