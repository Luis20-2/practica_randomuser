import { TestBed } from '@angular/core/testing';

import { Randomuser } from './randomuser';

describe('Randomuser', () => {
  let service: Randomuser;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Randomuser);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
