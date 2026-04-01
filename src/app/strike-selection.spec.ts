import { TestBed } from '@angular/core/testing';

import { StrikeSelection } from './strike-selection';

describe('StrikeSelection', () => {
  let service: StrikeSelection;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StrikeSelection);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
