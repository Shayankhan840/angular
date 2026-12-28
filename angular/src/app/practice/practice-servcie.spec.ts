import { TestBed } from '@angular/core/testing';
import { PracticeServcie } from './practice-servcie';

describe('PracticeServcie', () => {
  let service: PracticeServcie;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PracticeServcie);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
