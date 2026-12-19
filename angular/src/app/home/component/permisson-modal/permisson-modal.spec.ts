import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PermissonModal } from './permisson-modal';

describe('PermissonModal', () => {
  let component: PermissonModal;
  let fixture: ComponentFixture<PermissonModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PermissonModal],
    }).compileComponents();

    fixture = TestBed.createComponent(PermissonModal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
