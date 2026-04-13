import { TestBed } from '@angular/core/testing';

import { Networth } from './networth';

describe('Networth', () => {
  let service: Networth;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Networth);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
