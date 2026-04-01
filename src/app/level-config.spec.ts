import { TestBed } from '@angular/core/testing';

import { LevelConfig } from './level-config';

describe('LevelConfig', () => {
  let service: LevelConfig;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LevelConfig);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
